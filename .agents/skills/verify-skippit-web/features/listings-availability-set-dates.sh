# Pick a range of days on a skipper listing's availability calendar, enter a daily price and discount, and save it.
# touches: src/components/general/availability/calendar/availability-calendar.tsx src/components/general/availability/calendar/cost-modal.tsx src/components/general/availability/calendar/month-header.tsx src/components/general/availability/calendar/month.tsx src/hooks/availability/use-availability-calendar.ts src/pages/business/listings/skippers/[id]/availability.tsx
# covers: /business/listings/skippers/[id]/availability
# expects: the page shows an Availability title and a hint above the calendar (availability.tsx: ListingAvailabilityPage) -> Open calendar
# expects: the calendar opens on the current month with the seven weekday names above the days (availability-calendar.tsx: AvailabilityCalendar; month-header.tsx: MonthHeader) -> Open calendar
# expects: days before today are disabled and muted, today and later days can be clicked (month.tsx: getWeeks, getCellClass) -> Open calendar
# expects: cells outside the month are empty, disabled and tinted (month.tsx: getWeeks, getCellClass) -> Open calendar
# expects: Next month shows the following month (availability-calendar.tsx: AvailabilityCalendar) -> Browse months
# expects: Previous month shows the earlier month (availability-calendar.tsx: AvailabilityCalendar) -> Browse months
# expects: Today returns to the current month (availability-calendar.tsx: AvailabilityCalendar) -> Browse months
# expects: days that already have a price show it with the discount and the final price, other days show none (availability.tsx: ListingAvailabilityPage) -> Browse months
# expects: the first click on a day picks it as the start day and highlights it (use-availability-calendar.ts: onDateClick, isSelected; month.tsx: getCellClass) -> Preview a range
# expects: hovering a later day highlights every day from the start day to it (use-availability-calendar.ts: isInRange, handleDateHover; month.tsx: getCellClass) -> Preview a range
# expects: hovering an earlier day highlights every day from it to the start day (use-availability-calendar.ts: isInRange) -> Preview a range
# expects: moving the pointer off the days removes the range highlight (use-availability-calendar.ts: handleDateHover) -> Preview a range
# expects: Escape drops the picked start day (use-availability-calendar.ts: onEscape) -> Cancel with Escape
# expects: pressing the mouse outside the calendar drops the picked start day (use-availability-calendar.ts: onClickOutside) -> Cancel by clicking outside
# expects: a second click on a later day opens the Daily price form with both days selected (use-availability-calendar.ts: onDateClick, isSelected; availability-calendar.tsx: onDateClick; cost-modal.tsx: CostModal) -> Open price form
# expects: Done stays disabled until the amount is above zero (cost-modal.tsx: CostModal) -> Open price form
# expects: Cancel closes the form without saving and clears the picked days (cost-modal.tsx: CostModal; use-availability-calendar.ts: handleCostClose; availability-calendar.tsx: handleCostClose) -> Cancel the price form
# expects: Cancel empties the typed amount and discount (cost-modal.tsx: reset) -> Cancel the price form
# expects: closing the form with its Close button closes it without saving, clears the picked days and empties the fields (cost-modal.tsx: CostModal, reset; use-availability-calendar.ts: handleCostClose) -> Close the price form
# expects: a second click on an earlier day swaps the two, so the earlier day starts the range (use-availability-calendar.ts: onDateClick) -> Save a reversed range
# expects: Done stores the price and discount for every day of the range, sending the price in cents and the browser time zone (availability.tsx: onSubmitAvailabilityDates) -> Save a reversed range
# expects: Done closes the form and clears the picked days (use-availability-calendar.ts: handleCostSubmit; availability-calendar.tsx: handleCostSubmit) -> Save a reversed range
# expects: the calendar shows the new prices at once and leaves other days as they were (availability.tsx: onSubmitAvailabilityDates) -> Save a reversed range
# expects: the form opens empty after a save (cost-modal.tsx: reset) -> Save one day
# expects: clicking the same day twice picks that single day (use-availability-calendar.ts: onDateClick) -> Save one day
# expects: an empty discount is saved as 0 (cost-modal.tsx: CostModal) -> Save one day

