import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-service-icon-button',
  imports: [],
  styleUrl: './service-icon-button.component.scss',
  templateUrl: './service-icon-button.component.html',
})
export class ServiceIconButton {
  readonly icon = input.required<'code' | 'padlock' | 'servers'>();
  readonly flipped = input(false);
  readonly label = input('');

  readonly toggled = output<void>();

  protected readonly ariaLabel = computed(
    () =>
      (this.flipped() ? 'Show offerings for ' : 'Show technologies for ') +
      this.label(),
  );
}
