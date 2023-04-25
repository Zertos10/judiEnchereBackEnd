import { Test, TestingModule } from '@nestjs/testing';
import { EncheresService } from './encheres.service';

describe('EncheresService', () => {
  let service: EncheresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EncheresService],
    }).compile();

    service = module.get<EncheresService>(EncheresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
