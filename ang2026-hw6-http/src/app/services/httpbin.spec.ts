import { TestBed } from '@angular/core/testing';
import { Httpbin } from './httpbin';

describe('Httpbin', () => {
  let service: Httpbin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Httpbin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
