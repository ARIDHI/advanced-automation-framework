import { $, expect } from '@wdio/globals';

export default class CartPage {
    async open(): Promise<void> {
        await $('.shopping_cart_link').click();
    }

    async verifyProduct(name: string): Promise<void> {
        await expect($('.inventory_item_name')).toHaveText(name);
    }
}