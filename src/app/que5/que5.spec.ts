import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que5 } from './que5';

describe('Que5', () => {
  let component: Que5;
  let fixture: ComponentFixture<Que5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
