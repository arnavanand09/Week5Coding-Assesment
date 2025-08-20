import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que10 } from './que10';

describe('Que10', () => {
  let component: Que10;
  let fixture: ComponentFixture<Que10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que10]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que10);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
