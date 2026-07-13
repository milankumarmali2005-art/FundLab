import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Folios } from './folios';

describe('Folios', () => {
  let component: Folios;
  let fixture: ComponentFixture<Folios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Folios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Folios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
