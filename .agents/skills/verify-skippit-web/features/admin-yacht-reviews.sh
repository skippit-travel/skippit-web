# Review owners' yachts as an admin: read a submitted listing with its proof, reject it with a reason, approve it once resubmitted, and approve an owner's rename; the owner then shows and hides the published yacht.
# touches: src/pages/admin/yacht-reviews/index.tsx src/pages/admin/yacht-reviews/[id].tsx src/components/cms/yachts/admin-yacht-review.tsx src/components/cms/yachts/reason-modal.tsx src/components/layout/cms/aside-cms.tsx
# touches: src/components/business/yachts/yacht-identity-form.tsx src/components/business/yachts/yacht-overview.tsx src/components/business/yachts/owner-review-panel.tsx src/pages/business/listings/yachts/[id].tsx
# covers: /admin/yacht-reviews, /admin/yacht-reviews/[id]
# expects: the admin menu links Yacht reviews, whose queue lists a submitted listing with its kind, owner and status and can show decided reviews too (aside-cms.tsx: AsideCms; index.tsx: AdminYachtReviewsPage) -> Open the queue, Approve
# expects: a review shows the owner, the note, the proof and the Listing section (the yachts admin listingDetails button of admin-yacht-review.tsx), and the admin downloads the proof (admin-yacht-review.tsx: AdminYachtReview; download-file.ts: downloadFile) -> Read the review
# expects: Reject (the yachts admin reject button of admin-yacht-review.tsx) asks for a Reason (the yachts admin reason button of reason-modal.tsx), stays off until one is written, and the owner reads it in the editor (admin-yacht-review.tsx: AdminYachtReview; reason-modal.tsx: ReasonModal, save; [id].tsx: decide) -> Reject
# expects: Approve publishes the resubmitted listing and the review shows who approved it (admin-yacht-review.tsx: AdminYachtReview; [id].tsx: decide) -> Approve
# expects: the owner hides the published yacht and shows it again with the visibility switch (yacht-overview.tsx: YachtOverview; [id].tsx: BusinessYachtPage) -> Hide and show
# expects: a published yacht is renamed through a proposal with a proof that staff approve, and keeps its name until then (yacht-identity-form.tsx: YachtIdentityForm; [id].tsx: propose; admin-yacht-review.tsx: AdminYachtReview) -> Rename

stamp=$EPOCHSECONDS
admin=verify-admin-yacht-reviews-admin@example.com
owner=verify-admin-yacht-reviews-$stamp@example.com
name="Verify Review $stamp"
fixtures=$VERIFY_SKILL/.cache/fixtures
mkdir -p "$fixtures"
printf '%%PDF-1.4\ntitle deed of a verify yacht\n%%%%EOF\n' > "$fixtures/yacht-deed.pdf"
photo=$(png.sh admin-yacht-review 3f7f5f)
upload() { curl -fsS -H "Authorization: Bearer $(account.sh token "$owner")" -F "file=@$2" "$API$1" > /dev/null; }
listing() { api.sh --as "$owner" GET "/api/business/listings/yachts/$yid"; }
review_state() { api.sh --as "$owner" GET "/api/business/yacht-reviews/$1" | jq -e --arg s "$2" '.state == $s' > /dev/null; }

cleanup() {
  [[ -n ${yid:-} ]] && db.sh "update skp_product set status = 'DELETED' where id = $yid; update skp_yacht set is_current = false where id = $yid" > /dev/null || true
}

account.sh create "$admin" admin Verify Admin > /dev/null
account.sh create "$owner" business Verify Owner > /dev/null
options=$(api.sh --as "$owner" GET /api/business/listings/yachts/options)
category=$(jq '.categories[] | select(.name == "Sailing yacht") | .id' <<< "$options")
yid=$(api.sh --as "$owner" POST /api/business/listings/yachts | jq -er .id)
api.sh --as "$owner" PUT "/api/business/listings/yachts/$yid" "$(jq -nc --arg n "$name" --argjson c "$category" '{name: $n, category: $c, builder: "Verify Yards", model: "Verify 40", cabins: 3, maxPersons: 6, charterType: "BAREBOAT", descriptionEn: "A boat staff review.", equipment: []}')" > /dev/null
upload "/api/business/listings/yachts/$yid/photos" "$photo"
api.sh --as "$owner" PUT "/api/business/listings/yachts/$yid/schedules" "[{\"departure\":\"$(place.sh ref 'Olympic Marina')\",\"checkInDays\":[\"SATURDAY\"],\"checkOutDays\":[\"SATURDAY\"],\"checkInTime\":\"17:00\",\"checkOutTime\":\"09:00\",\"minNights\":7}]" > /dev/null
api.sh --as "$owner" PUT "/api/business/listings/yachts/$yid/rates" '{"from":"2027-06-05","to":"2027-06-26","amount":25000}' > /dev/null
review=$(listing | jq -er .review.id)
upload "/api/business/yacht-reviews/$review/proofs" "$fixtures/yacht-deed.pdf"
api.sh --as "$owner" POST "/api/business/yacht-reviews/$review/submit" '{"note":"Deed attached"}' > /dev/null

