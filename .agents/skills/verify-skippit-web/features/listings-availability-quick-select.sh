# Move around the availability calendar and set or clear dates with its Select month, Select season and Clear calendar buttons.
# touches: src/components/general/availability/calendar/availability-calendar.tsx src/hooks/availability/use-availability-calendar.ts src/pages/business/listings/skippers/[id]/availability.tsx
# expects: the AvailabilityCalendar next button moves the calendar to the following month (availability-calendar.tsx: AvailabilityCalendar) -> Next month
# expects: the AvailabilityCalendar previous button moves the calendar to the previous month (availability-calendar.tsx: AvailabilityCalendar) -> Previous month
# expects: the AvailabilityCalendar today button returns to the current month (availability-calendar.tsx: AvailabilityCalendar) -> Today
# expects: in the current month, Select month opens the Daily price dialog and sets the price from today to the last day of the month (availability-calendar.tsx: handleSelectMonth, use-availability-calendar.ts: handleSelectMonth) -> Select month
# expects: in another month, Select month sets the price for the whole month, from the 1st to the last day (availability-calendar.tsx: handleSelectMonth, use-availability-calendar.ts: handleSelectMonth) -> Select month ahead
# expects: Select season opens the Daily price dialog and sets the price from today until 12 months after the month on show (availability-calendar.tsx: handleSelectSeason, use-availability-calendar.ts: handleSelectSeason) -> Select season
# expects: Clear calendar asks for confirmation, and Cancel keeps every date (availability-calendar.tsx: handleClearCalendar, use-availability-calendar.ts: handleClearCalendar) -> Cancel clear
# expects: confirming Clear calendar deletes every date of the listing and empties the calendar (availability.tsx: onClearAvailabilityDates; availability-calendar.tsx: handleClearCalendar, use-availability-calendar.ts: handleClearCalendar) -> Clear calendar

prefix=verify-listings-quick-select
cleanup() { skipper.sh delete "$prefix" || true; }
cleanup

info=$(skipper.sh create "$prefix")
id=$(jq -r .skipperId <<< "$info")
owner=$(jq -r .ownerEmail <<< "$info")
dates=/api/business/listings/skippers/$id/availability
api.sh --as "$owner" DELETE "$dates" > /dev/null
api.sh --as "$owner" GET "$dates" | jq -e '.dates | length == 0' > /dev/null

today=$(date +%F)
month_start=$(date +%Y-%m-01)
month_end=$(date -d "$month_start +1 month -1 day" +%F)
this_label=$(date -d "$month_start" '+%B %Y')
next_label=$(date -d "$month_start +1 month" '+%B %Y')
previous_label=$(date -d "$month_start -1 month" '+%B %Y')
next_start=$(date -d "$month_start +1 month" +%F)
next_end=$(date -d "$month_start +2 month -1 day" +%F)
season_end=$(date -d "$today +13 months" +%F)
days_between() { echo $(( ($(date -d "$2 12:00" +%s) - $(date -d "$1 12:00" +%s) + 43200) / 86400 + 1 )); }
month_days=$(days_between "$today" "$month_end")
next_days=$(days_between "$next_start" "$next_end")
season_days=$(days_between "$today" "$season_end")
dates_json() { api.sh --as "$owner" GET "$dates"; }
price_dialog() {
  echo "async page => {
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('heading', { name: 'Daily price' }).waitFor();
    await dialog.getByRole('spinbutton', { name: 'Amount' }).fill('$1');
    await dialog.getByRole('spinbutton', { name: 'Discount' }).fill('$2');
    await dialog.getByRole('button', { name: 'Done' }).click();
    await dialog.waitFor({ state: 'detached' });
  }"
}
has_range() { dates_json | jq -e --arg from "$1" --arg to "$2" --argjson count "$3" '[.dates[].date] as $d | ($d | min) == $from and ($d | max) == $to and ($d | length) == $count'; }

step "Open availability" "The owner opens the listing's availability page; the calendar shows the current month and no prices."
signin.sh "$owner" "/business/listings/skippers/$id/availability"
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: '$this_label', level: 2 }).waitFor();
  if (await page.getByText('Final price').count()) throw new Error('an empty listing shows prices');
}" > /dev/null

step "Next month" "Choose Next month; the calendar shows the following month."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.getByRole('heading', { name: '$next_label', level: 2 }).waitFor();
}" > /dev/null

step "Previous month" "Choose Previous month twice; the calendar shows the month before the current one."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('heading', { name: '$this_label', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('heading', { name: '$previous_label', level: 2 }).waitFor();
}" > /dev/null

step "Today" "Choose Today; the calendar returns to the current month."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Today' }).click();
  await page.getByRole('heading', { name: '$this_label', level: 2 }).waitFor();
}" > /dev/null

step "Select month" "In the current month choose Select month, enter 120 with a 10% discount and choose Done; the backend stores every day from today to the end of the month at 120 euros, 108 after the discount."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Select month' }).click();
  await ($(price_dialog 120 10))(page);
}" > /dev/null
wait_for 15 has_range "$today" "$month_end" "$month_days" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/select-month.png" > /dev/null
dates_json | jq -e '[.dates[] | select(.amount != 12000 or .amountFinal != 10800)] | length == 0' > /dev/null

step "Select month ahead" "Go to the next month, choose Select month, enter 200 and choose Done; the backend stores every day of that month from the 1st to the last at 200 euros."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.getByRole('heading', { name: '$next_label', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Select month' }).click();
  await ($(price_dialog 200 0))(page);
}" > /dev/null
wait_for 15 has_range "$today" "$next_end" "$((month_days + next_days))" > /dev/null
dates_json | jq -e --arg a "$next_start" --arg b "$next_end" '[.dates[] | select(.date >= $a and .date <= $b)] as $month | ($month | length) > 0 and ($month | all(.amount == 20000 and .amountFinal == 20000))' > /dev/null

step "Select season" "With the next month on show choose Select season, enter 100 and choose Done; the backend stores every day from today until 12 months after that month, at 100 euros."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Select season' }).click();
  await ($(price_dialog 100 0))(page);
}" > /dev/null
wait_for 20 has_range "$today" "$season_end" "$season_days" > /dev/null
dates_json | jq -e '[.dates[] | select(.amount != 10000)] | length == 0' > /dev/null

step "Cancel clear" "Choose Clear calendar and then Cancel; the dates stay."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Clear calendar' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('This will delete all dates. Are you sure?').waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByRole('heading', { name: '$next_label', level: 2 }).waitFor();
}" > /dev/null
dates_json | jq -e --argjson count "$season_days" '.dates | length == $count' > /dev/null

step "Clear calendar" "Choose Clear calendar and Confirm; the backend deletes every date and the calendar shows no prices."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Clear calendar' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
}" > /dev/null
no_dates() { dates_json | jq -e '.dates | length == 0'; }
wait_for 15 no_dates > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('heading', { name: '$next_label', level: 2 }).waitFor();
  await page.getByRole('button', { name: 'Select month' }).waitFor();
  if (await page.getByText('Final price').count()) throw new Error('the calendar still shows prices');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/calendar-cleared.png" > /dev/null
