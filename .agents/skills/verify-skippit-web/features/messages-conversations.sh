# Browse the conversation list on /messages and /business/messages: page through it, open one, and see the empty and unknown states.
# touches: src/components/messaging/conversation-teaser.tsx src/components/messaging/conversations-history.tsx src/components/messaging/messages-page.tsx src/pages/business/messages/[[...id]].tsx src/pages/messages/[[...id]].tsx
# covers: /messages/[[...id]], /business/messages/[[...id]]
# expects: a signed-in account with no conversation sees the Messages title, the empty-list message and the prompt to select a conversation (conversations-history.tsx: ConversationsHistory; messages-page.tsx: MessagesPage) -> Open empty list
# expects: the business messages page lists the owner's conversations under the Messages title in the business layout, with the empty-list message gone and the prompt to select one (business/messages/[[...id]].tsx: BusinessMessagesPage; conversations-history.tsx: ConversationsHistory; messages-page.tsx: MessagesPage) -> Open business list
# expects: a conversation teaser shows the other participant's name, the last message and the booked dates, newest conversation first (conversation-teaser.tsx: ConversationTeaser; conversations-history.tsx: ConversationsHistory) -> Open business list
# expects: the list loads ten conversations first (messages-page.tsx: MessagesPage; conversations-history.tsx: ConversationsHistory) -> Open business list
# expects: reaching the last teaser loads the next page of conversations (conversations-history.tsx: ConversationsHistory; messages-page.tsx: MessagesPage) -> Load next page
# expects: no further page is requested after the last one (messages-page.tsx: MessagesPage) -> Load next page
# expects: choosing a teaser opens its conversation at its own address and marks the teaser as the selected one (conversation-teaser.tsx: ConversationTeaser; business/messages/[[...id]].tsx: BusinessMessagesPage; messages-page.tsx: MessagesPage) -> Select conversation
# expects: the client messages page opens the conversation named in its address, listing the skipper under the skipper's name, in the client layout (messages/[[...id]].tsx: ClientMessagesPage; conversation-teaser.tsx: ConversationTeaser) -> Open client page
# expects: a conversation that does not exist or belongs to others opens no chat and no prompt, and the list stays (messages-page.tsx: MessagesPage) -> Open foreign conversation, Open unknown conversation
# expects: on a narrow screen an open conversation hides the list and shows the chat with a back link (messages-page.tsx: MessagesPage) -> Open narrow chat
# expects: on a narrow screen the list without a selection hides the chat and its prompt (messages-page.tsx: MessagesPage) -> Back to narrow list

prefix=verify-msg-convs-$EPOCHSECONDS
empty=$prefix-empty@example.com

cleanup() { skipper.sh delete "$prefix" || true; }

step "Open empty list" "An account with no conversation opens /messages; it shows the Messages title, the empty-list message and the prompt to select a conversation, and no conversation."
account.sh create "$empty" user Verify Empty > /dev/null
for n in $(seq 1 11); do
  booking=$(booking.sh create "$prefix" --offset $((n - 1)) --message "$prefix-chat-$n")
  ids[n]=$(jq -r .conversationId <<< "$booking")
  from[n]=$(jq -r .from <<< "$booking")
  to[n]=$(jq -r .to <<< "$booking")
done
client=$(jq -r .clientEmail <<< "$booking")
owner=$(jq -r .ownerEmail <<< "$booking")
name=$(jq -r .firstName <<< "$booking")
VERIFY_SESSION=$VERIFY_FEATURE-empty signin.sh "$empty" /settings
VERIFY_SESSION=$VERIFY_FEATURE-empty pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto('$WEB/messages');
  const main = page.locator('main');
  await main.getByRole('heading', { name: 'Messages', level: 1 }).waitFor();
  await main.getByText('No messages yet. Conversations start when a booking is requested.').waitFor();
  await main.getByText('Select a conversation to read it.').waitFor();
  if (await main.locator('a[href^=\"/messages/\"]').count()) throw new Error('an account with no conversation lists one');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-empty pw.sh screenshot --filename="$EVIDENCE/empty-list.png" > /dev/null

