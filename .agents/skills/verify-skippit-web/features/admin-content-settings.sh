# Open the platform settings in the admin area, change pricing, season and cancellation values, and save them.
# touches: src/pages/admin/settings.tsx src/components/cms/skippit-settings.tsx src/components/general/notification.tsx src/components/general/fields/date-picker-field.tsx src/components/general/inputs/date-picker-input.tsx
# covers: /admin/settings
# shares: platform-settings: the one row of platform settings (VAT, commission, high season, refund days)
# expects: the form shows the stored settings, a FIXED commission in euros instead of cents (settings.tsx: SkippitSettingsPage) -> Open settings
# expects: the high season dates show as dates and the checkbox, type and refund day fields show their stored values (settings.tsx: SkippitSettingsPage, date-picker-input.tsx: DatePickerInput, date.ts: parseDateOnly) -> Open settings
# expects: the notification's Close button (the modal close button) removes the notification (notification.tsx: Toast) -> Close notification
# expects: Save sends a FIXED commission in cents with every other field, reloads the stored values and notifies "Settings saved." (settings.tsx: onSubmit) -> Save fixed commission
# expects: the picked high season dates are stored as the same calendar days (settings.tsx: onSubmit, date-picker-field.tsx: DatePickerField, date-picker-input.tsx: DatePickerInput, date.ts: formatDateOnly) -> Store high season dates
# expects: a partial refund above 100% is not sent and the field says why (skippit-settings.tsx: SkippitSettings) -> Refuse a wrong percent
# expects: Save sends a PERCENTAGE commission unchanged (settings.tsx: onSubmit) -> Save percentage commission

admin=verify-admin-content-settings-admin@example.com
baseline='{"vat":24,"commission":10,"commissionType":"PERCENTAGE","skipPayment":false,"highSeasonDateFrom":"2027-06-01","highSeasonDateTo":"2027-09-30","lowSeasonFullRefundDays":60,"lowSeasonPartialRefundDays":30,"highSeasonFullRefundDays":90,"highSeasonPartialRefundDays":60,"partialRefundPercent":50,"payoutDelayDays":1}'
stored='{"vat":19,"commission":1250,"commissionType":"FIXED","skipPayment":true,"highSeasonDateFrom":"2027-06-02","highSeasonDateTo":"2027-09-29","lowSeasonFullRefundDays":61,"lowSeasonPartialRefundDays":31,"highSeasonFullRefundDays":91,"highSeasonPartialRefundDays":59,"partialRefundPercent":40,"payoutDelayDays":3}'

cleanup() { api.sh --as "$admin" PUT /api/admin/settings "$baseline" > /dev/null || true; }

step "Open settings" "Open /admin/settings; the form shows the stored VAT, FIXED type, the commission in euros (12.5 for 1250 cents), Skip Payment checked, both high season dates, the four refund day values, the partial refund percent and the days to payout."
account.sh create "$admin" admin Verify Admin > /dev/null
api.sh --as "$admin" PUT /api/admin/settings "$stored" > /dev/null
signin.sh "$admin" /admin/settings
pw.sh run-code "async page => {
  const field = name => page.getByRole('spinbutton', { name, exact: true });
  await page.waitForFunction(() => document.querySelector('input[name=vat]')?.value === '19');
  const expected = { 'VAT': '19', 'Commission': '12.5', 'Low season full refund days': '61', 'Low season partial refund days': '31', 'High season full refund days': '91', 'High season partial refund days': '59', 'Partial refund (%)': '40', 'Days from check-out to payout': '3' };
  for (const [name, value] of Object.entries(expected)) {
    const actual = await field(name).inputValue();
    if (actual !== value) throw new Error(name + ' shows ' + actual + ', expected ' + value);
  }
  const type = await page.getByRole('combobox', { name: 'Commission Type' }).inputValue();
  if (type !== 'FIXED') throw new Error('type ' + type);
  if (!(await page.getByRole('checkbox', { name: 'Skip Payment' }).isChecked())) throw new Error('Skip Payment unchecked');
  await page.getByRole('button', { name: 'High season start' }).getByText('2 Jun 2027', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'High season end' }).getByText('29 Sep 2027', { exact: true }).waitFor();
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/settings-open.png" > /dev/null

step "Close notification" "Choose Save without changing anything; the success notification shows, and its Close button removes it before it times out."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Save' }).click();
  const toast = page.getByRole('status').filter({ hasText: 'Settings saved.' });
  await toast.waitFor();
  await toast.getByRole('button', { name: 'Close' }).click();
  await toast.waitFor({ state: 'detached', timeout: 2000 });
}" > /dev/null

