# Lose the chat connection: sending is blocked and announced, and after the reconnect sending works and missed messages show.
# touches: src/components/messaging/chat-box.tsx src/hooks/messaging/use-chat.ts
# expects: a message sent while the chat socket is down shows no bubble and keeps its text in the field (use-chat.ts: send, chat-box.tsx: sendMessage) -> Send while offline
# expects: while the chat socket is down the chat says the connection is lost and Send is disabled (use-chat.ts: connect, chat-box.tsx: ChatBox) -> Send while offline
# expects: after the socket reconnects the notice hides and Send works again (use-chat.ts: connect) -> Reconnect
# expects: messages the other participant sent while the socket was down show after the reconnect without a reload, below the messages already shown (use-chat.ts: connect, reloadMessages, loadMessages) -> Reconnect
# expects: messages recovered after the reconnect are marked read (use-chat.ts: connect, markRead) -> Reconnect
# expects: a connection that goes silent without closing is noticed, announced and replaced (use-chat.ts: connect) -> Silent connection

prefix=verify-msg-reconnect
client=$prefix-client@example.com
owner=$prefix-owner@example.com
offline_text=$prefix-offline
missed_text=$prefix-missed
after_text=$prefix-after

stored() { api.sh --as "$client" GET "/api/conversations/$cid/messages?size=50" | jq -e --arg c "$1" '.content | any(.content == $c)' > /dev/null; }

cleanup() {
  pw.sh run-code "async page => { await page.unroute('**/chat/**'); }" > /dev/null 2>&1 || true
  skipper.sh delete "$prefix" > /dev/null || true
}

step "Open conversation" "The client opens the conversation; the chat socket connects."
cleanup
booking=$(booking.sh create "$prefix" --message "$prefix-first")
cid=$(jq -er .conversationId <<< "$booking")
signin.sh "$client" /settings
pw.sh run-code "async page => {
  await page.addInitScript(() => {
    const Native = window.WebSocket;
    window.verifySockets = [];
    window.WebSocket = class extends Native {
      constructor(...args) { super(...args); window.verifySockets.push(this); }
    };
  });
  await page.goto('$WEB/messages/$cid');
  await page.getByRole('textbox', { name: 'Write a message' }).waitFor();
  await page.locator('p').filter({ hasText: '$prefix-first' }).waitFor();
  await page.waitForFunction(() => window.verifySockets.some(s => s.url.includes('/chat/') && s.readyState === 1));
  await page.evaluate(() => { window.verifyNoReload = true; });
}" > /dev/null

step "Send while offline" "The chat socket drops and cannot reconnect; the chat says the connection is lost, Send is disabled, and Enter adds no bubble, keeps the text and stores nothing."
pw.sh run-code "async page => {
  await page.route('**/chat/**', route => route.abort());
  await page.evaluate(() => window.verifySockets.filter(s => s.url.includes('/chat/')).forEach(s => s.close()));
  await page.waitForFunction(() => window.verifySockets.filter(s => s.url.includes('/chat/')).every(s => s.readyState === 3));
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$offline_text');
  await box.press('Enter');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const bubbles = await page.locator('p').filter({ hasText: '$offline_text' }).count();
  if (bubbles !== 0) throw new Error('the unsent message shows as a bubble marked ' + await page.getByText(/^(Sent|Delivered|Read)\$/).last().innerText());
  if (await box.inputValue() !== '$offline_text') throw new Error('the field lost the unsent text');
  await page.getByRole('status').filter({ hasText: 'Connection lost' }).waitFor();
  if (!(await page.getByRole('button', { name: 'Send' }).isDisabled())) throw new Error('Send is enabled while the chat is offline');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/offline.png" > /dev/null
if stored "$offline_text"; then echo "the unsent message was stored" >&2; exit 1; fi

step "Message during the outage" "The owner sends a message from a session of their own while the client is offline; it is stored."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/business/messages/$cid"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Write a message' }).fill('$missed_text');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('p').filter({ hasText: '$missed_text' }).waitFor();
}" > /dev/null
wait_for 15 stored "$missed_text"

step "Reconnect" "The chat origin answers again; within the reconnect delay the notice hides, the owner's message shows once below the first one without a reload and is marked read, the unsent text is still in the field, and a new message sends and is stored."
pw.sh run-code "async page => {
  await page.unroute('**/chat/**');
  await page.getByRole('status').filter({ hasText: 'Connection lost' }).waitFor({ state: 'detached', timeout: 20000 });
  await page.locator('p').filter({ hasText: '$missed_text' }).waitFor();
  if (!(await page.evaluate(() => window.verifyNoReload === true))) throw new Error('the page reloaded');
  const order = await page.locator('.flex-col-reverse p').filter({ hasText: /^$prefix-(first|missed)\$/ }).allInnerTexts();
  if (order.join() !== '$prefix-first,$missed_text') throw new Error('expected the first message, then the missed one, once each: ' + order.join());
  const box = page.getByRole('textbox', { name: 'Write a message' });
  if (await box.inputValue() !== '$offline_text') throw new Error('the field lost the kept text');
  await box.fill('$after_text');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('p').filter({ hasText: '$after_text' }).waitFor();
  if (await box.inputValue() !== '') throw new Error('the field kept the sent text');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/reconnected.png" > /dev/null
wait_for 15 stored "$after_text"
missed_read() { test "$(db.sh "select status from msg_message where conversation_fk = $cid and content = '$missed_text'")" = READ; }
wait_for 15 missed_read

step "Silent connection" "The open chat socket stops receiving anything, heartbeats included, without closing; within 45 s the chat says the connection is lost, then reconnects by itself, and a new message sends."
pw.sh run-code "async page => {
  await page.evaluate(() => window.verifySockets.filter(s => s.url.includes('/chat/') && s.readyState === 1).forEach(s => { s.onmessage = () => {}; }));
  const notice = page.getByRole('status').filter({ hasText: 'Connection lost' });
  await notice.waitFor({ timeout: 45000 }); // slow: the client gives a silent connection 20 s, checked every 10 s
  await notice.waitFor({ state: 'detached', timeout: 20000 });
  await page.getByRole('textbox', { name: 'Write a message' }).fill('$prefix-silent');
  await page.getByRole('button', { name: 'Send' }).click();
}" > /dev/null
wait_for 15 stored "$prefix-silent"
