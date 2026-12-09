# Page through a long chat history and use the scroll-to-latest arrow and the new-message indicator.
# touches: src/components/messaging/chat-box.tsx src/components/messaging/scroll-to-bottom.tsx src/hooks/messaging/use-chat.ts
# expects: opening a conversation loads its newest ten messages, oldest at the top (use-chat.ts: loadMessages) -> Open chat at the bottom
# expects: the arrow stays hidden within sixteen pixels of the bottom and shows above that (chat-box.tsx: handleScroll; scroll-to-bottom.tsx: ScrollToBottom) -> Scroll up
# expects: the arrow scrolls the chat to the latest message and hides again (chat-box.tsx: scrollToBottom; scroll-to-bottom.tsx: ScrollToBottom) -> Use the arrow
# expects: a message that arrives while the chat is at the bottom shows no indicator (chat-box.tsx: handleScroll; scroll-to-bottom.tsx: ScrollToBottom) -> Message at the bottom
# expects: a message that arrives while the chat is scrolled up shows New messages in place of the arrow (chat-box.tsx: handleScroll; scroll-to-bottom.tsx: ScrollToBottom) -> New message above
# expects: New messages scrolls to the latest message and clears the indicator (chat-box.tsx: scrollToBottom; scroll-to-bottom.tsx: ScrollToBottom) -> Use the indicator
# expects: scrolling back to the bottom by hand clears the indicator (chat-box.tsx: handleScroll) -> Scroll back by hand
# expects: reaching the top loads ten older messages each time and puts them above in order, without repeats (use-chat.ts: loadMessages) -> Load older pages
# expects: no older page is requested after the last one (use-chat.ts: loadMessages) -> Load older pages
# expects: a second trigger while an older page is loading sends no second request (use-chat.ts: loadMessages) -> Ignore repeated trigger
# expects: a page that arrives after the chat restarted is dropped (use-chat.ts: loadMessages) -> Drop stale page

prefix=verify-msg-scroll-$EPOCHSECONDS

cleanup() { skipper.sh delete "$prefix" || true; }

step "Open chat at the bottom" "The client opens a conversation of 26 messages; the newest ten show, oldest of them at the top, the chat is at the bottom and no arrow shows."
first=$(booking.sh create "$prefix" --message "$prefix-first")
second=$(booking.sh create "$prefix" --offset 2 --message "$prefix-other")
client=$(jq -r .clientEmail <<< "$first")
owner=$(jq -r .ownerEmail <<< "$first")
conv=$(jq -r .conversationId <<< "$first")
other=$(jq -r .conversationId <<< "$second")
chat-history.sh "$conv" 25 "$prefix-h"
signin.sh "$client" /settings
pw.sh run-code "async page => {
  let connected;
  const ready = new Promise(r => { connected = r; });
  page.on('websocket', ws => ws.on('framereceived', f => { if (String(f.payload).includes('CONNECTED')) connected(); }));
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('$WEB/messages/$conv');
  const box = page.locator('[class*=\"flex-col-reverse\"]');
  await box.getByText('$prefix-first', { exact: true }).waitFor();
  await ready;
  const texts = await box.getByText(/^$prefix-h-\d+\$/).allInnerTexts();
  const numbers = texts.map(t => Number(t.split('-').pop()));
  if (numbers.join(',') !== [17, 18, 19, 20, 21, 22, 23, 24, 25].join(',')) throw new Error('the first page shows history ' + numbers.join(','));
  if (await box.evaluate(el => el.scrollTop) !== 0) throw new Error('the chat did not open at the bottom');
  if (await page.getByRole('button', { name: 'Scroll to the latest message' }).count()) throw new Error('the arrow shows at the bottom');
}" > /dev/null

step "Scroll up" "The client scrolls 10 px above the bottom and the arrow stays hidden; at 100 px above, the arrow shows."
pw.sh run-code "async page => {
  const box = page.locator('[class*=\"flex-col-reverse\"]');
  const frames = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await box.evaluate(el => { el.scrollTop = -10; });
  await frames();
  if (await page.getByRole('button', { name: 'Scroll to the latest message' }).count()) throw new Error('the arrow shows 10 px above the bottom');
  await box.evaluate(el => { el.scrollTop = -100; });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/arrow.png" > /dev/null

step "Use the arrow" "The client chooses the arrow; the chat scrolls to the latest message and the arrow hides."
pw.sh run-code "async page => {
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).click();
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.querySelector('[class*=\"flex-col-reverse\"]').scrollTop > -16);
}" > /dev/null

step "Message at the bottom" "The skipper's owner sends a message while the client is at the bottom; it shows in the client's chat with no indicator and no arrow."
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" /settings
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  let connected;
  const ready = new Promise(r => { connected = r; });
  page.on('websocket', ws => ws.on('framereceived', f => { if (String(f.payload).includes('CONNECTED')) connected(); }));
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('$WEB/business/messages/$conv');
  await page.getByRole('textbox', { name: 'Write a message' }).waitFor();
  await ready;
  await page.getByRole('textbox', { name: 'Write a message' }).fill('$prefix-live-1');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-1', { exact: true }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  const box = page.locator('[class*=\"flex-col-reverse\"]');
  await box.getByText('$prefix-live-1', { exact: true }).waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (await page.getByRole('button', { name: 'New messages' }).count()) throw new Error('the indicator shows for a message at the bottom');
  if (await page.getByRole('button', { name: 'Scroll to the latest message' }).count()) throw new Error('the arrow shows at the bottom');
}" > /dev/null

