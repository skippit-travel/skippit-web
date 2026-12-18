const socialButton = async name => {
  const button = page.getByRole("button", { name });
  await button.waitFor();
  if (await page.locator("input[name=username]:focus").count()) {
    await button.focus();
    await page.getByText("Enter your email", { exact: true }).waitFor();
  }
  return button;
};
const clickSocial = async (name, path, expectedStatus) => {
  const button = await socialButton(name);
  const [response] = await Promise.all([
    page.waitForResponse(r => r.request().method() === "POST" && r.url().split("?")[0].endsWith(path)),
    button.click(),
  ]);
  if (expectedStatus ? response.status() !== expectedStatus : !response.ok()) throw new Error(path + " returned " + response.status());
};
