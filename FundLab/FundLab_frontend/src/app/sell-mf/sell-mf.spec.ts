import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SellMF } from './sell-mf';

describe('SellMF', () => {
  let component: SellMF;
  let fixture: ComponentFixture<SellMF>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SellMF]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SellMF);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
