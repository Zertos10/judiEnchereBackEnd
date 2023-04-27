import { Test, TestingModule } from '@nestjs/testing';
import { SalleEnchereGateway } from './salle-enchere.gateway';

describe('SalleEnchereGateway', () => {
  let gateway: SalleEnchereGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalleEnchereGateway],
    }).compile();

    gateway = module.get<SalleEnchereGateway>(SalleEnchereGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
