const rowOf = (page, cellText) => page.getByRole("row").filter({ has: page.getByRole("cell", { name: cellText, exact: true }) });
const rowById = (page, id) => page.locator("tbody tr").filter({ has: page.locator("td:first-child", { hasText: new RegExp("^" + id + "$") }) });
const texts = async (row) => (await row.locator("td").allInnerTexts()).map(text => text.trim());
const settle = (page) => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const search = (page, text) => page.getByRole("searchbox", { name: "Search" }).fill(text);
const openDialog = async (page, title) => {
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("heading", { name: title, exact: true }).waitFor();
  return dialog;
};
const addRecord = async (page) => {
  await page.getByRole("button", { name: "Add record", exact: true }).click();
  return openDialog(page, "Add record");
};
const editRecord = async (page, row) => {
  await row.getByRole("button", { name: "Edit", exact: true }).click();
  return openDialog(page, "Edit record");
};
const field = (dialog, name) => dialog.locator("[name=\"" + name + "\"]");
const fillField = (dialog, name, value) => field(dialog, name).fill(String(value));
const pick = (dialog, name, option) => field(dialog, name).selectOption({ label: option });
const options = (dialog, name) => field(dialog, name).locator("option:not([disabled])").allInnerTexts();
const saveRecord = async (dialog) => {
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await dialog.waitFor({ state: "detached" });
};
const cancelRecord = async (dialog) => {
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await dialog.waitFor({ state: "detached" });
};
const confirmDialog = async (page, button) => {
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: button, exact: true }).click();
  await dialog.waitFor({ state: "detached" });
};
const fillTranslations = async (dialog, prefix) => {
  for (const code of ["EN", "EL", "DE", "HR", "IT", "SI", "RU", "CZ", "FR", "PL", "SK", "NL", "ES"]) await fillField(dialog, "nameTranslations.text" + code, prefix + code);
};
