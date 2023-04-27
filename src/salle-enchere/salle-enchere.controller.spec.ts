import { Test, TestingModule } from '@nestjs/testing';
import { SalleEnchereController } from './salle-enchere.controller';

describe('SalleEnchereController', () => {
  let controller: SalleEnchereController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalleEnchereController],
    }).compile();

    controller = module.get<SalleEnchereController>(SalleEnchereController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
