# Open an email template's test page as an admin, fill the test email and parameters, save them, and send a test email.
# touches: src/components/cms/email/email-template-test.tsx src/pages/admin/email/templates/test/[id].tsx
# covers: /admin/email/templates/test/[id]
# expects: the page opens with the event as its title, the template's subject and an empty test form (test/[id].tsx: EmailTemplateTestWrapper) -> Open test page
# expects: a template with no params shows "No parameters yet" (email-template-test.tsx: EmailTemplateTest) -> Open test page
# expects: the locale list holds the template's locales, and choosing one shows its subject (test/[id].tsx: EmailTemplateTestWrapper, email-template-test.tsx: EmailTemplateTest) -> Switch locale
# expects: a blank test email is refused when saving (email-template-test.tsx: validate, email-template-test.tsx: submitAs) -> Refuse blank email on save
# expects: a blank test email is refused when sending (email-template-test.tsx: validate, email-template-test.tsx: submitAs) -> Refuse blank email on send
# expects: Add parameter adds a row with a Key and a Value field (email-template-test.tsx: EmailTemplateTest, admin email test params add button) -> Refuse blank param
# expects: a blank param key is refused (email-template-test.tsx: validateKey) -> Refuse blank param
# expects: a blank param value is refused (email-template-test.tsx: validateValue) -> Refuse blank param
# expects: the remove button removes its own row, and the empty message returns after the last one (email-template-test.tsx: EmailTemplateTest, admin email test params remove button) -> Remove param
# expects: Save Test stores the test email and the params of the form (test/[id].tsx: onSubmit; email-template-test.tsx: submitAs) -> Save test
# expects: a param value written as a list in brackets is stored as a JSON list (test/[id].tsx: transformValues) -> Save test
# expects: a param value with only one bracket stays text (test/[id].tsx: transformValues) -> Save test
# expects: a saved list shows again as JSON text in the form (test/[id].tsx: transformToFormFormat) -> Save test
# expects: Save Test sends no email (test/[id].tsx: onSubmit, email-template-test.tsx: submitAs) -> Save test
# expects: bracketed text that is not valid JSON is not saved (test/[id].tsx: transformValues) -> Refuse invalid list
# expects: Send Test emails the rendered template to the test email with the typed params (test/[id].tsx: onSubmit; email-template-test.tsx: submitAs) -> Send test
# expects: Send Test does not store the typed params (test/[id].tsx: onSubmit, email-template-test.tsx: submitAs) -> Send test
# expects: Send Test uses the chosen locale's translation (test/[id].tsx: onSubmit, email-template-test.tsx: EmailTemplateTest) -> Send in locale
# expects: Back links to the template's form (email-template-test.tsx: EmailTemplateTest) -> Go back
# expects: an unknown template id renders nothing (test/[id].tsx: EmailTemplateTestWrapper) -> Open unknown template
# shares: admin-email-template-password-change: the saved test and translations of the PASSWORD_CHANGE template

admin=verify-admin-content-email-test-admin@example.com
to=verify-admin-content-email-test-$EPOCHSECONDS@example.com
first=Verify-Ann-$EPOCHSECONDS
second=Verify-Bob-$EPOCHSECONDS
elsubject="verify-admin-content-email-test el subject"
list='["a","b"]'

account.sh create "$admin" admin Verify Admin > /dev/null
template=$(api.sh --as "$admin" GET /api/admin/email/templates | jq -er '.[] | select(.event == "PASSWORD_CHANGE") | .id')
original=$(api.sh --as "$admin" GET /api/admin/email/templates/$template | jq -c --arg s "$elsubject" 'del(.test) | if .translations.el.subject == $s then del(.translations.el) else . end')
page_url="$WEB/admin/email/templates/test/$template"

cleanup() {
  api.sh --as "$admin" PUT /api/admin/email/templates/$template "${original:-}" > /dev/null || true
  api.sh --as "$admin" PUT /api/admin/email/templates/test/$template '{"locale":"en","email":"","params":[]}' > /dev/null || true
}
stored() { api.sh --as "$admin" GET /api/admin/email/templates/$template; }
stored_with() { stored | jq -e "$1" > /dev/null; }
newest_mail_has() { mail.sh text "$to" | grep -qF -- "$1"; }

