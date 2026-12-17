import { Test, type TestingModule } from '@nestjs/testing';

import { AGENT_HARNESS_SERVICE_TOKEN, AppAgentHarnessService } from '../../services/agent-harness/agent-harness.service';
import { AppAgentHarnessController } from './agent-harness.controller';

describe('AppAgentHarnessController', () => {
  let testingModule: TestingModule;
  let controller: AppAgentHarnessController;
  let service: AppAgentHarnessService;

  beforeEach(async () => {
    await Test.createTestingModule({
      imports: [],
      controllers: [AppAgentHarnessController],
      providers: [
        {
          provide: AppAgentHarnessService,
          useFactory: () => new AppAgentHarnessService(),
        },
        {
          provide: AGENT_HARNESS_SERVICE_TOKEN,
          useExisting: AppAgentHarnessService,
        },
      ],
    })
      .compile()
      .then(module => {
        testingModule = module;
        controller = testingModule.get<AppAgentHarnessController>(AppAgentHarnessController);
        service = testingModule.get<AppAgentHarnessService>(AppAgentHarnessService);
      });
  });

  it('should create', () => {
    expect(controller).toBeTruthy();
    expect(service).toBeTruthy();
  });
});
