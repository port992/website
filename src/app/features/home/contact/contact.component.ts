import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';

const CONTACT_CATEGORIES = [
  'Start a project',
  'Technical support',
  'Partnership or collaboration',
  'General enquiry',
] as const;

type ContactCategory = (typeof CONTACT_CATEGORIES)[number];
type ContactStep = 'category' | 'message' | 'email' | 'review';

const CONTACT_STEPS: readonly ContactStep[] = ['category', 'message', 'email', 'review'];

@Component({
  selector: 'app-contact',
  imports: [],
  styleUrl: './contact.component.scss',
  templateUrl: './contact.component.html',
})
export class Contact {
  private readonly injector = inject(Injector);
  private readonly stepHeading = viewChild.required<ElementRef<HTMLHeadingElement>>('stepHeading');

  protected readonly maxChars = 1000;
  protected readonly categories = CONTACT_CATEGORIES;
  protected readonly stepTitles: Record<ContactStep, string> = {
    category: 'What would you like to discuss?',
    message: 'Tell us a little more.',
    email: 'Where can we reach you?',
    review: 'Review your enquiry.',
  };

  protected readonly step = signal<ContactStep>('category');
  protected readonly category = signal<ContactCategory | null>(null);
  protected readonly message = signal('');
  protected readonly email = signal('');
  protected readonly emailTouched = signal(false);

  protected readonly stepNumber = computed(() => CONTACT_STEPS.indexOf(this.step()) + 1);
  protected readonly charCount = computed(() => this.message().length);
  protected readonly validEmail = signal(false);

  protected readonly canContinue = computed(() => {
    switch (this.step()) {
      case 'category':
        return this.category() !== null;
      case 'message':
        return this.message().trim().length > 0 && this.charCount() <= this.maxChars;
      case 'email':
        return this.validEmail();
      case 'review':
        return false;
    }
  });

  // Until the transactional integration is protected and enabled, the visitor
  // can explicitly open their own mail client with the draft. No email is sent
  // by the website, and no integration credentials are needed here.
  protected readonly draftLink = computed(() => {
    const subject = this.category() ?? '';
    const body = `${this.message().trim()}\n\nReply email: ${this.email().trim()}`.replace(
      /\r?\n/g,
      '\r\n',
    );
    const query = new URLSearchParams({ subject, body }).toString().replace(/\+/g, '%20');
    return `mailto:hello@port992.net?${query}`;
  });

  protected onMessageInput(event: Event): void {
    this.message.set((event.target as HTMLTextAreaElement).value.slice(0, this.maxChars));
  }

  protected onEmailInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.email.set(input.value);
    this.validEmail.set(
      input.validity.valid &&
        input.value.length <= 254 &&
        input.value.split('@')[1]?.includes('.') === true,
    );
  }

  protected onNext(event: Event): void {
    event.preventDefault();

    if (!this.canContinue()) return;

    const next = CONTACT_STEPS[this.stepNumber()];
    if (next) this.goToStep(next);
  }

  protected onBack(): void {
    const previous = CONTACT_STEPS[this.stepNumber() - 2];
    if (previous) this.goToStep(previous);
  }

  private goToStep(step: ContactStep): void {
    this.step.set(step);
    // Keep keyboard and screen-reader users oriented after replacing a field.
    afterNextRender(() => this.stepHeading().nativeElement.focus(), { injector: this.injector });
  }
}
