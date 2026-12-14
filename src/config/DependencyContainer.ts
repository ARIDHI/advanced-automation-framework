
import SauceDemoAuthenticationAdapter from '../adapters/SauceDemoAuthenticationAdapter.ts';
import MockPaymentAdapter from '../adapters/MockPaymentAdapter.ts';
import LoginService from '../services/LoginService.ts';
import CheckoutService from '../services/CheckoutService.ts';

const authentication = new SauceDemoAuthenticationAdapter();
const payment = new MockPaymentAdapter();

export const container = {
    loginService: new LoginService(authentication),
    checkoutService: new CheckoutService(payment)
};