step "Open business list" "The skipper's owner opens /business/messages; the Messages title and ten teasers show, newest first, each with the client's name, the last message and the booked dates, with the prompt to select a conversation and the business navigation."
dates_of() {
  local start=%d
  [[ ${from[$1]%-*} == "${to[$1]%-*}" ]] || start='%d %b'
  echo "$(LC_ALL=C date -d "${from[$1]}" "+$start") - $(LC_ALL=C date -d "${to[$1]}" '+%d %b, %Y')"
}
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" /settings
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto('$WEB/business/messages');
  const main = page.locator('main');
  await main.getByRole('heading', { name: 'Messages', level: 1 }).waitFor();
  const teasers = main.locator('a[href^=\"/business/messages/\"]');
  await teasers.first().waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const count = await teasers.count();
  if (count !== 10) throw new Error('the first page lists ' + count + ' conversations, not 10');
  const newest = (await teasers.first().innerText()).replace(/\s+/g, ' ');
  for (const part of ['Verify C.', '$prefix-chat-11', '$(dates_of 11)']) {
    if (!newest.includes(part)) throw new Error('the newest teaser lacks ' + part + ': ' + newest);
  }
  const oldest = (await teasers.nth(9).innerText()).replace(/\s+/g, ' ');
  if (!oldest.includes('$prefix-chat-2') || !oldest.includes('$(dates_of 2)')) throw new Error('the tenth teaser is not the second booking: ' + oldest);
  if (await main.getByText('$prefix-chat-1', { exact: true }).count()) throw new Error('the oldest conversation shows before the next page loads');
  if (await main.getByText('No messages yet. Conversations start when a booking is requested.').count()) throw new Error('the empty-list message shows beside conversations');
  await main.getByText('Select a conversation to read it.').waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Listings' }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/business-list.png" > /dev/null

step "Select conversation" "The owner chooses the newest teaser; the address becomes that conversation's, the teaser is the one marked selected, the chat opens with the client's name and a message box, and the prompt is gone."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const main = page.locator('main');
  await main.getByText('$prefix-chat-11', { exact: true }).click();
  await page.waitForURL('**/business/messages/${ids[11]}');
  await main.getByRole('heading', { name: 'Verify C.', level: 2 }).waitFor();
  await main.getByRole('textbox', { name: 'Write a message' }).waitFor();
  const selected = main.locator('a[aria-current=\"page\"]');
  await selected.waitFor();
  if (await selected.count() !== 1) throw new Error('more than one teaser is selected');
  if (await selected.getAttribute('href') !== '/business/messages/${ids[11]}') throw new Error('the selected teaser is another conversation');
  if (await main.getByText('Select a conversation to read it.').count()) throw new Error('the prompt shows beside an open conversation');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/conversation-selected.png" > /dev/null

step "Open client page" "The client opens /messages/<id> of that conversation; the skipper's public name heads the chat and is listed with the selected teaser, and the layout is the client's, not the business one."
VERIFY_SESSION=$VERIFY_FEATURE-client signin.sh "$client" /settings
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto('$WEB/messages/${ids[11]}');
  const main = page.locator('main');
  await main.getByRole('heading', { name: '$name v.', level: 2 }).waitFor();
  const selected = main.locator('a[aria-current=\"page\"]');
  await selected.waitFor();
  const text = (await selected.innerText()).replace(/\s+/g, ' ');
  if (!text.includes('$name v.') || !text.includes('$prefix-chat-11')) throw new Error('the selected teaser shows: ' + text);
  if (await selected.getAttribute('href') !== '/messages/${ids[11]}') throw new Error('the selected teaser is another conversation');
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu' }).waitFor();
  if (await page.getByRole('banner').getByRole('link', { name: 'Listings' }).count()) throw new Error('the client page shows the business navigation');
}" > /dev/null

