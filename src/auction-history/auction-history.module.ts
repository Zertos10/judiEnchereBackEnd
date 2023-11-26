import { Module } from '@nestjs/common';
import { AuctionHistoryService } from './auction-history.service';
import { AuctionHistoryController } from './auction-history.controller';
import { AuctionHistoryEntity } from './auction-history.entity/auction-history.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports : [TypeOrmModule.forFeature([AuctionHistoryEntity])],
  controllers: [AuctionHistoryController],
  providers: [AuctionHistoryService],
  exports : [AuctionHistoryService]
})
export class AuctionHistoryModule {}
