# Restrict the tags page to administrators.
# touches: src/auth/auth-store.ts src/auth/with-auth.tsx src/pages/admin/tags.tsx
# expects: a signed-in account without the permission is sent home from a permission-gated page, and one with it stays (auth-store.ts: checkPermissions, getAuthState) -> Check permissions

user=verify-auth-permissions-1@example.com
admin=verify-auth-session-admin@example.com
account.sh create "$user" user Verify Session > /dev/null
account.sh create "$admin" admin Verify Admin > /dev/null

step "Check permissions" "A plain account opening /admin/tags is sent to the home page; an admin account opening it stays on /admin/tags."
signin.sh "$user" /
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/tags');
  await page.waitForURL('$WEB/');
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
}" > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-admin signin.sh "$admin" /admin/tags
VERIFY_SESSION=$VERIFY_FEATURE-admin pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Open account menu' }).waitFor();
  await page.getByRole('button', { name: 'Add record', exact: true }).waitFor();
  if (page.url() !== '$WEB/admin/tags') throw new Error('admin went to ' + page.url());
}" > /dev/null