step "Open foreign conversation" "An account that is not in the conversation opens its /messages/<id>; its own list shows, but no chat and no prompt open."
VERIFY_SESSION=$VERIFY_FEATURE-empty pw.sh run-code "async page => {
  await page.goto('$WEB/messages/${ids[11]}');
  const main = page.locator('main');
  await main.getByText('No messages yet. Conversations start when a booking is requested.').waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (await main.getByRole('textbox', { name: 'Write a message' }).count()) throw new Error('a stranger sees the chat');
  if (await main.getByText('Select a conversation to read it.').count()) throw new Error('the prompt shows on an address with an id');
}" > /dev/null

step "Open unknown conversation" "The client opens /messages/<an id that does not exist>; the list shows, but no chat and no prompt open."
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh run-code "async page => {
  const missing = page.waitForResponse(r => r.url().includes('/api/conversations/987654321'));
  await page.goto('$WEB/messages/987654321');
  await missing;
  const main = page.locator('main');
  await main.locator('a[href^=\"/messages/\"]').first().waitFor();
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  if (await main.getByRole('textbox', { name: 'Write a message' }).count()) throw new Error('an unknown conversation shows a chat');
  if (await main.getByText('Select a conversation to read it.').count()) throw new Error('the prompt shows on an address with an id');
}" > /dev/null

step "Open narrow chat" "On a narrow screen the client opens /messages/<id>; the list is hidden and the chat shows with a Back to messages link."
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh run-code "async page => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('$WEB/messages/${ids[11]}');
  const main = page.locator('main');
  await main.getByRole('textbox', { name: 'Write a message' }).waitFor();
  await main.getByRole('link', { name: 'Back to messages' }).waitFor();
  if (await main.getByRole('heading', { name: 'Messages', level: 1 }).isVisible()) throw new Error('the list shows beside an open chat on a narrow screen');
}" > /dev/null

step "Back to narrow list" "The client chooses Back to messages; the list shows and the chat and its prompt are hidden."
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh run-code "async page => {
  const main = page.locator('main');
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  await main.getByRole('link', { name: 'Back to messages' }).click();
  await main.getByRole('heading', { name: 'Messages', level: 1 }).waitFor();
  await page.waitForURL('**/messages');
  if (await main.getByRole('textbox', { name: 'Write a message' }).count()) throw new Error('the chat stays after going back');
  if (await main.getByText('Select a conversation to read it.').isVisible()) throw new Error('the prompt shows on a narrow screen');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-client pw.sh screenshot --filename="$EVIDENCE/narrow-list.png" > /dev/null

step "Load next page" "The owner scrolls the list to its last teaser; the eleventh conversation loads and the list ends there, with no further page requested."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const requests = [];
  page.on('request', r => { if (r.url().includes('/api/conversations?')) requests.push(r.url()); });
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto('$WEB/business/messages');
  const main = page.locator('main');
  const teasers = main.locator('a[href^=\"/business/messages/\"]');
  await teasers.first().waitFor();
  await teasers.last().scrollIntoViewIfNeeded();
  await main.getByText('$prefix-chat-1', { exact: true }).waitFor();
  if (await teasers.count() !== 11) throw new Error('the list shows ' + await teasers.count() + ' conversations after the next page, not 11');
  await teasers.last().scrollIntoViewIfNeeded();
  await page.evaluate(() => fetch('/favicon.ico'));
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const nextPages = requests.filter(url => !url.includes('page=0'));
  if (nextPages.length !== 1 || !nextPages[0].includes('page=1')) throw new Error('after the first page the list requested ' + nextPages.length + ' pages, not only the second: ' + nextPages.slice(0, 6).join(' '));
  if (await teasers.count() !== 11) throw new Error('the list changed after its last page');
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh screenshot --filename="$EVIDENCE/next-page.png" > /dev/null
