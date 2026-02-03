import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { TaskModel } from '../models/task-model';

@Component({
  selector: 'app-task',
  imports: [CommonModule, MatCardModule],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task {
  @Input() task!: TaskModel;

}
