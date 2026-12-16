# The search filters take a price range as two plain Min and Max number inputs, with no slider.
# touches: src/components/public/search/search-layout.tsx
# covers: /search

step "Open filters" "Open /search and choose Price; the Price per day filter has the Min (€) and Max (€) number inputs and no slider."
pw.sh open "$WEB/search" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Price', exact: true }).click();
  await page.getByRole('spinbutton', { name: 'Min (€)' }).waitFor();
  await page.getByRole('spinbutton', { name: 'Max (€)' }).waitFor();
  if (await page.getByRole('slider').count()) throw new Error('a price slider is rendered');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/price-filter.png" > /dev/null
