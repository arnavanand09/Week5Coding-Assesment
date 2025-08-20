import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que3 } from './que3';

describe('Que3', () => {
  let component: Que3;
  let fixture: ComponentFixture<Que3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
