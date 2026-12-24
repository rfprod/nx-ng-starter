import { computed, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { AppElizaService, type IChatMessage } from '@app/client-util-eliza';

/**
 * Chatbot component that connects a user-facing form to the ELIZA conversation service.
 *
 * @remarks
 * User input is captured through {@link AppChatbotEliza.form}, sent to the
 * {@link AppElizaService} via {@link AppChatbotEliza.userMessage}, and answered
 * automatically through the {@link AppChatbotEliza.respond$} computed signal.
 * When ELIZA signals that the conversation has ended, the form is disabled until
 * {@link AppChatbotEliza.resetBot} is called.
 */
export class AppChatbotEliza {
  /**
   * Angular `FormBuilder` used to construct {@link AppChatbotEliza.form}.
   */
  readonly #fb: FormBuilder = inject(FormBuilder);

  /**
   * Service that manages the ELIZA conversation, including message history and bot replies.
   *
   * @remarks
   * Marked `protected` so it is available to the component template and subclasses
   * but not to external consumers.
   */
  protected readonly eliza: AppElizaService = inject(AppElizaService);

  /**
   * Observable stream of the full conversation history, including user and bot messages.
   *
   * @remarks
   * Sourced directly from {@link AppElizaService.messages$}.
   */
  public readonly messages$ = this.eliza.messages$;

  /**
   * Holds the most recent user message so that {@link AppChatbotEliza.respond$} can react to it.
   *
   * @remarks
   * `null` until the user sends their first message.
   */
  readonly #nextUserMessage$ = signal<IChatMessage | null>(null);

  /**
   * Computed signal that requests and posts the bot's reply whenever a new user message is set.
   *
   * @remarks
   * Runs only when the stored message is non-null and was not authored by the bot.
   * It fetches the reply from {@link AppElizaService.getResponse}, posts it through
   * {@link AppChatbotEliza.botResponse}, and disables {@link AppChatbotEliza.form}
   * if the response is marked as final.
   *
   * Because the callback is `async`, this computed yields a `Promise<void>`.
   */
  public readonly respond$ = computed(async () => {
    const message = this.#nextUserMessage$();
    if (message !== null && !message.bot) {
      const text = message.text;
      const response = await this.eliza.getResponse(text);
      this.botResponse(response.reply);
      if (response.final) {
        this.form.disable();
      }
    }
  });

  /**
   * Reactive form containing the chat input field.
   *
   * @remarks
   * The `message` control holds the text the user is currently typing.
   * It is reset after each message is sent.
   */
  public readonly form = this.#fb.group({
    message: [''],
  });

  /**
   * Restarts the conversation.
   *
   * @remarks
   * Resets the ELIZA service to its initial state and re-enables
   * {@link AppChatbotEliza.form}, which may have been disabled by a final response.
   */
  public resetBot() {
    this.eliza.reset();
    this.form.enable();
  }

  /**
   * Sends the current contents of the input field as a user message.
   *
   * @remarks
   * Does nothing if the input is `null` or an empty string. Otherwise, the message is
   * stored in {@link AppChatbotEliza.respond$}'s source signal, forwarded to the
   * ELIZA service, and the form is cleared.
   */
  public userMessage() {
    const text = this.form.controls.message.value;
    if (text !== null && text !== '') {
      const message: IChatMessage = { bot: false, text };
      this.#nextUserMessage$.set(message);
      this.eliza.nextMessage(message);
      this.form.reset();
    }
  }

  /**
   * Adds a bot reply to the conversation.
   *
   * @param text - The text of the bot's reply.
   *
   * @remarks
   * Wraps the text in an {@link IChatMessage} with `bot` set to `true` and
   * forwards it to {@link AppElizaService.nextMessage}.
   */
  public botResponse(text: string) {
    const message: IChatMessage = { bot: true, text };
    this.eliza.nextMessage(message);
  }
}
