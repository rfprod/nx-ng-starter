import { Injectable } from '@nestjs/common';
import { Agent, Message } from '@strands-agents/sdk';

import { AppOllamaChatModel } from '../../models/ollama/ollama.model';

export const AGENT_HARNESS_SERVICE_TOKEN = Symbol('AGENT_HARNESS_SERVICE_TOKEN');

/**
 * Creates and runs {@link Agent} instances backed by the Ollama chat model.
 *
 * Each call creates a new agent, so conversation history is not shared between requests.
 */
@Injectable()
export class AppAgentHarnessService {
  /**
   * Creates a new agent that uses the `qwen3:8b` model served by Ollama.
   *
   * @returns A new agent with no conversation history.
   */
  #create(): Agent {
    const model = new AppOllamaChatModel({ modelId: 'qwen3:8b' });
    return new Agent({ model });
  }

  /**
   * Extracts the text from a message by joining its text blocks.
   *
   * Non-text blocks, such as tool calls, are skipped.
   *
   * @param message - The message to convert.
   * @returns The concatenated text of the message.
   */
  #messageToText(message: Message): string {
    return message.content.map(block => (block.type === 'textBlock' ? block.text : '')).join('');
  }

  /**
   * Sends a prompt to a new agent and returns the reply as text.
   *
   * @param prompt - The user's prompt.
   * @returns A promise that resolves to the text of the agent's last message.
   *
   * @example
   * ```typescript
   * const reply = await service.invoke('Say hello in one sentence.');
   * ```
   */
  public async invoke(prompt: string): Promise<string> {
    const agent = this.#create();
    const result = await agent.invoke(prompt);
    return this.#messageToText(result.lastMessage);
  }

  /**
   * Sends a prompt to a new agent and yields the reply as text fragments as the model generates them.
   *
   * Only text deltas are yielded. Other stream events are ignored.
   *
   * @param prompt - The user's prompt.
   * @yields Text fragments in the order the model produces them.
   *
   * @example
   * ```typescript
   * for await (const fragment of service.streamText('Tell me a joke.')) {
   *   process.stdout.write(fragment);
   * }
   * ```
   */
  public async *streamText(prompt: string): AsyncGenerator<string> {
    const agent = this.#create();
    for await (const event of agent.stream(prompt)) {
      if (
        event.type === 'modelStreamUpdateEvent' &&
        event.event.type === 'modelContentBlockDeltaEvent' &&
        event.event.delta.type === 'textDelta'
      ) {
        yield event.event.delta.text;
      }
    }
  }
}
