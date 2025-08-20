import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que8 } from './que8';

describe('Que8', () => {
  let component: Que8;
  let fixture: ComponentFixture<Que8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
