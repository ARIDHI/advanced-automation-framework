import PaymentPort from '../interfaces/PaymentPort.js';

export default class MockPaymentAdapter implements PaymentPort {
    async pay(amount: number): Promise<void> {
        if (amount <= 0) {
            throw new Error('Invalid payment amount');
        }

        console.log(`Payment successful: ${amount}€`);
    }
}