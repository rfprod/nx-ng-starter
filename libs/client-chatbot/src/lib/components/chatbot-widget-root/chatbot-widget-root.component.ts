import { ChangeDetectionStrategy, Component, HostBinding, HostListener, inject } from '@angular/core';
import { chatbotAction, IChatbotState } from '@app/client-store-chatbot';
import { Store } from '@ngrx/store';

import { AppChatbotEliza } from '../charbot-eliza-base/chatbot-eliza.base';

@Component({
  selector: 'app-chatbot-widget-root',
  templateUrl: './chatbot-widget-root.component.html',
  styleUrls: ['./chatbot-widget-root.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppChatbotWidgetRootComponent extends AppChatbotEliza {
  @HostBinding('class.basic') public basic = true;

  public readonly store = inject(Store<IChatbotState>);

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
