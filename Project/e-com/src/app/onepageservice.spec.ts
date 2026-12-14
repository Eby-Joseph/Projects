import { TestBed } from '@angular/core/testing';
import { Onepageservice } from './onepageservice';

describe('Onepageservice', () => {
  let service: Onepageservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Onepageservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
