import { test as base, chromium } from "@playwright/test";

export const test = base.extend({
  browser: async ({}, use) => {
    const browser = await chromium.launch({ headless: false });
    await use(browser);
    await browser.close();
  },

  page: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await use(page);
    await context.close();
  }
});

export { expect } from "@playwright/test";
