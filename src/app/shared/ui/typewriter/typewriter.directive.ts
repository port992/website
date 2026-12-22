import { Directive, ElementRef, inject, input, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appTypewriter]',
  standalone: true,
})
export class Typewriter implements OnInit, OnDestroy {
  /** The rotating suffixes (e.g. '--secure'), typed after `prefix` and erased in a loop. */
  readonly words = input.required<string[]>();
  /** Constant text typed once before the first word (e.g. 'engineer '). */
  readonly prefix = input('');
  /** ms per character while typing. */
  readonly typeMs = input(83);
  /** ms per character while backspacing. */
  readonly eraseMs = input(50);
  /** ms to dwell on a word before erasing it. */
  readonly holdMs = input(1400);
  /** Longer dwell applied to the final word. */
  readonly endHoldMs = input(2500);
  /** ms to wait before the loop begins. */
  readonly startDelayMs = input(500);

  private readonly el = inject(ElementRef<HTMLElement>);

  private timer: ReturnType<typeof setTimeout> | undefined;
  private wordIndex = 0;
  private charIndex = 0;

  ngOnInit(): void {
    const view = this.el.nativeElement.ownerDocument.defaultView;
    const reducedMotion =
      typeof view?.matchMedia === 'function' &&
      view.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const words = this.words();
    if (reducedMotion || words.length === 0) {
      this.el.nativeElement.textContent = this.prefix() + (words[0] ?? '');
      return;
    }

    this.schedule(this.startDelayMs(), this.prefix().length ? this.typePrefix : this.typeWord);
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private schedule(delay: number, fn: () => void): void {
    this.clearTimer();
    this.timer = setTimeout(fn, delay);
  }

  private clearTimer(): void {
    if (this.timer !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
  }

  private get word(): string {
    return this.words()[this.wordIndex] ?? '';
  }

  private readonly typePrefix = (): void => {
    this.charIndex += 1;
    this.el.nativeElement.textContent = this.prefix().slice(0, this.charIndex);

    if (this.charIndex < this.prefix().length) {
      this.schedule(this.typeMs(), this.typePrefix);
    } else {
      this.charIndex = 0;
      this.schedule(0, this.typeWord);
    }
  };

  private readonly typeWord = (): void => {
    this.charIndex += 1;
    this.el.nativeElement.textContent = this.prefix() + this.word.slice(0, this.charIndex);

    if (this.charIndex < this.word.length) {
      this.schedule(this.typeMs(), this.typeWord);
    } else {
      const isLast = this.wordIndex >= this.words().length - 1;
      this.schedule(isLast ? this.endHoldMs() : this.holdMs(), this.erase);
    }
  };

  private readonly erase = (): void => {
    this.charIndex -= 1;
    this.el.nativeElement.textContent = this.prefix() + this.word.slice(0, this.charIndex);

    if (this.charIndex > 0) {
      this.schedule(this.eraseMs(), this.erase);
    } else {
      this.wordIndex = (this.wordIndex + 1) % this.words().length;
      this.schedule(0, this.typeWord);
    }
  };
}
