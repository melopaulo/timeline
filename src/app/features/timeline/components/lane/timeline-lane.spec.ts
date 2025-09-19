import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimelineLaneComponent } from './timeline-lane';

describe('TimelineLane', () => {
  let component: TimelineLaneComponent;
  let fixture: ComponentFixture<TimelineLaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimelineLaneComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TimelineLaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
