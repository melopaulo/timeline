
import { Component, input } from '@angular/core';

@Component({
  selector: 'timeline-controls',
  imports: [],
  templateUrl: './timeline-controls.html',
  styleUrl: './timeline-controls.scss',
})
export class TimelineControlsComponent {
  readonly totalItems = input<number>(0);
  readonly totalLanes = input<number>(0);
  readonly startDate = input<Date>(new Date());
  readonly endDate = input<Date>(new Date());

  formatDateRange(start: Date, end: Date): string {
    const startStr = start.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const endStr = end.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    return `${startStr} - ${endStr}`;
  }
}
