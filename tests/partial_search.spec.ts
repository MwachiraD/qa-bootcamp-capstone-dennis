import { test, expect } from '@playwright/test';

test('TS02 - returns products matching a partial name', async ({ request }) => {
    const searchTerm = 'pliers';

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products/search',
        {
            params: {
                q: searchTerm
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data.length).toBeGreaterThan(0);

    for (const product of body.data) {
        expect(product.name.toLowerCase()).toContain(searchTerm);
    }
});