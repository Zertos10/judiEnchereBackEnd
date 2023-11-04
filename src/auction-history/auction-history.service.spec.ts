import { Test, TestingModule } from '@nestjs/testing';
import { AuctionHistoryService } from './auction-history.service';

describe('AuctionHistoryService', () => {
  let service: AuctionHistoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuctionHistoryService],
    }).compile();

    service = module.get<AuctionHistoryService>(AuctionHistoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
