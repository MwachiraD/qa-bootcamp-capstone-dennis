import {expect, Locator, Page} from '@playwright/test';

export class SearchPage {
    searchInput: Locator;
    clickSearch: Locator;
    productNames: Locator;
    handToolsCheckbox: Locator;
    minPriceSlider: Locator;
    maxPriceSlider: Locator;
    productPrices: Locator;

    constructor(private page: Page) {
        this.searchInput = this.page.getByRole('textbox', { name: 'Search' });
        this.clickSearch = this.page.getByRole('button', { name: 'Search' });
        this.productNames = this.page.locator('[data-test="product-name"]');
        this.handToolsCheckbox = this.page.getByLabel('Hand Tools');
        this.minPriceSlider = this.page.getByRole('slider', { name: 'ngx-slider',exact: true });
        this.maxPriceSlider = this.page.getByRole('slider', { name: 'ngx-slider-max',exact: true }
        
        );
        this.productPrices = this.page.locator('[data-test="product-price"]');
    }

    async search(searchTerm: string) {
    await this.searchInput.fill(searchTerm);

    const responsePromise = this.page.waitForResponse(response =>
        response.url().includes('/products/search') &&
        response.request().method() === 'GET' &&
        response.ok()
    );

    await this.clickSearch.click();
    await responsePromise;

    await expect(this.productNames.first()).toBeVisible();
}
    async selectHandTools() {
        
    await expect(this.handToolsCheckbox).toHaveCount(1);
    await this.handToolsCheckbox.setChecked(true);
    await expect(this.handToolsCheckbox).toBeChecked();
    
    
}

  async setPriceRange(minPrice: number, maxPrice: number) {
    const currentMin = Number(
        await this.minPriceSlider.getAttribute('aria-valuenow')
    );

    const currentMax = Number(
        await this.maxPriceSlider.getAttribute('aria-valuenow')
    );

    const minKey = minPrice > currentMin ? 'ArrowRight' : 'ArrowLeft';
    const maxKey = maxPrice > currentMax ? 'ArrowRight' : 'ArrowLeft';

    for (let i = 0; i < Math.abs(minPrice - currentMin); i++) {
        await this.minPriceSlider.press(minKey);
    }

    for (let i = 0; i < Math.abs(maxPrice - currentMax); i++) {
        await this.maxPriceSlider.press(maxKey);
    }
}
async verifyProductPrices(minPrice: number, maxPrice: number) {
    const prices = await this.productPrices.allTextContents();

    expect(prices.length).toBeGreaterThan(0);

    for (const priceText of prices) {
        const price = Number(priceText.replace('$', '').trim());

        expect(price).toBeGreaterThanOrEqual(minPrice);
        expect(price).toBeLessThanOrEqual(maxPrice);
    }
}

    async getProductNames(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map(name => name.trim());
}
}




    


