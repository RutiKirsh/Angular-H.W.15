import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Board } from './board/board';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Board],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('client');
}