step "Save fixed commission" "Change every field (VAT 21, FIXED commission 17.5, Skip Payment off, high season 10 Jun to 20 Sep 2027, refund days 70, 35, 100, 65, partial refund 25%, payout 0 days after check-out) and choose Save; the success notification shows and the backend stores the commission in cents; after a reload the form shows the new values."
pw.sh run-code "async page => {
  const field = name => page.getByRole('spinbutton', { name, exact: true });
  await field('VAT').fill('21');
  await field('Commission').fill('17.5');
  await page.getByRole('checkbox', { name: 'Skip Payment' }).uncheck();
  await page.getByRole('button', { name: 'High season start' }).click();
  await page.getByRole('button', { name: /June 10th, 2027/ }).click();
  await page.getByRole('button', { name: 'High season start' }).getByText('10 Jun 2027', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'High season end' }).click();
  await page.getByRole('button', { name: /September 20th, 2027/ }).click();
  await page.getByRole('button', { name: 'High season end' }).getByText('20 Sep 2027', { exact: true }).waitFor();
  await field('Low season full refund days').fill('70');
  await field('Low season partial refund days').fill('35');
  await field('High season full refund days').fill('100');
  await field('High season partial refund days').fill('65');
  await field('Partial refund (%)').fill('25');
  await field('Days from check-out to payout').fill('0');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('status').filter({ hasText: 'Settings saved.' }).waitFor();
  await page.reload();
  await page.waitForFunction(() => document.querySelector('input[name=vat]')?.value === '21');
  const expected = { 'VAT': '21', 'Commission': '17.5', 'Low season full refund days': '70', 'Low season partial refund days': '35', 'High season full refund days': '100', 'High season partial refund days': '65', 'Partial refund (%)': '25', 'Days from check-out to payout': '0' };
  for (const [name, value] of Object.entries(expected)) {
    const actual = await field(name).inputValue();
    if (actual !== value) throw new Error(name + ' shows ' + actual + ' after reload, expected ' + value);
  }
  if (await page.getByRole('checkbox', { name: 'Skip Payment' }).isChecked()) throw new Error('Skip Payment still checked');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/settings-saved.png" > /dev/null
api.sh --as "$admin" GET /api/admin/settings | tee "$EVIDENCE/settings-fixed.json" | jq -e '.vat == 21 and .commissionType == "FIXED" and .commission == 1750 and .skipPayment == false and .lowSeasonFullRefundDays == 70 and .lowSeasonPartialRefundDays == 35 and .highSeasonFullRefundDays == 100 and .highSeasonPartialRefundDays == 65 and .partialRefundPercent == 25 and .payoutDelayDays == 0' > /dev/null

step "Refuse a wrong percent" "Enter a partial refund of 150% and choose Save; the field shows the browser's message, nothing is saved, and the old value is put back."
pw.sh run-code "async page => {
  const field = page.getByRole('spinbutton', { name: 'Partial refund (%)', exact: true });
  await field.fill('150');
  await page.getByRole('button', { name: 'Save' }).click();
  if (!(await field.evaluate(el => el === document.activeElement && el.validity.rangeOverflow))) throw new Error('the form accepted 150');
  await field.fill('25');
}" > /dev/null
api.sh --as "$admin" GET /api/admin/settings | jq -e '.partialRefundPercent == 25' > /dev/null

step "Save percentage commission" "Choose the PERCENTAGE type, enter commission 12 and Save; the backend stores 12 unchanged and the type PERCENTAGE."
pw.sh run-code "async page => {
  await page.getByRole('combobox', { name: 'Commission Type' }).selectOption('PERCENTAGE');
  await page.getByRole('spinbutton', { name: 'Commission', exact: true }).fill('12');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('status').filter({ hasText: 'Settings saved.' }).waitFor();
}" > /dev/null
api.sh --as "$admin" GET /api/admin/settings | tee "$EVIDENCE/settings-percentage.json" | jq -e '.commissionType == "PERCENTAGE" and .commission == 12 and .vat == 21' > /dev/null

step "Store high season dates" "The backend stored the high season dates picked in Save fixed commission as 2027-06-10 and 2027-09-20, and after a reload the form shows 10 Jun 2027 and 20 Sep 2027."
jq -e '.highSeasonDateFrom == "2027-06-10" and .highSeasonDateTo == "2027-09-20"' "$EVIDENCE/settings-fixed.json" > /dev/null
pw.sh run-code "async page => {
  await page.reload();
  await page.waitForFunction(() => document.querySelector('input[name=vat]')?.value === '21');
  await page.getByRole('button', { name: 'High season start' }).getByText('10 Jun 2027', { exact: true }).waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'High season end' }).getByText('20 Sep 2027', { exact: true }).waitFor({ timeout: 5000 });
}" > /dev/null
