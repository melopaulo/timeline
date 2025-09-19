import { Component, input } from '@angular/core';
import { TimelineItem, TimelineLane } from '../../interfaces';
import { TimelineItemComponent } from '../item/timeline-item';

@Component({
  selector: 'timeline-lane',
  imports: [TimelineItemComponent],
  templateUrl: './timeline-lane.html',
  styleUrl: './timeline-lane.scss',
})
export class TimelineLaneComponent {
  readonly lane = input.required<TimelineLane>();
  readonly getItemPosition = input.required<
    (item: TimelineItem) => {
      x: number;
      width: number;
    }
  >();

  trackByItemId(index: number, item: TimelineItem): number {
    return item.id;
  }
}
