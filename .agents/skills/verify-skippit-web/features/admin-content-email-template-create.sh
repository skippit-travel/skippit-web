# Create an email template with languages in the admin area and see the form refuse a save without an event, subject or English translation.
# touches: src/components/cms/email/email-template-form.tsx src/hooks/cms/use-email-template-form.ts src/pages/admin/email/templates/create.tsx
# covers: /admin/email/templates/create
# known failure: Create template
# shares: email-templates: deletes and recreates the template of the NEWSLETTER_UNSUBSCRIBE event
# expects: the create form has no Go to Test link, offers the statuses ACTIVE and DISABLED, and starts with an empty English tab (create.tsx: EmailTemplateFormPage; email-template-form.tsx: EmailTemplateForm) -> Create with empty subject
# expects: saving without an event is refused (email-template-form.tsx: validate) -> Create without event
# expects: saving with an empty subject on the open tab is stopped by the form's required subject (email-template-form.tsx: EmailTemplateForm) -> Create with empty subject
# expects: every language needs its own subject before a save, and its tab shows "Please enter Subject" (email-template-form.tsx: validate) -> Add and delete languages
# expects: Add language lists only locales the template lacks and adds an empty tab for the chosen one (email-template-form.tsx: addLang, EmailTemplateForm) -> Add and delete languages
# expects: Delete language removes the selected tab and selects a remaining one (email-template-form.tsx: deleteLang) -> Add and delete languages
# expects: saving without an English translation is refused (email-template-form.tsx: validate) -> English is mandatory
# expects: Delete language on the only language empties it and keeps its tab (email-template-form.tsx: deleteLang) -> Delete the last language
# expects: Save stores status, subject and body of every language and returns to the list (create.tsx: onSubmit; use-email-template-form.ts: onSubmit) -> Create template
# expects: the create form of an event shows that event in its heading and saves the template for it (email-template-form.tsx: EmailTemplateForm; use-email-template-form.ts: useEmailTemplateForm) -> Create template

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

step "Create without event" "Sign in as the admin, open the create form without an event, enter a subject and choose Save; nothing is saved and the form stays."
signin.sh "$admin" /admin/email/templates/create
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates/create');
  await page.getByRole('heading', { name: /Email template for:/ }).waitFor();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}no-event');
  await page.getByRole('button', { name: 'Save' }).click();
  await ($settle)(page);
  if (!page.url().endsWith('/admin/email/templates/create')) throw new Error('left the form: ' + page.url());
}" > /dev/null
templates | jq -e --arg p "${prefix}no-event" '[.[] | select([.translations[].subject] | any(. == $p))] | length == 0' > /dev/null

step "Create with empty subject" "Open the create form of an event; it opens with status ACTIVE and DISABLED offered, an empty en tab and no Go to Test link; Save with an empty subject is stopped by the required Subject and saves nothing."
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates/create?event=$event');
  await page.getByRole('heading', { name: /Email template for:/ }).waitFor();
  const select = page.getByRole('combobox', { name: 'Status' });
  if (await select.inputValue() !== 'ACTIVE') throw new Error('default status');
  const options = await select.locator('option').allTextContents();
  if (!options.includes('ACTIVE') || !options.includes('DISABLED')) throw new Error('status options ' + options);
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  if (await page.getByRole('tab').count() !== 1) throw new Error('more than one tab');
  if (await page.getByRole('textbox', { name: 'Subject' }).inputValue() !== '') throw new Error('subject not empty');
  if (await page.getByRole('link', { name: 'Go to Test' }).count()) throw new Error('Go to Test on a new template');
  await page.getByRole('button', { name: 'Save' }).click();
  await ($settle)(page);
  if (!await page.getByRole('textbox', { name: 'Subject' }).evaluate(e => e.validity.valueMissing)) throw new Error('the empty subject is not flagged as missing');
  if (!page.url().includes('/admin/email/templates/create')) throw new Error('left the form: ' + page.url());
}" > /dev/null
test "$(template_id "$event")" = "$original_id"

