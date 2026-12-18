import { type ContentBlock, type Message, Model, type ModelStreamEvent, type StreamOptions } from '@strands-agents/sdk';

export interface IOllamaChatModelConfig {
  /** Model identifier, e.g. `qwen3:8b`. */
  modelId: string;
  /** Default to `http://localhost:11434`. */
  host?: string;
  temperature?: number;
  /** Sent to Ollama as `num_predict`. */
  maxTokens?: number;
}

interface IOllamaChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/** One newline-delimited JSON object from Ollama's /api/chat stream. */
interface IOllamaChatChunk {
  message?: { role: string; content: string };
  done: boolean;
  ['done_reason']?: string;
}

const DEFAULT_HOST = 'http://localhost:11434';

/**
 * Ollama-backed chat model for the Strands agent SDK.
 *
 * Sends requests to Ollama's `/api/chat` endpoint and converts the streamed
 * newline-delimited JSON into SDK model stream events. Tool calling is not yet supported.
 */
export class AppOllamaChatModel extends Model<IOllamaChatModelConfig> {
  private config: IOllamaChatModelConfig;

  /**
   * @param config - Model settings. `host` defaults to {@link DEFAULT_HOST}.
   */
  constructor(config: IOllamaChatModelConfig) {
    super();
    this.config = { host: DEFAULT_HOST, ...config };
  }

  /**
   * Merges the given settings into the current configuration.
   *
   * @param config - The settings to change. Unspecified settings keep their current values.
   */
  public updateConfig(config: Partial<IOllamaChatModelConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Returns a copy of the current configuration.
   *
   * @returns The model settings. Changes to the returned object do not affect the model.
   */
  public getConfig(): IOllamaChatModelConfig {
    return { ...this.config };
  }

  /**
   * Converts a content block to text.
   *
   * Only text blocks produce output. Other block types are skipped.
   *
   * @param block - The content block to convert.
   * @returns The block's text, or an empty string for unsupported blocks.
   */
  #blockToText(block: ContentBlock): string {
    if (block.type === 'textBlock') return block.text;
    return ''; // Unsupported blocks are skipped instead of sending 'N/A' to the model.
  }

  /**
   * Converts SDK messages to the role-and-content format Ollama expects.
   *
   * A system prompt, if present, is added as the first message.
   *
   * @param messages - The SDK messages to convert.
   * @param systemPrompt - An optional system prompt.
   * @returns The messages in Ollama's format.
   */
  #toOllamaMessages(messages: Message[], systemPrompt?: string): IOllamaChatMessage[] {
    const out: IOllamaChatMessage[] = [];
    if (typeof systemPrompt !== 'undefined' && systemPrompt.length > 0) {
      out.push({ role: 'system', content: systemPrompt });
    }
    for (const m of messages) {
      out.push({ role: m.role, content: m.content.map(this.#blockToText).join('') });
    }
    return out;
  }

  /**
   * Sends a streaming chat request to Ollama.
   *
   * @param messages - The conversation so far.
   * @param options - Stream options. An array system prompt is joined with newlines.
   * @returns A promise that resolves to the raw HTTP response.
   */
  #fetchResponse(messages: Message[], options: StreamOptions): Promise<Response> {
    const systemPrompt = Array.isArray(options?.systemPrompt) ? options.systemPrompt.join('\n') : options?.systemPrompt;

    return fetch(`${this.config.host ?? DEFAULT_HOST}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.config.modelId,
        messages: this.#toOllamaMessages(messages, systemPrompt),
        stream: true,
        options: {
          temperature: this.config.temperature,
          ['num_predict']: this.config.maxTokens,
        },
        // TODO: send tool specs as Ollama's `tools` array and parse `tool_calls`.
      }),
    });
  }

  /**
   * Wraps an event object as a {@link ModelStreamEvent}.
   *
   * The cast is a placeholder until the event shapes are fully typed.
   *
   * @param event - The event object to wrap.
   * @returns The event, typed as a {@link ModelStreamEvent}.
   */
  #sdkEvent(event: Record<string, unknown>): ModelStreamEvent {
    return event as unknown as ModelStreamEvent;
  }

  /**
   * Streams the model's reply as SDK events.
   *
   * Emits a message start event, one text delta per chunk from Ollama, then block and message stop events when Ollama reports completion.
   *
   * @param messages - The conversation so far.
   * @param options - Stream options, including the system prompt.
   * @yields SDK model stream events.
   * @throws Error if Ollama returns a non-OK response or no body.
   */
  public async *stream(messages: Message[], options: StreamOptions): AsyncIterable<ModelStreamEvent> {
    const response = await this.#fetchResponse(messages, options);

    if (!response.ok || !response.body) {
      throw new Error(`Ollama request failed: ${response.status} ${response.statusText}`);
    }

    // Ollama streams newline-delimited JSON. Each line is one chunk.
    const decoder = new TextDecoder();
    let buffer = '';

    yield this.#sdkEvent({ type: 'modelMessageStartEvent', role: 'assistant' });

    for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
      buffer += decoder.decode(chunk, { stream: true });
      let newline: number;
      while ((newline = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, newline).trim();
        buffer = buffer.slice(newline + 1);

        if (line.length > 0) {
          const data = JSON.parse(line) as IOllamaChatChunk;

          if (typeof data.message?.content !== 'undefined') {
            yield this.#sdkEvent({
              type: 'modelContentBlockDeltaEvent',
              delta: { type: 'textDelta', text: data.message.content },
            });
          }

          if (data.done) {
            yield this.#sdkEvent({ type: 'modelContentBlockStopEvent' });
            yield this.#sdkEvent({ type: 'modelMessageStopEvent', stopReason: 'endTurn' });
          }
        }
      }
    }
  }
}
