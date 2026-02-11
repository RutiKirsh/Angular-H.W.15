import { Injectable } from '@angular/core';
import { WebSocketService } from './web-socket-service'
import { filter, map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RaffleService {

  constructor(private ws: WebSocketService) {}

  connect() {
    this.ws.connect('ws://localhost:3030');
  }

  start() {
    this.ws.send({ topic: 'raffle' });
  }

  stop() {
    this.ws.send({ topic: 'stop' });
  }

  numbers$(): Observable<number> {
    return this.ws.listen<any>().pipe(
      filter(msg => msg.topic === 'raffle'),
      map(msg => msg.data.number)
    );
  }
}