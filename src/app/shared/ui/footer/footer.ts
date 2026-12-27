import { Component } from '@angular/core';
import { Logo } from '../logo/logo';
import { DatePipe } from '@angular/common';

@Component({
  imports: [Logo, DatePipe],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  now: number = Date.now()
}
