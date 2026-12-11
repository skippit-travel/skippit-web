# See how many conversations are unread in the header and which ones in the list, and have them turn read by reading them.
# touches: src/hooks/messaging/use-unread-count.ts src/hooks/messaging/use-chat.ts src/components/general/unread-badge.tsx src/components/layout/header/header.tsx src/components/layout/header/user-menu-dropdown.tsx src/components/messaging/conversation-teaser.tsx src/components/messaging/messages-page.tsx src/utils/transform/transform-messaging.ts src/hooks/use-pages.ts src/actions/swr-config.ts
# expects: the account menu button, its Messages entry and the business Messages link show the number of conversations with unread messages, also to a screen reader, and nothing when there are none (header.tsx: Header; user-menu-dropdown.tsx: UserMenuDropdown; unread-badge.tsx: UnreadBadge) -> Unread in the header, Read one, Own message
# expects: a conversation whose last message is the other participant's and unread is marked Unread in the list, and no other (conversation-teaser.tsx: ConversationTeaser; transform-messaging.ts: transformConversation) -> Unread in the list, Own message
# expects: opening a conversation clears its Unread mark and lowers the count without a reload (use-chat.ts: markRead; use-unread-count.ts: refreshConversations) -> Read one
# expects: a message that arrives while another page is open raises the count and, in the list, shows with its conversation marked Unread, with no reload and no loading overlay (use-unread-count.ts: useUnreadCount; messages-page.tsx: MessagesPage; swr-config.ts: showLoadingUntilFirstData) -> New message arrives
# expects: a message that arrives in an open chat whose tab is hidden stays unread until the tab is looked at again (use-chat.ts: markRead) -> Hidden tab

prefix=verify-msg-badge-${EPOCHSECONDS: -5}
client=$prefix-client@example.com
owner=$prefix-owner@example.com

cleanup() { skipper.sh delete "$prefix" > /dev/null || true; }
owner_pw() { VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh "$@"; }
client_sends() {
  pw.sh run-code "async page => {
    const box = page.getByRole('textbox', { name: 'Write a message' });
    await box.fill('$1');
    await page.getByRole('button', { name: 'Send' }).click();
    await page.locator('p').filter({ hasText: '$1' }).waitFor();
  }" > /dev/null
}
status_is() { test "$(db.sh "select status from msg_message where conversation_fk = $1 and content = '$2'")" = "$3"; }

step "Unread in the header" "The owner has two conversations with an unread message each; on /settings the account menu shows 2, its Messages entry shows 2, and on the business dashboard the Messages link shows 2."
first=$(booking.sh create "$prefix" --message "$prefix-one" | jq -er .conversationId)
second=$(booking.sh create "$prefix" --offset 1 --message "$prefix-two" | jq -er .conversationId)
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" /settings
owner_pw run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 800 });
  const menu = page.getByRole('banner').getByRole('button', { name: 'Open account menu, 2 unread conversations', exact: true });
  await menu.waitFor();
  if (!(await menu.innerText()).includes('2')) throw new Error('the menu button shows no number');
  await menu.click();
  await page.getByRole('menuitem', { name: 'Messages, 2 unread conversations', exact: true }).waitFor();
}" > /dev/null
owner_pw screenshot --filename="$EVIDENCE/menu.png" > /dev/null
owner_pw run-code "async page => {
  await page.goto('$WEB/business/dashboard');
  await page.getByRole('banner').getByRole('link', { name: 'Messages, 2 unread conversations', exact: true }).waitFor();
}" > /dev/null

step "Unread in the list" "On /business/messages both conversations are marked Unread."
owner_pw run-code "async page => {
  await page.goto('$WEB/business/messages');
  const teasers = page.locator('main a[href^=\"/business/messages/\"]');
  await teasers.nth(1).waitFor();
  for (let n = 0; n < 2; n++) if (!(await teasers.nth(n).textContent()).includes('Unread')) throw new Error('teaser ' + n + ' is not marked Unread');
}" > /dev/null
owner_pw screenshot --filename="$EVIDENCE/unread-list.png" > /dev/null

