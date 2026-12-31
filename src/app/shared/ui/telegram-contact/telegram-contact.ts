import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-telegram-contact',
  templateUrl: './telegram-contact.html',
  styleUrl: './telegram-contact.scss',
})
export class TelegramContact {
  readonly url = input('');

  protected readonly contactUrl = computed(() => {
    try {
      const url = new URL(this.url());
      if (
        url.protocol !== 'https:' ||
        url.host !== 't.me' ||
        url.username ||
        url.password ||
        url.pathname === '/'
      ) {
        return null;
      }
      return url.href;
    } catch {
      return null;
    }
  });
}
