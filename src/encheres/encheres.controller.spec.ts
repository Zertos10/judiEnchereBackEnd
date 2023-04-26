import { Test, TestingModule } from '@nestjs/testing';
import { EncheresController } from './encheres.controller';

describe('EncheresController', () => {
  let controller: EncheresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EncheresController],
    }).compile();

    controller = module.get<EncheresController>(EncheresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