cleanup
api.sh --as "$admin" PUT /api/admin/email/templates/$template "$(jq -c --arg s "$elsubject" '.translations.el = {status: "ACTIVE", subject: $s, body: "<p>verify-el</p>"}' <<< "$original")" > /dev/null

step "Open test page" "Open the PASSWORD_CHANGE template's test page; the event is the title, the subject shows, the email is empty and No parameters yet shows."
signin.sh "$admin" "/admin/email/templates/test/$template"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: 'Test PASSWORD_CHANGE', exact: true }).waitFor();
  await page.locator('p', { hasText: 'Subject:' }).getByText('Password changed', { exact: true }).waitFor();
  await page.getByText('No parameters yet').waitFor();
  if ((await page.getByRole('textbox', { name: 'Test email' }).inputValue()) !== '') throw new Error('the test email is not empty');
  if ((await page.getByRole('combobox', { name: 'Locale' }).inputValue()) !== 'en') throw new Error('the locale is not en');
}" > /dev/null

step "Switch locale" "Choose the el locale; the subject shows the el subject. Choose en again; the subject shows the en subject."
pw.sh run-code "async page => {
  const options = await page.getByRole('combobox', { name: 'Locale' }).locator('option:not([disabled])').allTextContents();
  if (options.join(',') !== 'en,el') throw new Error('locale options: ' + options.join(','));
  await page.getByRole('combobox', { name: 'Locale' }).selectOption('el');
  await page.locator('p', { hasText: 'Subject:' }).getByText('$elsubject', { exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'Locale' }).selectOption('en');
  await page.locator('p', { hasText: 'Subject:' }).getByText('Password changed', { exact: true }).waitFor();
}" > /dev/null

step "Refuse blank email on save" "Choose Save Test with a blank test email; Please enter a test email shows and nothing is stored."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save test' }).click();
  await page.getByText('Please enter a test email').waitFor();
}" > /dev/null
stored_with '.test == null or .test.email == ""'

step "Refuse blank email on send" "Reload and choose Send Test with a blank test email; Please enter a test email shows."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('textbox', { name: 'Test email' }).waitFor();
  await page.getByRole('button', { name: 'Send test' }).click();
  await page.getByText('Please enter a test email').waitFor();
}" > /dev/null

step "Refuse blank param" "Fill the test email, choose Add parameter and Save Test with the row blank; Please enter a key and Please enter a value show and nothing is stored."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('textbox', { name: 'Test email' }).fill('$to');
  await page.getByRole('button', { name: 'Add parameter' }).click();
  await page.getByRole('textbox', { name: 'Key' }).waitFor();
  await page.getByRole('textbox', { name: 'Value' }).waitFor();
  await page.getByRole('button', { name: 'Save test' }).click();
  await page.getByText('Please enter a key').waitFor();
  await page.getByText('Please enter a value').waitFor();
  if (await page.getByText('Please enter a test email').count()) throw new Error('the filled email is refused');
}" > /dev/null
stored_with '.test == null or .test.email == ""'

step "Remove param" "Add a second row, delete the first; the second row stays with its key. Delete it too; No parameters yet shows."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Add parameter' }).click();
  await page.getByRole('textbox', { name: 'Key' }).nth(1).fill('second-key');
  const deleteButtons = page.getByRole('button', { name: 'Remove parameter' });
  await deleteButtons.first().click();
  await page.getByRole('textbox', { name: 'Key' }).nth(1).waitFor({ state: 'detached' });
  if ((await page.getByRole('textbox', { name: 'Key' }).first().inputValue()) !== 'second-key') throw new Error('the wrong row was removed');
  await deleteButtons.first().click();
  await page.getByText('No parameters yet').waitFor();
}" > /dev/null

