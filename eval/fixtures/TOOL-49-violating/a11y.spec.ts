// e2e/a11y.spec.ts —— 反例：withTags 只给 A 级，AA 规则不会跑
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('首页无障碍', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a']).analyze();
  expect(results.violations).toEqual([]);
});
