import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que6 } from './que6';

describe('Que6', () => {
  let component: Que6;
  let fixture: ComponentFixture<Que6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que6);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