step "Read one" "The owner opens the first conversation; without a reload its mark goes, the other keeps its own, and the count falls to 1."
owner_pw run-code "async page => {
  await page.evaluate(() => { window.verifyNoReload = true; });
  await page.locator('main a[href=\"/business/messages/$first\"]').click();
  await page.getByRole('banner').getByRole('link', { name: 'Messages, 1 unread conversation', exact: true }).waitFor();
  await page.locator('main a[href=\"/business/messages/$first\"]').filter({ hasNotText: 'Unread' }).waitFor();
  await page.locator('main a[href=\"/business/messages/$second\"]').filter({ hasText: 'Unread' }).waitFor();
  if (!(await page.evaluate(() => window.verifyNoReload === true))) throw new Error('the page reloaded');
}" > /dev/null
owner_pw screenshot --filename="$EVIDENCE/one-read.png" > /dev/null

step "Own message" "The client, who wrote last in both conversations, opens the first one; neither is marked Unread and the account menu shows no number."
signin.sh "$client" "/messages/$first"
pw.sh run-code "async page => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.getByRole('textbox', { name: 'Write a message' }).waitFor();
  const teasers = page.locator('main a[href^=\"/messages/\"]');
  await teasers.nth(1).waitFor();
  if (await teasers.filter({ hasText: 'Unread' }).count()) throw new Error('my own message marks a conversation Unread');
  await page.getByRole('banner').getByRole('button', { name: 'Open account menu', exact: true }).waitFor();
}" > /dev/null

step "New message arrives" "The owner opens the list with no conversation selected and the client writes in the first conversation; within 40 s the list shows the message as Unread and the count rises to 2, with no reload and no loading overlay."
owner_pw run-code "async page => {
  await page.goto('$WEB/business/messages');
  await page.getByRole('banner').getByRole('link', { name: 'Messages, 1 unread conversation', exact: true }).waitFor();
  await page.locator('main a[href=\"/business/messages/$second\"]').waitFor();
  await page.locator('div.fixed.inset-0:has(> svg.animate-spin)').first().waitFor({ state: 'detached' });
  await page.evaluate(() => {
    window.verifyNoReload = true;
    window.verifyOverlays = 0;
    new MutationObserver(() => { if (document.querySelector('div.fixed.inset-0 > svg.animate-spin')) window.verifyOverlays++; }).observe(document.body, { childList: true, subtree: true });
  });
}" > /dev/null
client_sends "$prefix-three"
owner_pw run-code "async page => {
  await page.locator('main a[href=\"/business/messages/$first\"]').filter({ hasText: '$prefix-three' }).filter({ hasText: 'Unread' }).waitFor({ timeout: 40000 }); // slow: the list refreshes every 30 s
  await page.getByRole('banner').getByRole('link', { name: 'Messages, 2 unread conversations', exact: true }).waitFor({ timeout: 10000 });
  if (!(await page.evaluate(() => window.verifyNoReload === true))) throw new Error('the page reloaded');
  if (await page.evaluate(() => window.verifyOverlays)) throw new Error('the refresh showed the loading overlay');
}" > /dev/null

step "Hidden tab" "The owner opens the first conversation and the tab becomes hidden; the client's next message shows in it but stays SENT; when the tab is shown again it turns READ."
owner_pw run-code "async page => {
  await page.locator('main a[href=\"/business/messages/$first\"]').click();
  await page.locator('p').filter({ hasText: '$prefix-three' }).waitFor();
  await page.getByRole('banner').getByRole('link', { name: 'Messages, 1 unread conversation', exact: true }).waitFor();
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); });
}" > /dev/null
client_sends "$prefix-four"
owner_pw run-code "async page => {
  await page.locator('p').filter({ hasText: '$prefix-four' }).waitFor();
  await page.evaluate(() => fetch('/favicon.ico'));
}" > /dev/null
status_is "$first" "$prefix-four" SENT
owner_pw run-code "async page => {
  await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
}" > /dev/null
wait_for 15 status_is "$first" "$prefix-four" READ
