# Open a conversation, send messages by button and Enter, and receive the other participant's messages live over the chat socket.
# touches: src/components/messaging/chat-box.tsx src/components/messaging/message-me.tsx src/components/messaging/message-other.tsx src/hooks/messaging/use-chat.ts
# expects: the chat header shows the other participant's name (chat-box.tsx: ChatBox) -> Open conversation
# expects: opening a conversation loads its message history from both participants, newest at the bottom (use-chat.ts: useChat, getChat, start) -> Open conversation
# expects: my messages show their time and text in my own bubble (message-me.tsx: MessageMe) -> Open conversation
# expects: only my newest message shows its delivery status (message-me.tsx: MessageMe) -> Open conversation, Send by button
# expects: the other participant's messages show their avatar, time and text (message-other.tsx: MessageOther) -> Open conversation
# expects: the Send button stays disabled while the message is blank (chat-box.tsx: ChatBox) -> Blank message
# expects: Enter on a blank message sends nothing and keeps the field as it was (chat-box.tsx: sendMessage, handleKeyDown) -> Blank message
# expects: Shift+Enter adds a new line instead of sending (chat-box.tsx: handleKeyDown) -> Send by button
# expects: the Send button sends the typed text, empties the field and disables the button again (chat-box.tsx: handleSubmit, sendMessage) -> Send by button
# expects: a sent message is stored for the conversation with me as sender and status SENT (use-chat.ts: createChat, setState) -> Send by button
# expects: the server's copy of my own message replaces my local one, so it shows once (use-chat.ts: onMessage) -> Other participant opens
# expects: opening a conversation marks the other participant's messages read (use-chat.ts: start, markRead) -> Other participant opens
# expects: a read receipt updates the sender's open chat without a reload (use-chat.ts: onMessageUpdate) -> Other participant opens
# expects: a message from the other participant appears live without a reload and is marked read (use-chat.ts: onMessage, connect, markRead) -> Receive live message
# expects: a message that arrives while I read the newest messages shows no New messages button (use-chat.ts: onMessage) -> Receive live message
# expects: a message that arrives while I am scrolled up shows the New messages button (use-chat.ts: onMessage) -> Receive while scrolled up
# expects: Enter sends the message and brings the chat down to the newest message (chat-box.tsx: handleKeyDown, sendMessage) -> Send by Enter while scrolled up
# expects: opening a conversation opens a chat socket to the chat origin (use-chat.ts: connect) -> Leave conversation
# expects: leaving the conversation closes its chat socket (use-chat.ts: stop) -> Leave conversation
# expects: reopening a conversation reloads its history once, with messages that arrived meanwhile and no duplicates (use-chat.ts: getChat, start) -> Reopen conversation
# expects: a chat socket that loses the sign-in session while connecting closes itself (use-chat.ts: connect) -> not driven: a sign-out landing between the socket's connect attempt and its token refresh cannot be timed by any step

prefix=verify-messages-send-receive
client=$prefix-client@example.com
owner=$prefix-owner@example.com
text=$prefix-text
multi_first=$text-multi-first
multi_second=$text-multi-second
enter_text=$text-enter
reply_text=$text-reply
reply_scrolled_text=$text-scrolled
away_text=$text-away
owner_name="$prefix v."

owner_pw() { VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh "$@"; }
stored() { api.sh --as "$client" GET "/api/conversations/$cid/messages" | jq -e --arg c "$1" '.content | any(.content == $c)' > /dev/null; }
count_stored() { api.sh --as "$client" GET "/api/conversations/$cid/messages?size=50" | jq '.content | length'; }

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }

