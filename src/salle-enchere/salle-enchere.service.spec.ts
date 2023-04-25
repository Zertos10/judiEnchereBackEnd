import { Test, TestingModule } from '@nestjs/testing';
import { SalleEnchereService } from './salle-enchere.service';

describe('SalleEnchereService', () => {
  let service: SalleEnchereService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalleEnchereService],
    }).compile();

    service = module.get<SalleEnchereService>(SalleEnchereService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
