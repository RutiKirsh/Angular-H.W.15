import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpServiceBase } from './http-service.base';
import { TaskModel } from '../models/task-model';

@Injectable({
  providedIn: 'root',
})
export class TaskHttpService extends HttpServiceBase{
  private readonly url = 'http://localhost:3030/api/task';

  getTask$(): Observable<TaskModel>{
    return this.get$<TaskModel>(this.url);
  }
}
