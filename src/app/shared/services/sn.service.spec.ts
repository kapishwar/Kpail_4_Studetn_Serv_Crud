import { TestBed } from '@angular/core/testing';

import { SNService } from './sn.service';

describe('SNService', () => {
  let service: SNService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SNService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
