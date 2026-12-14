
import ProductsPage from '../pages/ProductsPage.ts';
import CartPage from '../pages/CartPage.ts';

export type PageType = 'products' | 'cart';

export default class PageFactory {
    static create(type: 'products'): ProductsPage;
    static create(type: 'cart'): CartPage;

    static create(type: PageType) {
        switch (type) {
            case 'products':
                return new ProductsPage();
            case 'cart':
                return new CartPage();
        }
    }
}

