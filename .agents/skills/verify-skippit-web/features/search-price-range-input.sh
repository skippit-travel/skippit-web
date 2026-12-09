# Set a price range in the search filters with plain number inputs, since the slider-and-inputs PriceRange component is mounted on no page.
# touches: src/components/general/inputs/price-range.tsx src/components/general/fields/price-range-field.tsx
# covers: /search

step "Open filters" "Open /search; the Price per day filter has the Min and Max number inputs and no slider, so PriceRange is rendered nowhere."
pw.sh open "$WEB/search" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('spinbutton', { name: 'Min (€)' }).waitFor();
  await page.getByRole('spinbutton', { name: 'Max (€)' }).waitFor();
  if (await page.getByRole('slider').count()) throw new Error('a price slider is rendered');
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/price-filter.png" > /dev/null
