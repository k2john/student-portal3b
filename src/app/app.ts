import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toast } from './core/toast/toast';
import {
  trigger,
  transition,
  style,
  animate
} from '@angular/animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Toast],
  animations: [
    trigger('routeAnimation', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ],
  template: `
    <div [@routeAnimation]>
      <router-outlet></router-outlet>
    </div>

    <app-toast></app-toast>
  `
})
export class App {}
