import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
/**
 * CardPaymentEntity is the typeorm entity for the table card-payment.
 */
@Entity('card-payment')
export class CardPaymentEntity {

    @PrimaryGeneratedColumn()
    idCardPayment: number;
    @Column("longtext")
    tokenCardPayment: string;
}
