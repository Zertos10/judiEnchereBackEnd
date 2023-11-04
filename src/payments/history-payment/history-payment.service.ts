import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HistoryPaymentEntity } from '../history-payment.entity/history-payment.entity';
import { Repository } from 'typeorm';

/**
 * HistoryPaymentService is the service that handles the history-payment table.
 */
@Injectable()
export class HistoryPaymentService {
    constructor(@InjectRepository(HistoryPaymentEntity) private historicPaymentRepository:Repository<HistoryPaymentEntity>) {}
    /**
     *  Get history payments of a user
     * @param idUser 
     * @returns 
     */
    async getHistoryPaymentByUser(idUser: number) {
        return await this.historicPaymentRepository.createQueryBuilder("historyPayment")
        .leftJoin("historyPayment.user", "user")
        .select(["historyPayment.amountHistoryPayment AS amount","historyPayment.reasonHistoryPayment AS reason",
        "historyPayment.statusHistoryPayment AS status","historyPayment.dateAddHistoryPayment AS dateAdd","historyPayment.dateLastUpdateHistoryPayment AS dateUpdated",
        "user.lastName AS lastName","user.firstname AS firstName"])
        .where("user.id = :id", { id: idUser })
        .execute();
    }
    /**
     *  Get all history payments
     * @returns 
     */
    async getAllHistoryPayment() {
        return await this.historicPaymentRepository.createQueryBuilder("historyPayment")
        .leftJoin("historyPayment.user", "user")
        .select(["historyPayment.amountHistoryPayment AS amount","historyPayment.reasonHistoryPayment AS reason",
        "historyPayment.statusHistoryPayment AS status","historyPayment.dateAddHistoryPayment AS dateAdd","historyPayment.dateLastUpdateHistoryPayment AS dateUpdated",
        "user.lastName AS lastName","user.firstname AS firstName"])
        .execute();        
    }
    /**
     *  Add a history payment when a transaction is done
     * @param idUser User identifier
     * @param reason Reason of the payment
     * @param amount Amount of the payment
     * @param status Status of the payment (Idle, Success, Failed)
     * @returns 
     */
    async addHistoryPayment(idUser: number, reason: string, amount: number, status: string) {
        return await this.historicPaymentRepository.save({
            reasonHistoryPayment: reason,
            amountHistoryPayment: amount,
            statusHistoryPayment: status,
            dateAddHistoryPayment: new Date(),
            dateLastUpdateHistoryPayment: new Date(),
            user: {
                id: idUser
            }
        });
    }
}

