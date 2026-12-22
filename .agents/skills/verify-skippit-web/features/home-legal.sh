# Read the privacy policy, the terms and conditions and the cookie policy through the footer links.
# touches: src/components/layout/footer/footer.tsx src/pages/legal/cookies.tsx src/pages/legal/privacy.tsx src/pages/legal/terms.tsx
# covers: /legal/cookies, /legal/privacy, /legal/terms
# expects: the footer's Privacy policy link opens the privacy policy page (footer.tsx: Footer) -> Open privacy policy
# expects: the privacy policy page shows its title and its eight numbered sections with the support address (privacy.tsx: PrivacyPolicyPage) -> Open privacy policy
# expects: the footer's Terms & conditions link opens the terms page (footer.tsx: Footer) -> Open terms
# expects: the terms page shows its title and its ten numbered sections (terms.tsx: TermsAndConditionsPage) -> Open terms
# expects: the terms describe the full payment held until acceptance, the refund dates of each booking and automatic refunds, with no deposit or [X] placeholder (terms.tsx: TermsEnglish) -> Open terms
# expects: the closing paragraph names Skippit and does not deny the refund section 5 promises when Skippit cancels (terms.tsx: TermsEnglish) -> Open terms
# expects: the footer's Cookie policy link opens the cookie policy page (footer.tsx: Footer) -> Open cookie policy
# expects: the cookie policy page shows its title and its two paragraphs (cookies.tsx: CookiesPage) -> Open cookie policy

step "Open privacy policy" "From the home page, choose Privacy policy in the footer; /legal/privacy shows the Privacy Policy and its eight sections."
pw.sh open "$WEB/" > /dev/null
pw.sh run-code "async page => {
  await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy policy' }).click();
  await page.waitForURL('**/legal/privacy');
  await page.getByRole('heading', { name: 'Privacy Policy', level: 1 }).waitFor();
  const titles = ['1. Data Collection and Usage', '2. Data Retention', '3. Data Security', '4. Sharing Personal Data', '5. Cookies and Analytics', '6. Your Rights', '7. Contact Information', '8. Changes to this Privacy Policy'];
  for (const title of titles) await page.getByText(title, { exact: true }).waitFor();
  await page.getByText('please contact us at support@skippitravel.com.').waitFor();
  const title = await page.title();
  if (title !== 'Privacy Policy | Skippit') throw new Error('document title is ' + title);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/privacy.png" > /dev/null

step "Open terms" "From the privacy policy, choose Terms & conditions in the footer; /legal/terms shows the Terms & Conditions and its ten sections, with the payment, cancellation and refund rules the site applies."
pw.sh run-code "async page => {
  await page.getByRole('contentinfo').getByRole('link', { name: 'Terms & conditions' }).click();
  await page.waitForURL('**/legal/terms');
  await page.getByRole('heading', { name: 'Terms & Conditions', level: 1 }).waitFor();
  const titles = ['1. Reservation and Payment:', '2. Rental Requirements:', '3. Safety:', '4. Damage and Liability:', '5. Cancellation Policy:', '6. Refund Policy:', '7. Alcohol and Substance Abuse:', '8. Governing Law:', '9. Changes to Terms and Conditions:', '10. Severability:'];
  for (const title of titles) await page.getByText(title, { exact: true }).waitFor();
  await page.getByText('These terms and conditions are governed by the laws of Greece.', { exact: true }).waitFor();
  const rules = async heading => (await page.getByRole('heading', { name: heading, exact: true }).locator('xpath=following-sibling::ul[1]').innerText());
  const expected = {
    '1. Reservation and Payment:': ['There is no booking deposit', 'you make one payment for the whole trip', 'we release the whole hold'],
    '5. Cancellation Policy:': ['until the day before it starts', 'Up to and including the first date, you get a full refund.', 'After the second date, you get no refund.'],
    '6. Refund Policy:': ['We start them automatically', 'the card you paid with'],
  };
  for (const [heading, phrases] of Object.entries(expected)) {
    const text = await rules(heading);
    for (const phrase of phrases) if (!text.includes(phrase)) throw new Error(heading + ' does not say: ' + phrase);
    if (/\[X\]|discretion|deposit is required/.test(text)) throw new Error(heading + ' still has the old text');
  }
  const closing = await page.getByText('By renting a skipper and boat from Skippit, you acknowledge').innerText();
  if (closing.includes('without a refund')) throw new Error('the closing paragraph contradicts the full refund when Skippit cancels');
  const title = await page.title();
  if (title !== 'Terms & Conditions | Skippit') throw new Error('document title is ' + title);
}" > /dev/null
pw.sh screenshot --full-page --filename="$EVIDENCE/terms.png" > /dev/null

step "Open cookie policy" "From the terms, choose Cookie policy in the footer; /legal/cookies shows the Cookie Policy and its two paragraphs."
pw.sh run-code "async page => {
  await page.getByRole('contentinfo').getByRole('link', { name: 'Cookie policy' }).click();
  await page.waitForURL('**/legal/cookies');
  await page.getByRole('heading', { name: 'Cookie Policy', level: 1 }).waitFor();
  const paragraphs = await page.getByRole('main').getByRole('paragraph').evaluateAll(items => items.map(item => item.textContent));
  if (paragraphs.length !== 2) throw new Error('the page has ' + paragraphs.length + ' paragraphs');
  if (!paragraphs[0].startsWith('Lorem Ipsum is simply dummy text')) throw new Error('first paragraph: ' + paragraphs[0].slice(0, 60));
  if (!paragraphs[1].startsWith('Contrary to popular belief')) throw new Error('second paragraph: ' + paragraphs[1].slice(0, 60));
  const title = await page.title();
  if (title !== 'Cookie Policy | Skippit') throw new Error('document title is ' + title);
}" > /dev/null
pw.sh screenshot --filename="$EVIDENCE/cookies.png" > /dev/null