step "Open conversation" "The client opens the conversation from a booking request; the owner's name heads the chat, the history from both sides shows, and only the client's newest message carries a status."
cleanup
booking=$(booking.sh create "$prefix" --message "$text-first")
cid=$(jq -er .conversationId <<< "$booking")
chat-history.sh "$cid" 14 "$text-history"
client_id=$(account.sh id "$client")
owner_id=$(account.sh id "$owner")
signin.sh "$client" "/messages/$cid"
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1280, height: 500 });
  await page.getByRole('heading', { name: '$owner_name', level: 2, exact: true }).waitFor();
  const paragraph = value => page.locator('p').filter({ hasText: value });
  await paragraph('$text-first').waitFor();
  await paragraph('$text-history-14').waitFor();
  const mine = paragraph('$text-first');
  if (!(await mine.evaluate(el => el.classList.contains('bg-tint')))) throw new Error('my message is not in my own bubble');
  const mineText = await mine.locator('xpath=..').innerText();
  if (!/[A-Z][a-z]{2} \d{1,2}, \d{4}, \d{1,2}:\d{2}\s?[AP]M/.test(mineText)) throw new Error('my message shows no time: ' + mineText);
  const others = page.locator('p[class~=\"bg-ink/5\"]');
  if (await others.count() < 1) throw new Error('no message of the other participant shows');
  const otherRow = others.first().locator('xpath=../..');
  if (await otherRow.locator('span.rounded-full').count() !== 1) throw new Error('the other participant has no avatar');
  if (!/\d{4}, \d{1,2}:\d{2}/.test(await otherRow.innerText())) throw new Error('the other participant message shows no time');
  const statuses = await page.getByText(/^(Sent|Delivered|Read)\$/).count();
  if (statuses !== 1) throw new Error('expected one status label, found ' + statuses);
  if (await mine.locator('xpath=../span[last()]').innerText() !== 'Sent') throw new Error('my newest message is not marked Sent');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/conversation-open.png" > /dev/null

step "Blank message" "Type only spaces; Send stays disabled, Enter sends nothing and the spaces stay in the field."
before=$(count_stored)
pw.sh run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('   ');
  if (!(await page.getByRole('button', { name: 'Send' }).isDisabled())) throw new Error('Send is enabled for a blank message');
  await box.press('Enter');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await box.inputValue() !== '   ') throw new Error('Enter changed the blank field');
  await box.fill('');
}" > /dev/null
test "$(count_stored)" = "$before"

step "Send by button" "Type two lines with Shift+Enter, then choose Send; the lines show in my bubble, the field empties, the message is stored once with status SENT and only it carries the status."
pw.sh run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$multi_first');
  await box.press('Shift+Enter');
  await box.pressSequentially('$multi_second');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.locator('p').filter({ hasText: '$multi_first' }).count() !== 0) throw new Error('Shift+Enter sent the message');
  await page.getByRole('button', { name: 'Send' }).click();
  const sent = page.locator('p').filter({ hasText: '$multi_first' });
  await sent.waitFor();
  if (await sent.evaluate(el => el.innerText) !== '$multi_first\n$multi_second') throw new Error('the two lines are not shown as two lines');
  if (!(await sent.evaluate(el => el.classList.contains('bg-tint')))) throw new Error('the sent message is not in my own bubble');
  if (await box.inputValue() !== '') throw new Error('the field kept the sent text');
  if (!(await page.getByRole('button', { name: 'Send' }).isDisabled())) throw new Error('Send stayed enabled after sending');
  await page.getByText(/^(Sent|Delivered|Read)\$/).waitFor();
  if (await sent.locator('xpath=../span[last()]').innerText() !== 'Sent') throw new Error('the status is not under the new message');
}" > /dev/null
wait_for 15 stored "$multi_first
$multi_second"
api.sh --as "$client" GET "/api/conversations/$cid/messages" | tee "$EVIDENCE/stored-multi.json" | jq -e --arg c "$multi_first
$multi_second" --argjson id "$client_id" '.content[0] | .content == $c and .sender.id == $id and .status == "SENT"' > /dev/null

step "Other participant opens" "The owner opens the conversation in a session of their own; the client's messages show once and turn Read in the client's open chat without a reload."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/messages/$cid"
owner_pw run-code "async page => {
  await page.getByRole('heading', { name: 'Verify C.', level: 2, exact: true }).waitFor();
  const sent = page.locator('p').filter({ hasText: '$multi_first' });
  await sent.waitFor();
  if (!(await sent.evaluate(el => el.classList.contains('bg-ink/5')))) throw new Error('the client message is not in the other bubble');
  if (await sent.count() !== 1) throw new Error('the client message shows more than once for the owner');
}" > /dev/null
pw.sh run-code "async page => {
  await page.getByText('Read', { exact: true }).waitFor();
  const sent = page.locator('p').filter({ hasText: '$multi_first' });
  if (await sent.count() !== 1) throw new Error('my message shows ' + await sent.count() + ' times after the server copy arrived');
  if (await sent.locator('xpath=../span[last()]').innerText() !== 'Read') throw new Error('the read receipt is not under my newest message');
}" > /dev/null
test "$(db.sh "select count(*) from msg_message where conversation_fk = $cid and sender_fk = $client_id and status <> 'READ'")" = 0

