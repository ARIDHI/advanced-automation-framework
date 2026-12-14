
import { expect } from 'expect-webdriverio';

import { container } from '../src/config/DependencyContainer.js';
import PageFactory from '../src/factories/PageFactory.js';
import { testOrder } from '../test-data/order-data.js';

describe('Advanced QA Automation Framework', () => {

    it('should login, add a product and prepare checkout', async () => {

        // Authentication through injected service
        await container.loginService.execute(
            'standard_user',
            'secret_sauce'
        );

        // Products page created through Factory
        const productsPage = PageFactory.create('products');

        await productsPage.verifyLoaded();
        await productsPage.addBackpackToCart();
        await productsPage.verifyCartCount('1');

        // Cart page created through Factory
        const cartPage = PageFactory.create('cart');

        await cartPage.open();
        await cartPage.verifyProduct('Sauce Labs Backpack');

        // Checkout preparation through Builder + Service
        await container.checkoutService.checkout(testOrder);

        expect(testOrder.customer).toBe('Hichem');
    });
});