prefix=verify-listings-avail
owner=$prefix-owner@example.com
listings=/api/business/listings/skippers
today_day=$((10#$(date +%d)))
this_year=$(date +%Y)
this_number=$((10#$(date +%m)))
this_title=$(LC_ALL=C date +'%B %Y')
month=$(date -d "$(date +%Y-%m-01) +1 month" +%Y-%m)
month_title=$(LC_ALL=C date -d "$month-01" +'%B %Y')

js='const cell = d => page.getByRole("button", { name: new RegExp("^" + d + "( |$)") });
const dialog = page.getByRole("dialog");
const amountField = dialog.getByRole("spinbutton", { name: /Amount/ });
const discountField = dialog.getByRole("spinbutton", { name: /Discount/ });
const must = (ok, what) => { if (!ok) throw new Error(what); };
const raf = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
const hasCls = (d, cls) => page.evaluate(([d, cls]) => { const b = [...document.querySelectorAll("main button")].find(x => x.firstElementChild && x.firstElementChild.textContent === String(d)); return !!b && b.classList.contains(cls); }, [d, cls]);
const waitCls = (d, cls, on = true) => page.waitForFunction(([d, cls, on]) => { const b = [...document.querySelectorAll("main button")].find(x => x.firstElementChild && x.firstElementChild.textContent === String(d)); return !!b && b.classList.contains(cls) === on; }, [d, cls, on]);'

cleanup() { skipper.sh delete "$prefix" || true; }

step "Open calendar" "The owner opens the availability page of a listing; it shows the title, the hint, the current month and a Sunday to Saturday header, with past days and cells outside the month disabled."
skipper=$(skipper.sh create "$prefix" | jq -r .skipperId)
api.sh --as "$owner" DELETE "$listings/$skipper/availability" > /dev/null
api.sh --as "$owner" POST "$listings/$skipper/availability/dates?startDate=$month-20&endDate=$month-21&amount=12000&discount=25" > /dev/null
signin.sh "$owner" "/business/listings/skippers/$skipper/availability"
pw.sh run-code "async page => {
  $js
  await page.getByRole('heading', { name: 'Availability', level: 1 }).waitFor();
  await page.getByText('Click a start day and an end day to set a daily price, or set it for the whole month or season.', { exact: true }).waitFor();
  await page.getByRole('heading', { name: '$this_title', level: 2 }).waitFor();
  for (const name of ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']) await page.getByText(name, { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Previous month' }).waitFor();
  await page.getByRole('button', { name: 'Next month' }).waitFor();
  const cells = await page.evaluate(() => [...document.querySelectorAll('main .grid-cols-7 button')].map(b => ({ label: b.firstElementChild ? b.firstElementChild.textContent : '', disabled: b.disabled, cls: b.className.split(' ') })));
  const days = new Date($this_year, $this_number, 0).getDate();
  const labeled = cells.filter(c => c.label);
  must(labeled.length === days, 'the month shows ' + labeled.length + ' days, expected ' + days);
  for (const c of labeled) {
    const past = Number(c.label) < $today_day;
    must(c.disabled === past, 'day ' + c.label + ' disabled=' + c.disabled + ' but past=' + past);
    must(past ? c.cls.includes('text-muted/50') : c.cls.includes('text-ink'), 'day ' + c.label + ' has classes ' + c.cls.join(' '));
  }
  for (const c of cells.filter(c => !c.label)) must(c.disabled && c.cls.includes('bg-tint/40'), 'an empty cell is not disabled and tinted: ' + c.cls.join(' '));
}" > /dev/null

step "Browse months" "Choose Next month, Previous month and Today; the month heading follows, and next month shows the saved price, discount and final price on its priced days only."
pw.sh run-code "async page => {
  $js
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.getByRole('heading', { name: '$month_title', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('heading', { name: '$this_title', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.getByRole('heading', { name: '$month_title', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Today' }).click();
  await page.getByRole('heading', { name: '$this_title', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.getByRole('heading', { name: '$month_title', level: 2 }).waitFor();
  const priced = await cell(20).textContent();
  must(priced.includes('€120') && priced.includes('−25%') && priced.includes('Final price') && priced.includes('€90'), 'day 20 shows ' + priced);
  const other = await cell(22).textContent();
  must(other === '22', 'day 22 shows ' + other);
}" > /dev/null

step "Preview a range" "Click day 10 to start a range, hover day 13, hover day 8, then move off the days; the start day stays highlighted and the days between it and the hovered day are highlighted while the pointer is on a day."
pw.sh run-code "async page => {
  $js
  await cell(10).click();
  await waitCls(10, 'bg-primary');
  must(!(await hasCls(11, 'bg-tint-strong')), 'a day is highlighted before any hover');
  await cell(13).hover();
  for (const d of [11, 12, 13]) await waitCls(d, 'bg-tint-strong');
  await cell(8).hover();
  for (const d of [8, 9]) await waitCls(d, 'bg-tint-strong');
  await waitCls(11, 'bg-tint-strong', false);
  await page.getByRole('heading', { name: '$month_title', level: 2 }).hover();
  for (const d of [8, 9]) await waitCls(d, 'bg-tint-strong', false);
  await raf();
  must(await hasCls(10, 'bg-primary'), 'the start day lost its highlight');
}" > /dev/null

step "Cancel with Escape" "Press Escape while a start day is picked; the start day is no longer highlighted and hovering days highlights no range."
pw.sh run-code "async page => {
  $js
  await page.keyboard.press('Escape');
  await waitCls(10, 'bg-primary', false);
  await cell(13).hover();
  await raf();
  must(!(await hasCls(12, 'bg-tint-strong')), 'hovering highlights a range after Escape');
}" > /dev/null

step "Cancel by clicking outside" "Pick day 10, then press the mouse on the page title outside the calendar; the start day is no longer highlighted."
pw.sh run-code "async page => {
  $js
  await cell(10).click();
  await waitCls(10, 'bg-primary');
  await page.getByRole('heading', { name: 'Availability', level: 1 }).click();
  await waitCls(10, 'bg-primary', false);
}" > /dev/null

step "Open price form" "Click day 10 and then day 14; the Daily price form opens with days 10 to 14 highlighted, and Done is enabled only once the amount is above zero."
pw.sh run-code "async page => {
  $js
  await cell(10).click();
  await cell(14).click();
  await dialog.waitFor();
  await dialog.getByRole('heading', { name: 'Daily price' }).waitFor();
  await dialog.getByText('The price per day for the dates you selected.', { exact: true }).waitFor();
  for (const d of [10, 14]) await waitCls(d, 'bg-primary');
  for (const d of [11, 12, 13]) await waitCls(d, 'bg-tint-strong');
  const done = dialog.getByRole('button', { name: 'Done', exact: true });
  must(await done.isDisabled(), 'Done is enabled with no amount');
  await discountField.fill('5');
  must(await done.isDisabled(), 'Done is enabled with only a discount');
  await amountField.fill('0');
  must(await done.isDisabled(), 'Done is enabled with an amount of 0');
  await amountField.fill('-5');
  must(await done.isDisabled(), 'Done is enabled with a negative amount');
  await amountField.fill('40');
  must(await done.isEnabled(), 'Done is disabled with an amount of 40');
}" > /dev/null

step "Cancel the price form" "With an amount and discount typed, choose Cancel; the form closes, no day is highlighted, nothing is saved, and the form opens empty when the days are picked again."
pw.sh run-code "async page => {
  $js
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: '$month_title', level: 2 }).waitFor();
  for (const d of [10, 14]) await waitCls(d, 'bg-primary', false);
  await waitCls(12, 'bg-tint-strong', false);
  await cell(10).click();
  await cell(14).click();
  await dialog.waitFor();
  must((await amountField.inputValue()) === '', 'the amount was not emptied');
  must((await discountField.inputValue()) === '', 'the discount was not emptied');
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper/availability" | jq -e --arg m "$month" '[.dates[] | select(.date >= ($m + "-10") and .date <= ($m + "-14"))] | length == 0' > /dev/null

step "Close the price form" "Type an amount, then choose the form's Close button; the form closes, no day is highlighted, nothing is saved."
pw.sh run-code "async page => {
  $js
  await amountField.fill('77');
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: '$month_title', level: 2 }).waitFor();
  for (const d of [10, 14]) await waitCls(d, 'bg-primary', false);
  await waitCls(12, 'bg-tint-strong', false);
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper/availability" | jq -e --arg m "$month" '[.dates[] | select(.date >= ($m + "-10") and .date <= ($m + "-14"))] | length == 0' > /dev/null

step "Save a reversed range" "Click day 14 and then day 10, enter 245.5 with a 20 percent discount and choose Done; the request carries start 10, end 14, the price in cents and the time zone, the form closes, days 10 to 14 show the new price, and the backend stores it."
pw.sh run-code "async page => {
  $js
  await cell(14).click();
  await cell(10).click();
  await dialog.waitFor();
  for (const d of [10, 14]) await waitCls(d, 'bg-primary');
  must((await amountField.inputValue()) === '', 'the amount is not empty after Close');
  must((await discountField.inputValue()) === '', 'the discount is not empty after Close');
  await amountField.fill('245.5');
  await discountField.fill('20');
  const request = page.waitForRequest(r => r.method() === 'POST' && r.url().includes('/availability/dates'));
  await dialog.getByRole('button', { name: 'Done', exact: true }).click();
  const sent = await request;
  const url = sent.url();
  const headers = await sent.allHeaders();
  const zone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  for (const part of ['startDate=$month-10', 'endDate=$month-14', 'amount=24550', 'discount=20']) must(url.includes(part), 'request ' + url + ' lacks ' + part);
  must(headers['timezone'] === zone, 'Timezone header is ' + headers['timezone'] + ', expected ' + zone);
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: /245.5/ }).first().waitFor();
  for (const d of [10, 14]) {
    const text = await cell(d).textContent();
    must(text.includes('€245.5') && text.includes('−20%') && text.includes('€196.4'), 'day ' + d + ' shows ' + text);
  }
  must((await cell(15).textContent()) === '15', 'day 15 shows a price');
  must((await cell(20).textContent()).includes('€90'), 'day 20 lost its price');
  must(await page.evaluate(() => document.querySelectorAll('.grid-cols-7 button.bg-primary').length === 0), 'a day is still highlighted after Done');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/availability-saved.png" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper/availability" | tee "$EVIDENCE/availability-range.json" | jq -e --arg m "$month" '
  ([.dates[] | select(.date >= ($m + "-10") and .date <= ($m + "-14"))] | length == 5 and all(.amount == 24550 and .discount == 20 and .amountFinal == 19640))
  and ([.dates[] | select(.date == ($m + "-20"))] | .[0] | .amount == 12000 and .discount == 25)' > /dev/null

