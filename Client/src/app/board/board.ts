import { TaskModel } from './../models/task-model';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { interval, switchMap, take } from 'rxjs';
import { TaskHttpService } from '../services/task-http-service';
import { Task } from '../task/task';


@Component({
  selector: 'app-board',
  imports: [CommonModule, Task],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board implements OnInit {
  private taskService = inject(TaskHttpService);
  
  tasks = signal<TaskModel[]>([]);
  completed = signal(false);
  ngOnInit() {
    interval(6000).pipe(
      take(5),
      switchMap(() => this.taskService.getTask$())
    ).subscribe({
      next: (task) => {
        if(!task) return;
        console.log('task from server:', task);
        this.tasks.update(tasks => [...tasks, task]);
      },
      complete: () => {
        this.completed.set(true)
      },
    }
    )
  }
}
