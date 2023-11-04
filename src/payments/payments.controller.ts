import { Controller, Get, Put } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { HistoryPaymentService } from './history-payment/history-payment.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService,
    private readonly historyPayment: HistoryPaymentService) {

    }
    @Get("balance")
    async getBalance() {
      return await this.paymentsService.getBalance(1);
  }
    @Put("balance/add")
    async addBalance() {
      return await this.paymentsService.addBalance(1, 100);
    }
    @Put("balance/substract")
    async substractBalance() {
      return await this.paymentsService.substractBalance(1, 100);
    }

}
