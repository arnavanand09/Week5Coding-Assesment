import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que4 } from './que4';

describe('Que4', () => {
  let component: Que4;
  let fixture: ComponentFixture<Que4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
