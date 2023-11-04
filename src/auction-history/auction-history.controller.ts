import { Controller, Delete, Get } from '@nestjs/common';
import { AuctionHistoryService } from './auction-history.service';

@Controller('auction-history')
export class AuctionHistoryController {
  constructor(private readonly auctionHistoryService: AuctionHistoryService) {}

}
