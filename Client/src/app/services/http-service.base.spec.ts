import { TestBed } from '@angular/core/testing';

import { HttpServiceBase } from '../http-service.base';

describe('HttpServiceBase', () => {
  let service: HttpServiceBase;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpServiceBase);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
