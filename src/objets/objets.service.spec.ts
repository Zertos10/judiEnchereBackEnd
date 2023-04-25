import { Test, TestingModule } from '@nestjs/testing';
import { ObjetsService } from './objets.service';

describe('ObjetsService', () => {
  let service: ObjetsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ObjetsService],
    }).compile();

    service = module.get<ObjetsService>(ObjetsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
