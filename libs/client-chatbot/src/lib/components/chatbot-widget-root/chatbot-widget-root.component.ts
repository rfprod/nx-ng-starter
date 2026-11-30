import { ChangeDetectionStrategy, Component, computed, HostBinding, HostListener, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { chatbotAction, IChatbotState } from '@app/client-store-chatbot';
import { AppElizaService, IChatMessage } from '@app/client-util-eliza';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-chatbot-widget-root',
  templateUrl: './chatbot-widget-root.component.html',
  styleUrls: ['./chatbot-widget-root.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppChatbotWidgetRootComponent {
  @HostBinding('class.basic') public basic = true;

  private readonly fb = inject(FormBuilder);

  private readonly eliza = inject(AppElizaService);

  public readonly messages$ = this.eliza.messages$;

  private readonly nextUserMessage$ = signal<IChatMessage | null>(null);

  public readonly store = inject(Store<IChatbotState>);

  public readonly respond$ = computed(async () => {
    const message = this.nextUserMessage$();
    if (message !== null && !message.bot) {
      const text = message.text;
      const response = await this.eliza.getResponse(text);
      this.botResponse(response.reply);
      if (response.final) {
        this.form.disable();
      }
    }
  });

  public readonly form = this.fb.group({
    message: [''],
  });

  public resetBot() {
    this.eliza.reset();
    this.form.enable();
  }

  public userMessage() {
    const text = this.form.controls.message.value;
    if (text !== null && text !== '') {
      const message: IChatMessage = { bot: false, text };
      this.nextUserMessage$.set(message);
      this.eliza.nextMessage(message);
      this.form.reset();
    }
  }

  public botResponse(text: string) {
    const message: IChatMessage = { bot: true, text };
    this.eliza.nextMessage(message);
  }

  public close(): void {
    this.store.dispatch(chatbotAction.close());
  }

  @HostListener('window:keyup', ['$event'])
  public keyUp(event: KeyboardEvent) {
    if (event.ctrlKey && event.key === 'Enter') {
      this.userMessage();
    }
  }
}