step "Save test" "Fill the email, the en locale and four params (plain, a list, one bracket, plain) and choose Save Test; after a reload the form shows them and the backend stores the list as a JSON list."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('textbox', { name: 'Test email' }).fill('$to');
  await page.getByRole('combobox', { name: 'Locale' }).selectOption('en');
  const rows = [['firstName', '$first'], ['items', '$list'], ['note', 'x [y'], ['plain', 'plain-value']];
  for (const [index, [key, value]] of rows.entries()) {
    await page.getByRole('button', { name: 'Add parameter' }).click();
    await page.getByRole('textbox', { name: 'Key' }).nth(index).fill(key);
    await page.getByRole('textbox', { name: 'Value' }).nth(index).fill(value);
  }
  await Promise.all([
    page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/email/templates/test/$template') && r.ok()),
    page.getByRole('button', { name: 'Save test' }).click(),
  ]);
  await page.reload();
  await page.getByRole('textbox', { name: 'Key' }).nth(3).waitFor();
  const read = async (role, name, index) => page.getByRole('textbox', { name }).nth(index).inputValue();
  const expected = [['Test email', 0, '$to'], ['Key', 0, 'firstName'], ['Value', 0, '$first'], ['Key', 1, 'items'], ['Value', 1, '$list'], ['Key', 2, 'note'], ['Value', 2, 'x [y'], ['Key', 3, 'plain'], ['Value', 3, 'plain-value']];
  for (const [name, index, value] of expected) {
    const actual = await read('textbox', name, index);
    if (actual !== value) throw new Error(name + ' ' + index + ' shows ' + actual + ' instead of ' + value);
  }
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/email-test-saved.png" > /dev/null
stored | tee "$EVIDENCE/template-test.json" | jq -e --arg e "$to" --arg f "$first" '.test.email == $e and (.test.params | length) == 4 and ((.test.params | map({(.key): .value}) | add) == {firstName: $f, items: ["a", "b"], note: "x [y", plain: "plain-value"})' > /dev/null
test "$(mail.sh count "$to")" = 0

step "Refuse invalid list" "Change the note value to [abc] and choose Save Test; no save request is sent and the stored note stays x [y."
pw.sh run-code "async page => {
  await page.getByRole('textbox', { name: 'Value' }).nth(2).fill('[abc]');
  let saved = false;
  page.on('request', r => { if (r.method() === 'PUT') saved = true; });
  await page.getByRole('button', { name: 'Save test' }).click();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (saved) throw new Error('a save request was sent for [abc]');
}" > /dev/null
stored_with '(.test.params | map({(.key): .value}) | add).note == "x [y"'

step "Send test" "Reload, change the firstName value and choose Send Test; the test email gets the template rendered with the new name and the stored params keep the old name."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('textbox', { name: 'Value' }).first().waitFor();
  await page.getByRole('textbox', { name: 'Value' }).first().fill('$second');
  await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/email/templates/test/$template') && r.ok()),
    page.getByRole('button', { name: 'Send test' }).click(),
  ]);
}" > /dev/null
wait_for 20 newest_mail_has "Dear $second"
mail.sh text "$to" | tee "$EVIDENCE/sent-en.txt" | grep -qF "Subject: Password changed"
test "$(mail.sh count "$to")" = 1
stored_with '(.test.params | map({(.key): .value}) | add).firstName == "'"$first"'"'

step "Send in locale" "Choose the el locale and Send Test; the second email has the el subject."
pw.sh run-code "async page => {
  await page.getByRole('combobox', { name: 'Locale' }).selectOption('el');
  await page.locator('p', { hasText: 'Subject:' }).getByText('$elsubject', { exact: true }).waitFor();
  await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/email/templates/test/$template') && r.ok()),
    page.getByRole('button', { name: 'Send test' }).click(),
  ]);
}" > /dev/null
wait_for 20 newest_mail_has "Subject: $elsubject"
test "$(mail.sh count "$to")" = 2

step "Go back" "Open the test page and choose Back; the template's form opens."
pw.sh run-code "async page => {
  await page.goto('$page_url');
  await page.getByRole('link', { name: 'Back' }).waitFor();
  await page.getByRole('link', { name: 'Back' }).click();
  await page.waitForURL('**/admin/email/templates/$template');
  await page.getByRole('heading', { name: 'Email template', exact: true }).waitFor();
}" > /dev/null

step "Open unknown template" "Open the test page of a template id that does not exist; the backend answers 404 and the page renders no form."
pw.sh run-code "async page => {
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url().includes('/api/admin/email/templates/999999999')),
    page.goto('$WEB/admin/email/templates/test/999999999'),
  ]);
  if (response.status() !== 404) throw new Error('the backend answered ' + response.status());
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (await page.getByRole('textbox', { name: 'Test email' }).count()) throw new Error('a form shows for an unknown template');
  if (await page.getByRole('button', { name: 'Save test' }).count()) throw new Error('a button shows for an unknown template');
}" > /dev/null
