import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que7 } from './que7';

describe('Que7', () => {
  let component: Que7;
  let fixture: ComponentFixture<Que7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que7]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