step "Save one day" "Click day 17 twice, enter 80 and leave the discount empty; the form opens empty, Done sends discount 0 for that single day, and the calendar shows 80 euros without a discount on it."
pw.sh run-code "async page => {
  $js
  await cell(17).click();
  await cell(17).click();
  await dialog.waitFor();
  await waitCls(17, 'bg-primary');
  must((await amountField.inputValue()) === '', 'the amount is not empty after Done');
  must((await discountField.inputValue()) === '', 'the discount is not empty after Done');
  await amountField.fill('80');
  const request = page.waitForRequest(r => r.method() === 'POST' && r.url().includes('/availability/dates'));
  await dialog.getByRole('button', { name: 'Done', exact: true }).click();
  const url = (await request).url();
  for (const part of ['startDate=$month-17', 'endDate=$month-17', 'amount=8000', 'discount=0']) must(url.includes(part), 'request ' + url + ' lacks ' + part);
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: /^17 .*80/ }).waitFor();
  const text = await cell(17).textContent();
  must(text.includes('€80') && !text.includes('−'), 'day 17 shows ' + text);
}" > /dev/null
api.sh --as "$owner" GET "$listings/$skipper/availability" | jq -e --arg m "$month" '[.dates[] | select(.date == ($m + "-17"))] | length == 1 and .[0].amount == 8000 and ((.[0].discount // 0) == 0) and .[0].amountFinal == 8000' > /dev/null
