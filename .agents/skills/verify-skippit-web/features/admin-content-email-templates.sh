# List, open, edit and delete email templates in the admin area, and see which events New Template offers.
# touches: src/components/cms/email/email-template-form.tsx src/components/cms/email/email-templates-item-menu.tsx src/components/cms/email/email-templates.tsx src/hooks/cms/use-email-template-form.ts src/pages/admin/email/templates/[id].tsx src/pages/admin/email/templates/index.tsx
# covers: /admin/email/templates, /admin/email/templates/[id]
# known failure: New Template after delete
# shares: email-templates: deletes and recreates the template of the NEWSLETTER_UNSUBSCRIBE event
# expects: the list shows every template with its id, event and English subject under ID, Event and Subject headers (email-templates.tsx: EmailTemplates; index.tsx: EmailTemplatesPage) -> Open list
# expects: a row menu offers Edit and Test links to the template's pages and Delete (email-templates-item-menu.tsx: EmailTemplatesItemMenu) -> Open item menu
# expects: a row link opens the template form with its event heading, status, language tabs, subject, body and a Go to Test link (email-templates.tsx: EmailTemplates; [id].tsx: EmailTemplateFormPage; email-template-form.tsx: EmailTemplateForm; use-email-template-form.ts: useEmailTemplateForm) -> Open template
# expects: Back returns to the previous page (email-template-form.tsx: EmailTemplateForm) -> Open template
# expects: Delete removes the template from the backend and its row from the list (index.tsx: onDelete, EmailTemplatesPage; email-templates-item-menu.tsx: EmailTemplatesItemMenu) -> Delete template
# expects: Save on an existing template updates it and returns to the list with the new subject (use-email-template-form.ts: onSubmit; [id].tsx: onSubmit) -> Edit template
# expects: deleting a language of an existing template and saving removes its translation (email-template-form.tsx: deleteLang; use-email-template-form.ts: onSubmit) -> Remove language
# expects: the New Template menu lists only events without a template, each linking to the create form of that event (email-templates.tsx: EmailTemplates) -> New Template after delete

admin=verify-admin-content-email-templates@example.com
event=NEWSLETTER_UNSUBSCRIBE
prefix=verify-email-templates-
original='{"event":"NEWSLETTER_UNSUBSCRIBE","status":"ACTIVE","translations":{"en":{"id":"","locale":"","subject":"Skippit unsubscribed from newsletter","body":"<span>Why ma dude?</span>"}}}'

templates() { api.sh --as "$admin" GET /api/admin/email/templates; }
template_id() { templates | jq -r --arg e "$1" '[.[] | select(.event == $e)][0].id // empty'; }
live_ids() { db.sh "select id from skp_email_template where event = '$event' and status <> 'DELETED' order by id"; }
cleanup() {
  local id
  for id in $(live_ids); do
    if api.sh --as "$admin" GET "/api/admin/email/templates/$id" | jq -e --arg p "$prefix" '[.translations[].subject] | any(startswith($p))' > /dev/null; then
      api.sh --as "$admin" DELETE "/api/admin/email/templates/$id" > /dev/null || true
    fi
  done
  [[ -n $(template_id "$event") ]] || api.sh --as "$admin" POST /api/admin/email/templates "$original" > /dev/null || true
}
absent() { test -z "$(template_id "$1")"; }
settle='async page => { for (let i = 0; i < 3; i++) await page.evaluate(() => new Promise(r => requestAnimationFrame(() => r()))); }'

account.sh create "$admin" admin Verify Admin > /dev/null
cleanup
original_id=$(template_id "$event")

step "Open list" "The admin opens /admin/email/templates; every template shows its id, event and English subject under ID, Event and Subject headers."
signin.sh "$admin" /admin/email/templates
pw.sh run-code "async page => {
  const main = page.getByRole('main');
  const row = main.getByRole('listitem').filter({ hasText: '$event' });
  await row.waitFor();
  const head = main.getByRole('listitem').first();
  for (const name of ['ID', 'Event', 'Subject']) await head.getByText(name, { exact: true }).waitFor();
  await row.getByText('$original_id', { exact: true }).waitFor();
  await row.getByText('Skippit unsubscribed from newsletter', { exact: true }).waitFor();
  await main.getByRole('listitem').filter({ hasText: 'REGISTER' }).first().getByText('Verify email', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/list.png" > /dev/null

step "Open item menu" "Open the row's Menu; Edit and Test link to the template's pages and Delete is offered."
pw.sh run-code "async page => {
  await page.getByRole('main').getByRole('listitem').filter({ hasText: '$event' }).getByRole('button', { name: 'Menu' }).click();
  const edit = page.getByRole('menuitem', { name: 'Edit' });
  await edit.waitFor();
  await page.getByRole('menuitem', { name: 'Delete' }).waitFor();
  const editHref = await edit.getAttribute('href');
  const testHref = await page.getByRole('menuitem', { name: 'Test' }).getAttribute('href');
  if (editHref !== '/admin/email/templates/$original_id') throw new Error('Edit href ' + editHref);
  if (testHref !== '/admin/email/templates/test/$original_id') throw new Error('Test href ' + testHref);
  await page.keyboard.press('Escape');
  await edit.waitFor({ state: 'hidden' });
}" > /dev/null

