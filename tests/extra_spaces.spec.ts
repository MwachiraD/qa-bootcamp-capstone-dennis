import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('TS05 - ignores leading and trailing spaces in search', async ({ page }) => {
    const searchPage = new SearchPage(page);

    await page.goto('https://practicesoftwaretesting.com/#/');

    await searchPage.search('Pliers');

await expect.poll(
    async () => await searchPage.getProductNames(),
    { timeout: 15000 }
).toHaveLength(4);


    const normalResults = await searchPage.getProductNames();

    await searchPage.search('  Pliers  ');
    expect(normalResults.length).toBeGreaterThan(0);

await expect.poll(
    async () => await searchPage.getProductNames(),
    { timeout: 15000 }
).toEqual(normalResults);
});