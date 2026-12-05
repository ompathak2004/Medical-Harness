/** Saves a review screenshot under test-results/screenshots/ (ignored by Git) when SAVE_SCREENSHOTS=1. */
export async function reviewScreenshot(page, { name, ...options }) {
  if (process.env.SAVE_SCREENSHOTS === '1') await page.screenshot({ ...options, path: `test-results/screenshots/${name}` });
}

export async function clipboardText(page) {
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
}