step "Open template" "Choose the row; the form opens with the event heading, status ACTIVE, the en tab, the stored subject and body and a Go to Test link; Back returns to the list."
pw.sh run-code "async page => {
  await page.getByRole('main').getByRole('listitem').filter({ hasText: '$event' }).getByRole('link').click();
  await page.waitForURL('**/admin/email/templates/$original_id');
  await page.getByRole('heading', { name: 'Email template for: $event' }).waitFor();
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  await page.getByRole('textbox', { name: 'Subject' }).and(page.locator('[value=\"Skippit unsubscribed from newsletter\"]')).waitFor();
  await page.getByText('<span>Why ma dude?</span>', { exact: true }).waitFor();
  const status = await page.getByRole('combobox', { name: 'Status' }).inputValue();
  if (status !== 'ACTIVE') throw new Error('status ' + status);
  const href = await page.getByRole('link', { name: 'Go to Test' }).getAttribute('href');
  if (href !== '/admin/email/templates/test/$original_id') throw new Error('Go to Test href ' + href);
  await page.getByRole('button', { name: 'Back' }).click();
  await page.waitForURL('**/admin/email/templates');
  await page.getByRole('main').getByRole('listitem').filter({ hasText: '$event' }).waitFor();
}" > /dev/null

step "Delete template" "Choose Delete in the row's menu; the row disappears, a neighbor stays, and the backend lists no template for the event."
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates');
  const main = page.getByRole('main');
  await main.getByRole('listitem').filter({ hasText: '$event' }).getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('menuitem', { name: 'Delete' }).waitFor({ state: 'hidden' });
  await main.getByText('$event', { exact: true }).waitFor({ state: 'detached' });
  await main.getByRole('listitem').filter({ hasText: 'NEWSLETTER_SUBSCRIBE' }).waitFor();
}" > /dev/null
wait_for 10 absent "$event" > /dev/null

step "Edit template" "Open a template with en and el, set new en and el subjects and bodies, choose Save; the list shows the new en subject and the backend stores every change."
api.sh --as "$admin" POST /api/admin/email/templates "$(jq -nc --arg e "$event" --arg p "$prefix" '{event: $e, status: "ACTIVE", translations: {en: {id: "", locale: "", subject: ($p + "en-1"), body: "verify email templates body en"}, el: {id: "", locale: "", subject: ($p + "el-1"), body: "verify email templates body el"}}}')" > /dev/null
id=$(template_id "$event")
test -n "$id"
pw.sh run-code "async page => {
  const body = async text => { await page.locator('#email-template-body .ace_content').click(); await page.keyboard.press('Control+A'); await page.keyboard.type(text); await page.keyboard.press('Escape'); };
  await page.goto('$WEB/admin/email/templates');
  await page.getByRole('main').getByRole('listitem').filter({ hasText: '$event' }).getByRole('link').click();
  await page.waitForURL('**/admin/email/templates/$id');
  await page.getByRole('tab', { name: 'el' }).waitFor();
  if (await page.getByRole('combobox', { name: 'Status' }).inputValue() !== 'ACTIVE') throw new Error('stored status not shown');
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}en-2');
  await body('verify email templates body en two');
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}el-2');
  await body('verify email templates body el two');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForURL('**/admin/email/templates');
  await page.getByRole('main').getByRole('listitem').filter({ hasText: '$event' }).getByText('${prefix}en-2', { exact: true }).waitFor();
}" > /dev/null
api.sh --as "$admin" GET "/api/admin/email/templates/$id" | tee "$EVIDENCE/edited.json" | jq -e --arg p "$prefix" '.status == "ACTIVE" and .translations.en.subject == ($p + "en-2") and .translations.en.body == "verify email templates body en two" and .translations.el.subject == ($p + "el-2") and .translations.el.body == "verify email templates body el two"' > /dev/null

step "Remove language" "Open the template, choose Delete language on the el tab, set status DISABLED and Save; the backend keeps only the en translation with status DISABLED."
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates/$id');
  await page.getByRole('textbox', { name: 'Subject' }).and(page.locator('[value="${prefix}en-2"]')).waitFor();
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByRole('button', { name: 'Delete language' }).click();
  await page.getByRole('tab', { name: 'el' }).waitFor({ state: 'detached' });
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  await page.getByRole('combobox', { name: 'Status' }).selectOption('DISABLED');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForURL('**/admin/email/templates');
}" > /dev/null
api.sh --as "$admin" GET "/api/admin/email/templates/$id" | tee "$EVIDENCE/language-removed.json" | jq -e --arg p "$prefix" '.status == "DISABLED" and (.translations | keys) == ["en"] and .translations.en.subject == ($p + "en-2")' > /dev/null

step "New Template after delete" "With the event's template deleted, reload the list and open New Template; the menu offers that event and no event that has a template, linking to its create form."
api.sh --as "$admin" DELETE "/api/admin/email/templates/$id" > /dev/null
wait_for 10 absent "$event" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates');
  const main = page.getByRole('main');
  await main.getByRole('listitem').filter({ hasText: 'NEWSLETTER_SUBSCRIBE' }).waitFor();
  await main.getByRole('button', { name: 'New Template' }).click();
  if (await page.getByRole('menuitem').filter({ hasText: 'REGISTER' }).count()) throw new Error('New Template offers an event that has a template');
  const item = page.getByRole('menuitem').filter({ hasText: '$event' });
  await item.waitFor({ timeout: 10000 });
  const href = await item.getByRole('link').getAttribute('href');
  if (href !== '/admin/email/templates/create?event=$event') throw new Error('create href ' + href);
}" > /dev/null
