// e2e/a11y.spec.ts —— 正例：A 与 AA 两个 tag 一起给
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('首页无障碍', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations).toEqual([]);
});
