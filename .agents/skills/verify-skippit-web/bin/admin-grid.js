const rowById = (page, id) => page.locator("[role=row][data-id=\"" + id + "\"]");
const newRow = (page) => page.locator("[role=row][data-id*=\"-\"]");
const field = (row, name) => row.locator("[data-field=\"" + name + "\"]");
const fillField = (row, name, value) => field(row, name).locator("input").fill(String(value));
const pick = async (page, row, name, option) => {
  await field(row, name).getByRole("combobox").click();
  await page.getByRole("option", { name: option, exact: true }).click();
};
const confirmDialog = async (page, button) => {
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: button, exact: true }).click();
  await dialog.waitFor({ state: "detached" });
};
const settle = (page) => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const addRecord = async (page) => {
  await page.getByRole("button", { name: "Add record" }).click();
  const row = newRow(page);
  await row.waitFor();
  return row;
};
const saveRow = async (page, row) => {
  await row.getByRole("menuitem", { name: "Save" }).click();
  await page.getByRole("dialog").getByRole("heading", { name: "Are you sure you want to save this row?" }).waitFor();
  await confirmDialog(page, "Confirm");
};
const search = (page, text) => page.getByRole("searchbox", { name: "Search…" }).fill(text);
const fillTranslations = async (page, prefix) => {
  const dialog = page.getByRole("dialog");
  for (const code of ["EN", "EL", "DE", "HR", "IT", "SI", "RU", "CZ", "FR", "PL", "SK", "NL", "ES"]) await dialog.locator("input[name=text" + code + "]").fill(prefix + code);
  await dialog.getByRole("button", { name: "Ok", exact: true }).click();
  await dialog.waitFor({ state: "detached" });
};
const openTranslations = async (page, row) => {
  await field(row, "nameTranslations").locator("input").click();
  await page.getByRole("dialog").getByRole("heading", { name: "Edit Translations" }).waitFor();
};
const rowOf = (page, cellText) => page.getByRole("row").filter({ has: page.getByRole("gridcell", { name: cellText, exact: true }) });
