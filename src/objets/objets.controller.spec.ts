import { Test, TestingModule } from '@nestjs/testing';
import { ObjetsController } from './objets.controller';

describe('ObjetsController', () => {
  let controller: ObjetsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ObjetsController],
    }).compile();

    controller = module.get<ObjetsController>(ObjetsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
