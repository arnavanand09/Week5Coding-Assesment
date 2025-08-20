import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Que9 } from './que9';

describe('Que9', () => {
  let component: Que9;
  let fixture: ComponentFixture<Que9>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Que9]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Que9);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
