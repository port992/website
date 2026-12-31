import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  styleUrl: './contact.component.scss',
  templateUrl: './contact.component.html',
})
export class Contact {
  protected readonly maxChars = 1000;
  protected readonly charCount = signal(0);

  protected onInput(event: Event): void {
    this.charCount.set((event.target as HTMLTextAreaElement).value.length);
  }

  protected onSubmit(): void {
    // EmailJS / SMTP integration is wired later — this is the design only for now.
  }
}
