import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WebSocketService {
  private socket!: WebSocket;
  private stream$ = new Subject<any>();

  connect(url: string) {
    this.socket = new WebSocket(url);

    this.socket.onmessage = event => {
      this.stream$.next(JSON.parse(event.data));
    };
  }

  listen<T>(): Observable<T> {
    return this.stream$.asObservable();
  }

  send(data: any) {
    this.socket.send(JSON.stringify(data));
  }

  close() {
    this.socket.close();
  }
}