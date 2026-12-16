# Delete a company from the settings list.
# touches: src/components/settings/settings-list.tsx src/pages/settings/companies/index.tsx
# covers: /settings/companies
# expects: the delete button removes the company and keeps the other companies in the list (companies/index.tsx: onDelete; settings-list.tsx: SettingsList) -> Delete company

n=verify-settings-companies-delete
stamp=$EPOCHSECONDS
owner=verify-settings-companies-d-$stamp@example.com
name_a=$n-first-$stamp
name_b=$n-second-$stamp

cleanup() {
  for id in $(api.sh --as "$owner" GET /api/companies 2> /dev/null | jq -r '.[].id'); do
    api.sh --as "$owner" DELETE "/api/companies/$id" > /dev/null || true
  done
}

company_body() {
  jq -nc --arg r "$1" --arg e "$2" '{registeredName: $r, brandName: "verify-brand", country: {id: 1}, city: "Lavrio", zip: "19500", address: "1 Harbour Road", phone: {dialCode: "30", rawValue: "6941234567", value: "306941234567"}, email: $e, vatCode: "EL", vatNumber: "123456789", directorName: "Ann Director"}'
}

step "Delete company" "With two companies listed, choose the delete button of the first; the backend marks it deleted, and the list drops it and keeps the second."
account.sh create "$owner" business Verify Owner > /dev/null
first=$(api.sh --as "$owner" POST /api/companies "$(company_body "$name_a" "first-$stamp@example.com")" | jq -er .id)
api.sh --as "$owner" POST /api/companies "$(company_body "$name_b" "second-$stamp@example.com")" > /dev/null
signin.sh "$owner" /settings/companies
pw.sh run-code "async page => {
  const removed = page.getByRole('link', { name: '$name_a', exact: true });
  const kept = page.getByRole('link', { name: '$name_b', exact: true });
  await removed.waitFor();
  await kept.waitFor();
  const deleted = page.waitForResponse(r => r.request().method() === 'DELETE' && r.url() === '$PAGE_API/api/companies/$first');
  await page.getByRole('button', { name: 'Delete $name_a', exact: true }).click();
  const status = (await deleted).status();
  if (status !== 200) throw new Error('company deletion returned ' + status);
  await kept.waitFor();
  await removed.waitFor({ state: 'detached' });
  await kept.waitFor();
  await page.screenshot({ path: '$EVIDENCE/after-delete.png' });
}" > /dev/null
api.sh --as "$owner" GET "/api/companies/$first" | jq -e '.status == "DELETED"' > /dev/null
