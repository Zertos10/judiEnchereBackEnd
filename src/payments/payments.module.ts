import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardPaymentEntity } from './card-payment.entity/card-payment.entity';
import { PaymentEntity } from './payment.entity/payment.entity';
import { PaypalPaymentEntity } from './paypal-payment.entity/paypal-payment.entity';
import { HistoryPaymentService } from './history-payment/history-payment.service';
import { HistoryPaymentEntity } from './history-payment.entity/history-payment.entity';
import { UserEntity } from 'src/users/user.entity/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PaymentEntity, PaypalPaymentEntity, CardPaymentEntity,HistoryPaymentEntity,UserEntity])],
  controllers: [PaymentsController],
  providers: [PaymentsService, HistoryPaymentService]
})
export class PaymentsModule {}
