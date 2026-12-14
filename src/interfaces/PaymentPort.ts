export default interface PaymentPort {
    pay(amount: number): Promise<void>;
}