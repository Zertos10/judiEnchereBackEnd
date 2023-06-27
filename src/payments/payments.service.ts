import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentEntity } from './payment.entity/payment.entity';
import { PaypalPaymentEntity } from './paypal-payment.entity/paypal-payment.entity';
import { CardPaymentEntity } from './card-payment.entity/card-payment.entity';
import { UserEntity } from 'src/users/user.entity/user.entity';
import { HistoryPaymentService } from './history-payment/history-payment.service';
@Injectable()
export class PaymentsService {
    constructor(@InjectRepository(PaymentEntity) private paymentsRepository: Repository<PaymentEntity>,
        @InjectRepository(PaypalPaymentEntity) private paypalRepository: Repository<PaypalPaymentEntity>,
        @InjectRepository(CardPaymentEntity) private cardRepository: Repository<CardPaymentEntity>,
        @InjectRepository(UserEntity) private userRepository: Repository<UserEntity>,
        @Inject(HistoryPaymentService) private readonly historyPaymentService:HistoryPaymentService) {}
    //List of balance payments of users
    async getPayments(): Promise<PaymentEntity[]> {
        return await this.paymentsRepository.find();
    }
    /**
     *  Create a card payment (WIP 😄)
     * @param payment 
     * @returns 
     */
    async createCardPayment(payment: PaymentEntity) {
        return await this.paymentsRepository.save(payment);
    }
    /**
     *  Create a paypal payment (WIP 😄)
     * @returns 
     */
    async createPaypalPayment() {
        return await this.paypalRepository.save(new PaypalPaymentEntity());
    }
    /**
     * Get the payment id of a user
     * @returns 
     */
    async getPaymentIdByUser(idUser : number){
        return await this.userRepository.createQueryBuilder("user")
        .leftJoin("user.payment", "payment")
        .select(["payment.idPayment"])
        .where("user.id = :id", { id: 1 })
        .getRawOne();
    }
    /**
     *  Get the user id of a payment
     * @param idPayment 
     * @returns 
     */
    async getUserIdByPayment(idPayment : number){
        return await this.userRepository.createQueryBuilder("user")
        .leftJoin("user.payment", "payment")
        .select(["user.id as id"])
        .where("payment.idPayment = :id", { id: idPayment })
        .getRawOne().then((res) => {return res.id})
        .catch((err) => {return err});
    }
    
    /**
     *  Get the balance of a user
     * @param idUser identifier of the user
     */
    async getBalance(idUser: number) {
        return await this.userRepository.createQueryBuilder("user")
        .leftJoin("user.payment", "payment")
        .select(["payment.balancePayment","payment.idPayment"])
        .where("user.id = :id", { id: idUser })
        .getRawOne();
    }
    /**
     * Get the payment methods of a user
     * @returns 
     */
    async getMethodsPayment(idUser : number) {
        return await this.userRepository.createQueryBuilder("user")
        .leftJoin("user.payment", "payment")
        .leftJoin("payment.cardPayment", "cardPayment")
        .where("user.id = :id", { id: idUser })
        .select(["cardPayment.tokenCardPayment AS tokenCardPayment"])
        .execute();
    }
    /**
     * Add balance to a user
     * @param idPayment balance identifier of the user
     * @param amount amount to add
     * @returns  the balance updated
     */
    async addBalance(idPayment: number, amount: number) {
        return await this.paymentsRepository.createQueryBuilder("payment")
        .update(PaymentEntity)
        .set({balancePayment: () => "balancePayment + " + amount})
        .where("idPayment = :id", { id: idPayment })
        .execute()
        .then(async () => {
            this.historyPaymentService.addHistoryPayment(await this.getUserIdByPayment(idPayment), "Add balance", amount, "Idle");
            return {
                "status": "ok",
                "message": "Balance updated",
                "balance" :  await this.getBalance(idPayment)
            }
        }).catch((err) => {return{"status": "error", "message": err}})
    }
    /**
     * Remove balance to a user
     * @param idPayment balance identifier of the user
     * @param amount amount to remove
     * @returns the balance updated
     */
    async substractBalance(idPayment: number, amount: number) {
        return await this.paymentsRepository.createQueryBuilder("payment")
        .update(PaymentEntity)
        .set({balancePayment: () => "balancePayment - " + amount})
        .where("idPayment = :id", { id: idPayment })
        .execute()
        .then(async () => {
            this.historyPaymentService.addHistoryPayment(await this.getUserIdByPayment(idPayment), "Substract balance", amount, "Idle");
            return {
                "status": "ok",
                "message": "Balance updated",
                "balance" :  await this.getBalance(idPayment)
        }});
    }


}
