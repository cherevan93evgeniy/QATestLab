import { test, expect } from '@playwright/test';

test('Intentional failure for CI diagnostics', async ({ page }) => {
    await page.setContent('<h1>Dashboard</h1>');

    await expect(page.locator('h1')).toHaveText('Login');
});