import { test ,expect} from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('TS09 - filters products by category and price range', async ({ page }) => {
    const searchPage = new SearchPage(page);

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
    await searchPage.setPriceRange(16, 90);

    await expect(searchPage.minPriceSlider).toHaveAttribute('aria-valuenow', '16');
    await expect(searchPage.maxPriceSlider).toHaveAttribute('aria-valuenow', '90');

    await expect.poll(async () => {
    const prices = await searchPage.productPrices.allTextContents();

    return prices.length > 0 && prices.every(priceText => {
        const price = Number(priceText.replace('$', '').trim());
        return price >= 16 && price <= 90;
    });
}, { timeout: 15000 }).toBe(true);

    console.log('Minimum slider:', await searchPage.minPriceSlider.getAttribute('aria-valuenow'));
    console.log('Maximum slider:', await searchPage.maxPriceSlider.getAttribute('aria-valuenow'));
    
const names = await searchPage.productNames.allTextContents();
const prices = await searchPage.productPrices.allTextContents();

console.log('Displayed products:', names.map((name, index) => ({
    name: name.trim(),
    price: prices[index]?.trim()
})));
    console.log(
    'Prices immediately before assertion:',
    await searchPage.productPrices.allTextContents()
);
    await searchPage.verifyProductPrices(16, 90);
   
    


});