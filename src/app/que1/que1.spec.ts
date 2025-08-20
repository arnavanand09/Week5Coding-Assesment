import { ComponentFixture, TestBed } from '@angular/core/testing';

import { que1 } from './que1';

describe('que1', () => {
  let component: que1;
  let fixture: ComponentFixture<que1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [que1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(que1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
