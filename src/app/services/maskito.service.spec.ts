import { TestBed } from '@angular/core/testing';
import { MaskitoService } from './maskito.service';

describe('MaskitoService', () => {
  let service: MaskitoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MaskitoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
