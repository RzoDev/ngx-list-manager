import { TestBed } from '@angular/core/testing';

import { NgxListManager } from './ngx-list-manager.service';

describe('NgxListManagerService', () => {
  let service: NgxListManager<any>;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxListManager);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
