import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';

import { AppChatbotEliza } from '../charbot-eliza-base/chatbot-eliza.base';

@Component({
  selector: 'app-chatbot-root',
  templateUrl: './chatbot-root.component.html',
  styleUrls: ['./chatbot-root.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppChatbotRootComponent extends AppChatbotEliza {
  @HostListener('window:keyup', ['$event'])
  public keyUp(event: KeyboardEvent) {
    if (event.ctrlKey && event.key === 'Enter') {
      this.userMessage();
    }
  }
}
