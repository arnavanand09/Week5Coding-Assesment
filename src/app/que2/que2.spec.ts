import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que2 } from './que2';

describe('Que2', () => {
  let component: Que2;
  let fixture: ComponentFixture<Que2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
