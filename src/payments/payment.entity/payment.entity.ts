import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CardPaymentEntity } from "../card-payment.entity/card-payment.entity";
import { PaypalPaymentEntity } from "../paypal-payment.entity/paypal-payment.entity";
/**
 * PaymentEntity is the typeorm entity for the table payment.
 */
@Entity('payment')
export class PaymentEntity {
    @PrimaryGeneratedColumn()
    idPayment: number;
    
    @Column('decimal', {precision: 9, scale: 2})
    balancePayment: number;
    /**
     * OneToMany relation with CardPaymentEntity
     */
    @ManyToOne(() => CardPaymentEntity, cardPayment => cardPayment.idCardPayment)
    @JoinColumn({ name: "idCardPayment" })
    cardPayment: CardPaymentEntity;
    /**
     *  OneToOne relation with PaypalPaymentEntity
     */
    @OneToOne(() => PaypalPaymentEntity, paypalPayment => paypalPayment.idPaypalPayment)
    @JoinColumn({ name: "idPaypalPayment" })
    paypalPayment: PaypalPaymentEntity;

}

