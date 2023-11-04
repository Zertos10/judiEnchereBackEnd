import { Entity, PrimaryGeneratedColumn } from "typeorm";
/**
 * PaypalPaymentEntity is the typeorm entity for the table paypal-payment.
 */
@Entity('paypal-payment')
export class PaypalPaymentEntity {
    @PrimaryGeneratedColumn()
    idPaypalPayment: number;
}
