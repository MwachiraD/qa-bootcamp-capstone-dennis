import { test, expect } from '@playwright/test';

test('TS08 - includes products at price range boundaries', async ({ request }) => {
    const minPrice = 10;
    const maxPrice = 30;

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products',
        {
            params: {
                between: `price,${minPrice},${maxPrice}`
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data.length).toBeGreaterThan(0);

    for (const product of body.data) {
        expect(product.price).toBeGreaterThanOrEqual(minPrice);
        expect(product.price).toBeLessThanOrEqual(maxPrice);
    }
});