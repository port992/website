import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/ui/header/header';
import { Footer } from './shared/ui/footer/footer';
import { TelegramContact } from './shared/ui/telegram-contact/telegram-contact';

@Component({
  imports: [RouterOutlet, Header, Footer, TelegramContact],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly telegramContactUrl = 'https://t.me/port992_net';
}
