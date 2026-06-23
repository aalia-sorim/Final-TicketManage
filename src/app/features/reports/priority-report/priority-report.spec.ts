import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriorityReport } from './priority-report';

describe('PriorityReport', () => {
  let component: PriorityReport;
  let fixture: ComponentFixture<PriorityReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriorityReport],
    }).compileComponents();

    fixture = TestBed.createComponent(PriorityReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
