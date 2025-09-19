import { Component, input, viewChild } from '@angular/core';
import { TimelineItem } from '../../interfaces';
import { TimelineUtils } from '../../timeline.utils';

@Component({
  selector: 'timeline-item',
  imports: [],
  templateUrl: './timeline-item.html',
  styleUrl: './timeline-item.scss',
})
export class TimelineItemComponent {
  readonly item = input.required<TimelineItem>();
  readonly position = input.required<{
    x: number;
    width: number;
  }>();

  itemElement = viewChild<HTMLDivElement>('itemElement');

  formatDate(dateString: string): string {
    const date = TimelineUtils.parseDate(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
    });
  }
}
