import PaymentPort from '../interfaces/PaymentPort.ts';
import Order from '../models/Order.js';

export default class CheckoutService {
    constructor(private payment: PaymentPort) {}

    async checkout(order: Order): Promise<void> {
        const total = order.products.reduce(
            (sum, product) => sum + product.price, 0
        );

        await this.payment.pay(total);
    }
}