import OrderBuilder from '../src/builders/OrderBuilder.ts';

export const testOrder = new OrderBuilder()
    .withCustomer('Hichem')
    .withProduct('Sauce Labs Backpack', 29.99)
    .withPayment('card')
    .withDiscount('WELCOME10')
    .build();