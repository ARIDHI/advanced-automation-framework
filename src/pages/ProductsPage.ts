import { $, expect } from '@wdio/globals';

export default class ProductsPage {
    async verifyLoaded(): Promise<void> {
        await expect($('.title')).toHaveText('Products');
    }

    async addBackpackToCart(): Promise<void> {
        await $('#add-to-cart-sauce-labs-backpack').click();
    }

    async verifyCartCount(count: string): Promise<void> {
        await expect($('.shopping_cart_badge')).toHaveText(count);
    }
}