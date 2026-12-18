import { Inject, Module, OnModuleInit, Provider } from '@nestjs/common';

import { AppAgentHarnessController } from './controllers/agent-harness/agent-harness.controller';
import { AGENT_HARNESS_SERVICE_TOKEN, AppAgentHarnessService } from './services/agent-harness/agent-harness.service';

/**
 * Providers for the agent harness module.
 *
 * Registers the service under its class and under {@link AGENT_HARNESS_SERVICE_TOKEN}, so other modules can inject it by token.
 */
export const agentHarnessModuleProviders: Provider[] = [
  AppAgentHarnessService,
  {
    provide: AGENT_HARNESS_SERVICE_TOKEN,
    useExisting: AppAgentHarnessService,
  },
];

/**
 * Module for the agent harness.
 *
 * Registers {@link AppAgentHarnessController} and the service providers, and exports the service token for use in other modules.
 *
 * On startup, it sends a warm-up prompt to the model so the first real request is faster.
 */
@Module({
  controllers: [AppAgentHarnessController],
  providers: [...agentHarnessModuleProviders],
  exports: [AGENT_HARNESS_SERVICE_TOKEN],
})
export class AppAgentHarnessModule implements OnModuleInit {
  /**
   * @param service - The service used for the warm-up call, injected by token.
   */
  constructor(@Inject(AGENT_HARNESS_SERVICE_TOKEN) private readonly service: AppAgentHarnessService) {}

  /**
   * Sends a warm-up prompt to the model when the module initializes.
   *
   * The call is awaited, so application startup waits for the model's reply. If Ollama isn't running or the model fails, this error stops startup.
   *
   * @returns A promise that resolves once the warm-up call completes.
   */
  public async onModuleInit(): Promise<void> {
    await this.service.invoke('Are you online?');
  }
}
