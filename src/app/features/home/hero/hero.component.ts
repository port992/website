import { Component } from '@angular/core';
import { Logo } from '../../../shared/ui/logo/logo';

@Component({
  imports: [Logo],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {}
