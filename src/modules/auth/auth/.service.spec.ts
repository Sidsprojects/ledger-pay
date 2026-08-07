import { Test, TestingModule } from '@nestjs/testing';
import { Auth\Service } from './auth\.service';

describe('Auth\Service', () => {
  let service: Auth\Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Auth\Service],
    }).compile();

    service = module.get<Auth\Service>(Auth\Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