step "Add and delete languages" "Add language lists only el; choosing it adds an el tab and the list then offers nothing; Save with an empty el subject shows the error on the el tab; Delete language on el removes it and selects en."
pw.sh run-code "async page => {
  const add = page.getByRole('button', { name: 'Add language' });
  await add.click();
  await page.getByRole('button', { name: 'el', exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'en', exact: true }).count()) throw new Error('the list offers en, which the template has');
  await page.getByRole('button', { name: 'el', exact: true }).click();
  await page.getByRole('tab', { name: 'el' }).waitFor();
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  await add.click();
  await ($settle)(page);
  for (const locale of ['el', 'en']) if (await page.getByRole('button', { name: locale, exact: true }).count()) throw new Error('the list still offers ' + locale);
  await add.click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}en-1');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByText('Please enter Subject', { exact: true }).waitFor();
  if (!page.url().includes('/admin/email/templates/create')) throw new Error('left the form: ' + page.url());
  await page.getByRole('button', { name: 'Delete language' }).click();
  await page.getByRole('tab', { name: 'el' }).waitFor({ state: 'detached' });
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  if (await page.getByRole('textbox', { name: 'Subject' }).inputValue() !== '${prefix}en-1') throw new Error('the en subject was lost');
}" > /dev/null
test "$(template_id "$event")" = "$original_id"

step "English is mandatory" "With only an el tab left, Save is refused and nothing is saved; Add language then offers en again."
pw.sh run-code "async page => {
  const add = page.getByRole('button', { name: 'Add language' });
  await add.click();
  await page.getByRole('button', { name: 'el', exact: true }).click();
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}el-1');
  await page.getByRole('tab', { name: 'en' }).click();
  await page.getByRole('button', { name: 'Delete language' }).click();
  await page.getByRole('tab', { name: 'en' }).waitFor({ state: 'detached' });
  await page.getByRole('tab', { name: 'el', selected: true }).waitFor();
  await page.getByRole('button', { name: 'Save' }).click();
  await ($settle)(page);
  if (!page.url().includes('/admin/email/templates/create')) throw new Error('left the form: ' + page.url());
  await add.click();
  await page.getByRole('button', { name: 'en', exact: true }).click();
  await page.getByRole('tab', { name: 'en' }).waitFor();
}" > /dev/null
test "$(template_id "$event")" = "$original_id"

step "Delete the last language" "Remove el so only en is left, fill its subject and body and choose Delete language; the subject and body are emptied and the en tab stays."
pw.sh run-code "async page => {
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByRole('button', { name: 'Delete language' }).click();
  await page.getByRole('tab', { name: 'el' }).waitFor({ state: 'detached' });
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}to-clear');
  await page.locator('#email-template-body .ace_content').click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('verify email templates body to clear');
  await page.keyboard.press('Escape');
  await page.getByText('verify email templates body to clear').waitFor();
  await page.getByRole('button', { name: 'Delete language' }).click();
  await page.getByText('verify email templates body to clear').waitFor({ state: 'detached' });
  if (await page.getByRole('textbox', { name: 'Subject' }).inputValue() !== '') throw new Error('subject was not emptied');
  await page.getByRole('tab', { name: 'en', selected: true }).waitFor();
  if (await page.getByRole('tab').count() !== 1) throw new Error('tabs: ' + await page.getByRole('tab').count());
}" > /dev/null

step "Create template" "Save a template for an event that has none: the create form of the event shows that event in its heading; with status DISABLED, en and el subjects and bodies, Save returns to the list with the new row and the backend stores both languages."
api.sh --as "$admin" DELETE "/api/admin/email/templates/$original_id" > /dev/null
wait_for 10 absent "$event" > /dev/null
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/email/templates/create?event=$event');
  await page.getByRole('heading', { name: 'Email template for: $event' }).waitFor({ timeout: 10000 });
  const body = async text => { await page.locator('#email-template-body .ace_content').click(); await page.keyboard.press('Control+A'); await page.keyboard.type(text); await page.keyboard.press('Escape'); };
  await page.getByRole('combobox', { name: 'Status' }).selectOption('DISABLED');
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}en-1');
  await body('verify email templates body en');
  await page.getByRole('button', { name: 'Add language' }).click();
  await page.getByRole('button', { name: 'el', exact: true }).click();
  await page.getByRole('tab', { name: 'el' }).click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('${prefix}el-1');
  await body('verify email templates body el');
  await page.getByRole('tab', { name: 'en' }).click();
  await page.getByText('verify email templates body en').waitFor();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForURL('**/admin/email/templates');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/created.png" > /dev/null
id=$(live_ids | tail -n 1)
api.sh --as "$admin" GET "/api/admin/email/templates/$id" | tee "$EVIDENCE/created.json" | jq -e --arg p "$prefix" '.event == "NEWSLETTER_UNSUBSCRIBE" and .status == "DISABLED" and .translations.en.subject == ($p + "en-1") and .translations.en.body == "verify email templates body en" and .translations.el.subject == ($p + "el-1") and .translations.el.body == "verify email templates body el"' > /dev/null
