import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export abstract class HttpServiceBase {
  constructor(
    protected http: HttpClient,
  ) { }

  get$<T = string>(url: string): Observable<T> {
    return this.http.get<T>(url);
  }

}
