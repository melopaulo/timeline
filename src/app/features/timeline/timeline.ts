import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TimelineContainerComponent } from './container';
import { timelineItems } from './data/timeline-items.data';

@Component({
  selector: 'app-timeline',
  imports: [TimelineContainerComponent],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineComponent {
  protected readonly items = signal(timelineItems);
}
