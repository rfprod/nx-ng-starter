import { Test, type TestingModule } from '@nestjs/testing';

import { AppAgentHarnessService } from './agent-harness.service';

describe('AppAgentHarnessService', () => {
  let testingModule: TestingModule;
  let service: AppAgentHarnessService;

  beforeEach(async () => {
    testingModule = await Test.createTestingModule({
      providers: [
        {
          provide: AppAgentHarnessService,
          useFactory: () => new AppAgentHarnessService(),
          inject: [],
        },
      ],
    }).compile();
    service = testingModule.get<AppAgentHarnessService>(AppAgentHarnessService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});
