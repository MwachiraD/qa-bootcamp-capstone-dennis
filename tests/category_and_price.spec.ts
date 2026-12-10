import { test ,expect} from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('TS09 - filters products by category and price range', async ({ page }) => {
    const searchPage = new SearchPage(page);

    await page.goto('https://practicesoftwaretesting.com/#/');
    await page.goto('https://practicesoftwaretesting.com/#/');

    await expect(searchPage.handToolsCheckbox).toBeAttached({
    timeout: 15000
});



    await searchPage.selectHandTools();
    console.log(
    'Hand Tools selected:',
    await searchPage.handToolsCheckbox.isChecked()
);


    await expect(searchPage.handToolsCheckbox).toHaveCount(1);
    await expect(searchPage.handToolsCheckbox).toBeChecked();
    await searchPage.setPriceRange(16, 50);

    await expect(searchPage.minPriceSlider).toHaveAttribute('aria-valuenow', '16');
    await expect(searchPage.maxPriceSlider).toHaveAttribute('aria-valuenow', '50');

    console.log('Minimum slider:', await searchPage.minPriceSlider.getAttribute('aria-valuenow'));
console.log('Maximum slider:', await searchPage.maxPriceSlider.getAttribute('aria-valuenow'));

const names = await searchPage.productNames.allTextContents();
const prices = await searchPage.productPrices.allTextContents();

console.log('Displayed products:', names.map((name, index) => ({
    name: name.trim(),
    price: prices[index]?.trim()
})));

    await searchPage.verifyProductPrices(16, 50);


});