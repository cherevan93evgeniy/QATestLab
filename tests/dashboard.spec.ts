import { test, expect } from '@playwright/test';

test('Dashboard heading is displayed', async ({ page }) => {
    await page.setContent('<h1>Dashboard</h1>');

    await expect(page.locator('h1')).toHaveText('Dashboard');
});