step "New message above" "The client scrolls up; the owner sends another message; New messages shows in place of the arrow."
pw.sh run-code "async page => {
  const box = page.locator('[class*=\"flex-col-reverse\"]');
  await box.evaluate(el => { el.scrollTop = -100; });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Write a message' }).fill('$prefix-live-2');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-2', { exact: true }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'New messages' }).waitFor();
  if (await page.getByRole('button', { name: 'Scroll to the latest message' }).count()) throw new Error('the arrow shows beside New messages');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/new-messages.png" > /dev/null

step "Use the indicator" "The client chooses New messages; the chat scrolls to the latest message and the indicator and the arrow hide."
pw.sh run-code "async page => {
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'New messages' }).click();
  await page.getByRole('button', { name: 'New messages' }).waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor({ state: 'detached' });
  await page.waitForFunction(() => document.querySelector('[class*=\"flex-col-reverse\"]').scrollTop > -16);
  await page.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-2', { exact: true }).waitFor();
}" > /dev/null

step "Scroll back by hand" "The client scrolls up and the owner sends a third message so New messages shows; scrolling back to the bottom by hand hides it."
pw.sh run-code "async page => {
  await page.locator('[class*=\"flex-col-reverse\"]').evaluate(el => { el.scrollTop = -100; });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Write a message' }).fill('$prefix-live-3');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-3', { exact: true }).waitFor();
}" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'New messages' }).waitFor();
  await page.locator('[class*=\"flex-col-reverse\"]').evaluate(el => { el.scrollTop = 0; });
  await page.getByRole('button', { name: 'New messages' }).waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Scroll to the latest message' }).waitFor({ state: 'detached' });
}" > /dev/null

step "Load older pages" "The client scrolls to the top twice; ten older messages load each time, in order and without repeats, until all 25 earlier ones show, and a third scroll to the top requests nothing."
pw.sh run-code "async page => {
  const cursorRequests = [];
  page.on('request', r => { if (/\/messages\?.*cursor=/.test(r.url())) cursorRequests.push(r.url()); });
  const box = page.locator('[class*=\"flex-col-reverse\"]');
  const history = async () => (await box.getByText(/^$prefix-h-\d+\$/).allInnerTexts()).map(t => Number(t.split('-').pop()));
  await box.evaluate(el => { el.scrollTop = -100000; });
  await box.getByText('$prefix-h-7', { exact: true }).waitFor();
  const second = await history();
  if (second.join(',') !== Array.from({ length: 19 }, (_, i) => i + 7).join(',')) throw new Error('after the second page the history is ' + second.join(','));
  await box.evaluate(el => { el.scrollTop = -100000; });
  await box.getByText('$prefix-h-1', { exact: true }).waitFor();
  const third = await history();
  if (third.join(',') !== Array.from({ length: 25 }, (_, i) => i + 1).join(',')) throw new Error('after the last page the history is ' + third.join(','));
  await box.evaluate(el => { el.scrollTop = -100000; });
  await page.evaluate(() => fetch('/favicon.ico'));
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (cursorRequests.length !== 2) throw new Error('the chat requested ' + cursorRequests.length + ' older pages: ' + cursorRequests.join(' '));
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/history-top.png" > /dev/null

step "Ignore repeated trigger" "The client reloads the chat and scrolls to the top while the older page is held back; typing in the message box re-triggers the top without a second request; the page then arrives once."
pw.sh run-code "async page => {
  const cursorRequests = [];
  await page.route(/\/conversations\/$conv\/messages\?.*cursor=/, async route => {
    cursorRequests.push(route.request().url());
    await page.evaluate(() => new Promise(r => setTimeout(r, 4000)));
    await route.continue();
  });
  try {
    await page.goto('$WEB/messages/$conv');
    const box = page.locator('[class*=\"flex-col-reverse\"]');
    await box.getByText('$prefix-live-3', { exact: true }).waitFor();
    await box.evaluate(el => { el.scrollTop = -100000; });
    await page.getByRole('textbox', { name: 'Write a message' }).pressSequentially('abc');
    await box.getByText('$prefix-h-10', { exact: true }).waitFor({ timeout: 30000 });
    if (cursorRequests.length !== 1) throw new Error('the top asked for ' + cursorRequests.length + ' older pages while one was loading');
  } finally {
    await page.unroute(/\/conversations\/$conv\/messages\?.*cursor=/);
  }
}" > /dev/null

step "Drop stale page" "The client opens the chat with its first messages request held back, goes to another conversation and back; the held-back page, which carries a message of its own, arrives after the restart and is not shown."
pw.sh run-code "async page => {
  let held = 0;
  let released;
  const done = new Promise(r => { released = r; });
  const pattern = /\/conversations\/$conv\/messages(\?(?!.*cursor).*)?\$/;
  await page.route(pattern, async route => {
    held += 1;
    if (held > 1) return route.continue();
    await page.evaluate(() => new Promise(r => setTimeout(r, 5000)));
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ content: [{ id: 99999999, conversationId: $conv, content: '$prefix-stale', sender: { id: 1, name: 'Stale S.' }, status: 'READ', insertedAt: '2026-01-01T00:00:00Z' }], last: true }) });
    released();
  });
  try {
    await page.goto('$WEB/messages/$conv');
    const main = page.locator('main');
    await main.getByRole('textbox', { name: 'Write a message' }).waitFor();
    await main.locator('a[href=\"/messages/$other\"]').click();
    await main.getByText('$prefix-other', { exact: true }).last().waitFor();
    await main.locator('a[href=\"/messages/$conv\"]').click();
    await main.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-3', { exact: true }).waitFor();
    await done;
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    if (await main.getByText('$prefix-stale', { exact: true }).count()) throw new Error('the stale page replaced the chat');
    await main.locator('[class*=\"flex-col-reverse\"]').getByText('$prefix-live-3', { exact: true }).waitFor();
  } finally {
    await page.unroute(pattern);
  }
}" > /dev/null
