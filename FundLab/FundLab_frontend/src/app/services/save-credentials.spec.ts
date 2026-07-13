import { TestBed } from '@angular/core/testing';

import { SaveCredentials } from './save-credentials';

describe('SaveCredentials', () => {
  let service: SaveCredentials;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaveCredentials);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
