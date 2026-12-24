import { Body, Controller, HttpCode, HttpStatus, Inject, Post, Sse } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { catchError, concat, from, map, Observable, of } from 'rxjs';

import { AppRunAgentDto } from '../../interfaces/agent.dto';
import { AGENT_HARNESS_SERVICE_TOKEN, AppAgentHarnessService } from '../../services/agent-harness/agent-harness.service';

/**
 * Exposes endpoints that run the agent harness.
 *
 * Routes are served under `/agent-harness`.
 */
@Controller({
  path: 'agent-harness',
})
export class AppAgentHarnessController {
  /**
   * @param service - The service that creates and runs the agent.
   */
  constructor(@Inject(AGENT_HARNESS_SERVICE_TOKEN) private readonly service: AppAgentHarnessService) {}

  /**
   * Runs the agent on a prompt and returns the full reply.
   *
   * Handles `POST /agent-harness/invoke`.
   *
   * @param body - The request body containing the prompt.
   * @returns A promise that resolves to an object with the reply in `response`.
   *
   * @example
   * ```bash
   * curl -X POST http://localhost:3000/agent-harness/invoke \\
   *   -H 'Content-Type: application/json' \\
   *   -d '{"prompt":"Say hello in one sentence."}'
   * ```
   */
  @Post('invoke')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: AppRunAgentDto,
    examples: {
      first: {
        value: {
          prompt: 'Howdy partner!',
        },
      },
    },
  })
  public async invoke(@Body() body: AppRunAgentDto): Promise<{ response: string }> {
    const response = await this.service.invoke(body.prompt);
    return { response };
  }

  /**
   * Runs the agent on a prompt and streams the reply as Server-Sent Events.
   *
   * Each text fragment is sent as a message with a `delta` field. The stream ends with a message
   * containing `done: true`. If generation fails, a message with an `error` field is sent instead.
   *
   * Handles `POST /agent-harness/stream`.
   *
   * @param body - The request body containing the prompt.
   * @returns An observable of SSE messages.
   *
   * @example
   * ```bash
   * curl -N -X POST http://localhost:3000/agent-harness/stream \\
   *   -H 'Content-Type: application/json' \\
   *   -d '{"prompt":"Tell me a short story."}'
   * ```
   */
  @Post('stream')
  @Sse()
  @ApiBody({
    type: AppRunAgentDto,
    examples: {
      first: {
        value: {
          prompt: 'Howdy partner!',
        },
      },
    },
  })
  public stream(@Body() body: AppRunAgentDto): Observable<MessageEvent> {
    const deltas$ = from(this.service.streamText(body.prompt)).pipe(map(delta => ({ data: { delta } }) as MessageEvent));

    return concat(deltas$, of({ data: { done: true } } as MessageEvent)).pipe(
      catchError((err: Error) => of({ data: { error: err.message } } as MessageEvent)),
    );
  }
}
