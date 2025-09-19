import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import {
  TimelineControlsComponent,
  TimelineLaneComponent,
} from '../components';
import { TimelineItem } from '../interfaces';
import { TimelineService } from '../timeline.service';
import { TimelineUtils } from '../timeline.utils';

@Component({
  selector: 'timeline-container',
  imports: [TimelineControlsComponent, TimelineLaneComponent],
  templateUrl: './timeline-container.html',
  styleUrl: './timeline-container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineContainerComponent {
  timelineService = inject(TimelineService);

  readonly items = input<TimelineItem[]>([]);
  readonly autoLoad = input<boolean>(true);

  readonly timelineViewport =
    viewChild.required<ElementRef<HTMLDivElement>>('timelineViewport');

  readonly isLoading = signal(false);

  readonly gridLines = computed(() => {
    const config = this.timelineService.config();
    const viewport = this.timelineService.viewport();
    const dateRange = this.timelineService.dateRange();

    const lines: { position: number; label: string }[] = [];
    const pixelsPerDay = config.pixelsPerDay * viewport.zoomLevel;

    const startDate = dateRange.min;
    const endDate = dateRange.max;
    const totalDays = TimelineUtils.daysBetween(startDate, endDate);

    for (let day = 0; day <= totalDays; day += 7) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + day);

      lines.push({
        position: day * pixelsPerDay,
        label: TimelineUtils.formatDate(currentDate),
      });
    }

    return lines;
  });

  ngOnInit(): void {
    if (this.autoLoad() && this.items().length > 0) {
      this.loadItems(this.items());
    }
  }

  async loadItems(items: TimelineItem[]): Promise<void> {
    this.isLoading.set(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      this.timelineService.loadItems(items);
    } finally {
      this.isLoading.set(false);
    }
  }

  getItemPosition(item: TimelineItem): { x: number; width: number } {
    return this.timelineService.getItemPosition(item);
  }

  trackByLaneId(index: number, lane: any): number {
    return lane.id;
  }

  trackByIndex(index: number): number {
    return index;
  }
}
