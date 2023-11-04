import { UserEntity } from "src/users/user.entity/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
/**
 * HistoryPaymentEntity is the typeorm entity for the table history-payment.
 */
@Entity('history-payment')
export class HistoryPaymentEntity {
    @PrimaryGeneratedColumn()
    idHistoryPayment: number;
    @Column("varchar",{length: 50})
    reasonHistoryPayment: string;
    @Column("decimal",{precision: 9, scale: 2})
    amountHistoryPayment: number;
    @Column("varchar",{length: 50})
    statusHistoryPayment: string;
    @Column("datetime")
    dateLastUpdateHistoryPayment: Date;
    @Column("datetime")
    dateAddHistoryPayment: Date;
    @ManyToOne(() => UserEntity)
    user: UserEntity;
    
}
