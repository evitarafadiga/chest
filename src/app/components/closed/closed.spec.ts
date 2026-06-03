import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Closed } from './closed';

describe('Closed', () => {
  let component: Closed;
  let fixture: ComponentFixture<Closed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Closed],
    }).compileComponents();

    fixture = TestBed.createComponent(Closed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
