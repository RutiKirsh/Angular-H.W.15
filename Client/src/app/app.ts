import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
// import { Board } from './board/board';
import { Raffle } from './raffle/raffle';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Raffle/*Board*/],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('client');
}
