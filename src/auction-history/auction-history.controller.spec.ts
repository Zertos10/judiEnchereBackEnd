import { Test, TestingModule } from '@nestjs/testing';
import { AuctionHistoryController } from './auction-history.controller';
import { AuctionHistoryService } from './auction-history.service';

describe('AuctionHistoryController', () => {
  let controller: AuctionHistoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuctionHistoryController],
      providers: [AuctionHistoryService],
    }).compile();

    controller = module.get<AuctionHistoryController>(AuctionHistoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