step "Receive live message" "The owner types a reply and presses Enter; it appears in the client's open chat without a reload, with no New messages button, and the owner's message turns Read."
pw.sh run-code "async page => { await page.evaluate(() => { window.verifyNoReload = true; }); }" > /dev/null
owner_pw run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$reply_text');
  await page.locator('button[aria-label=\"Send\"]:enabled').waitFor();
  await box.press('Enter');
  await page.locator('p').filter({ hasText: '$reply_text' }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  const reply = page.locator('p').filter({ hasText: '$reply_text' });
  await reply.waitFor();
  if (!(await reply.evaluate(el => el.classList.contains('bg-ink/5')))) throw new Error('the reply is not in the other bubble');
  if (!(await page.evaluate(() => window.verifyNoReload === true))) throw new Error('the page reloaded');
  if (await page.getByRole('button', { name: 'New messages' }).count() !== 0) throw new Error('New messages shows while reading the newest messages');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/reply-received.png" > /dev/null
owner_pw run-code "async page => {
  const mine = page.locator('p').filter({ hasText: '$reply_text' });
  await page.getByText('Read', { exact: true }).waitFor();
  if (await mine.locator('xpath=../span[last()]').innerText() !== 'Read') throw new Error('the owner message did not turn Read');
}" > /dev/null
test "$(db.sh "select status from msg_message where conversation_fk = $cid and content = '$reply_text'")" = READ

step "Receive while scrolled up" "The client scrolls the chat up and the owner sends another message; the message arrives and the New messages button shows."
pw.sh run-code "async page => {
  const scrolled = await page.locator('p').filter({ hasText: '$text-history-14' }).evaluate(el => {
    const chat = el.closest('.overflow-y-auto');
    chat.scrollTo({ top: -150 });
    return chat.scrollTop;
  });
  if (scrolled > -100) throw new Error('the chat did not scroll up: ' + scrolled);
}" > /dev/null
owner_pw run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$reply_scrolled_text');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('p').filter({ hasText: '$reply_scrolled_text' }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.locator('p').filter({ hasText: '$reply_scrolled_text' }).waitFor({ state: 'attached' });
  await page.getByRole('button', { name: 'New messages' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/new-messages-button.png" > /dev/null

step "Send by Enter while scrolled up" "The client types a message and presses Enter while scrolled up; it is sent and the chat jumps to the newest message."
pw.sh run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$enter_text');
  await box.press('Enter');
  const sent = page.locator('p').filter({ hasText: '$enter_text' });
  await sent.waitFor();
  await page.waitForFunction(() => document.querySelector('.overflow-y-auto.flex-col-reverse').scrollTop > -16);
  if (await box.inputValue() !== '') throw new Error('the field kept the sent text');
}" > /dev/null
wait_for 15 stored "$enter_text"
owner_pw run-code "async page => { await page.locator('p').filter({ hasText: '$enter_text' }).waitFor(); }" > /dev/null

step "Leave conversation" "The client reopens the conversation inside the app and leaves it again; a chat socket opens to the chat origin and closes on leaving."
pw.sh run-code "async page => {
  await page.evaluate(() => window.next.router.push('/messages'));
  await page.getByText('Select a conversation to read it.').waitFor();
  const opened = page.waitForEvent('websocket', { timeout: 20000 });
  await page.evaluate(() => window.next.router.push('/messages/$cid'));
  const socket = await opened;
  const url = socket.url().replace(/^ws/, 'http');
  if (!url.startsWith('$PAGE_API/chat/')) throw new Error('the chat socket went to ' + url + ', not $PAGE_API/chat/');
  await page.getByRole('textbox', { name: 'Write a message' }).waitFor();
  const closed = socket.waitForEvent('close', { timeout: 20000 });
  await page.evaluate(() => window.next.router.push('/messages'));
  await page.getByText('Select a conversation to read it.').waitFor();
  await closed;
}" > /dev/null

step "Reopen conversation" "While the client is away the owner sends a message; reopening the conversation shows it once, with every older message shown once too."
owner_pw run-code "async page => {
  const box = page.getByRole('textbox', { name: 'Write a message' });
  await box.fill('$away_text');
  await box.press('Enter');
  await page.locator('p').filter({ hasText: '$away_text' }).waitFor();
}" > /dev/null
wait_for 15 stored "$away_text"
pw.sh run-code "async page => {
  await page.evaluate(() => window.next.router.push('/messages/$cid'));
  const away = page.locator('p').filter({ hasText: '$away_text' });
  await away.waitFor();
  for (const value of ['$away_text', '$enter_text', '$multi_first', '$text-first']) {
    const shown = await page.locator('p').filter({ hasText: value }).count();
    if (shown !== 1) throw new Error(value + ' shows ' + shown + ' times after reopening');
  }
}" > /dev/null