step "Open the queue" "Open Yacht reviews from the admin menu; the queue lists the listing as a Listing review of Verify Owner, waiting for staff."
signin.sh "$admin" /admin
pw.sh run-code "async page => {
  await page.getByRole('navigation', { name: 'Admin' }).getByRole('link', { name: 'Yacht reviews' }).click();
  await page.waitForURL(/\/admin\/yacht-reviews$/);
  await page.getByRole('searchbox').fill('$name');
  const row = page.getByRole('row').filter({ has: page.getByRole('link', { name: '$name' }) });
  await row.getByRole('cell', { name: 'Listing review', exact: true }).waitFor();
  await row.getByRole('cell', { name: 'Waiting for staff', exact: true }).waitFor();
}" > /dev/null

step "Read the review" "Open the listing's review; it shows the owner's email, the note, the proof and the listing's facts with Approve and Reject, and the downloaded proof is the uploaded file."
pw.sh run-code "async page => {
  await page.getByRole('link', { name: '$name' }).click();
  await page.waitForURL(/\/admin\/yacht-reviews\/$review$/);
  await page.getByText('Verify Owner · $owner').waitFor();
  await page.getByText('Deed attached', { exact: true }).waitFor();
  await page.getByText('yacht-deed.pdf', { exact: true }).waitFor();
  await page.getByText('Verify Yards Verify 40', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Approve' }).waitFor();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download yacht-deed.pdf' }).click();
  await (await download).saveAs('$EVIDENCE/deed.pdf');
  await page.screenshot({ path: '$EVIDENCE/review.png', fullPage: true });
}" > /dev/null
cmp "$EVIDENCE/deed.pdf" "$fixtures/yacht-deed.pdf"

step "Reject" "Choose Reject; its Reject stays off until a reason is written. Reject with a reason; the review shows Rejected with the reason, and the owner's editor shows it too."
pw.sh run-code "async page => {
  await page.getByRole('button', { name: 'Reject' }).click();
  const dialog = page.getByRole('dialog', { name: 'Reject this review?' });
  if (await dialog.getByRole('button', { name: 'Reject' }).isEnabled()) throw new Error('Reject is on without a reason');
  await dialog.getByRole('textbox', { name: 'Reason' }).fill('The deed names another owner');
  await dialog.getByRole('button', { name: 'Reject' }).click();
  await dialog.waitFor({ state: 'detached' });
  await page.getByText('The deed names another owner', { exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Approve' }).count()) throw new Error('a rejected review offers Approve');
}" > /dev/null
review_state "$review" REJECTED
listing | jq -e '.status == "REJECTED"' > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner signin.sh "$owner" "/business/listings/yachts/$yid"
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByText('Staff rejected it: The deed names another owner').waitFor();
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await page.getByText('Waiting for staff', { exact: true }).waitFor();
}" > /dev/null

step "Approve" "Reload the review and choose Approve; it shows Approved by Verify Admin, the listing is on sale, and the queue lists it among decided reviews."
pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByText(/^Approved by Verify Admin on /).waitFor();
  await page.goto('$WEB/admin/yacht-reviews');
  await page.getByRole('switch').click();
  await page.getByRole('searchbox').fill('$name');
  await page.getByRole('row').filter({ has: page.getByRole('link', { name: '$name' }) }).getByRole('cell', { name: 'Approved', exact: true }).waitFor();
}" > /dev/null
review_state "$review" APPROVED
listing | jq -e '.status == "ACTIVE" and .review.state == "APPROVED"' > /dev/null

step "Hide and show" "In the owner's editor turn Shown in search off; the yacht is hidden. Turn it on; it is on sale again."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.reload();
  const visible = page.getByRole('switch', { name: 'Shown in search' });
  await visible.click();
  await page.getByText('Hidden', { exact: true }).waitFor();
}" > /dev/null
listing | jq -e '.status == "HIDDEN"' > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.getByRole('switch', { name: 'Shown in search' }).click();
  await page.getByText('On sale', { exact: true }).waitFor();
}" > /dev/null
listing | jq -e '.status == "ACTIVE"' > /dev/null

step "Rename" "The owner proposes the name Verify Breeze with a proof and submits it; the yacht keeps its name and stays on sale. The admin approves the Name change and the yacht is called Verify Breeze."
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  const form = page.getByRole('form', { name: 'Rename' });
  await form.getByRole('textbox', { name: 'Name' }).fill('Verify Breeze $stamp');
  await form.getByRole('button', { name: 'Propose' }).click();
  await page.getByText('Name change', { exact: true }).waitFor();
  await page.locator('input[name=proof]').setInputFiles('$fixtures/yacht-deed.pdf');
  await page.getByText('yacht-deed.pdf', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await page.getByText('Waiting for staff', { exact: true }).waitFor();
  await page.getByRole('heading', { name: '$name', level: 1 }).waitFor();
}" > /dev/null
listing | jq -e --arg n "$name" '.name == $n and .status == "ACTIVE"' > /dev/null
rename=$(listing | jq -er .identityReview.id)
pw.sh run-code "async page => {
  await page.goto('$WEB/admin/yacht-reviews/$rename');
  await page.getByText('$name → Verify Breeze $stamp Verify 40').waitFor();
  await page.getByRole('button', { name: 'Approve' }).click();
  await page.getByText(/^Approved by Verify Admin on /).waitFor();
}" > /dev/null
listing | tee "$EVIDENCE/renamed.json" | jq -e --arg n "Verify Breeze $stamp" '.name == $n and .status == "ACTIVE"' > /dev/null
VERIFY_SESSION=$VERIFY_FEATURE-owner pw.sh run-code "async page => {
  await page.reload();
  await page.getByRole('heading', { name: 'Verify Breeze $stamp', level: 1 }).waitFor();
}" > /dev/null
