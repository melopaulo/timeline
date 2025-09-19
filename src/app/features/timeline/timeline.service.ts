import { computed, Injectable, signal } from '@angular/core';
import {
  TimelineConfig,
  TimelineItem,
  TimelineLane,
  TimelineViewport,
} from './interfaces';
import { TimelineUtils } from './timeline.utils';

@Injectable({
  providedIn: 'root',
})
export class TimelineService {
  private readonly _items = signal<TimelineItem[]>([]);
  private readonly _config = signal<TimelineConfig>({
    startDate: new Date(),
    endDate: new Date(),
    pixelsPerDay: 20,
    itemMinWidth: 100,
  });
  private readonly _viewport = signal<TimelineViewport>({
    startDate: new Date(),
    endDate: new Date(),
    zoomLevel: 1,
  });

  readonly items = this._items.asReadonly();
  readonly config = this._config.asReadonly();
  readonly viewport = this._viewport.asReadonly();

  readonly lanes = computed(() => {
    return this.assignLanes(this._items());
  });

  readonly dateRange = computed(() => {
    return TimelineUtils.getDateRange(this._items());
  });

  readonly totalWidth = computed(() => {
    const range = this.dateRange();
    const totalDays = TimelineUtils.daysBetween(range.min, range.max);
    return totalDays * this._config().pixelsPerDay * this._viewport().zoomLevel;
  });

  constructor() {}

  loadItems(items: TimelineItem[]): void {
    this._items.set([...items]);

    if (items.length > 0) {
      const range = TimelineUtils.getDateRange(items);
      this.updateViewport({
        startDate: range.min,
        endDate: range.max,
        zoomLevel: this._viewport().zoomLevel,
      });
    }
  }

  updateConfig(config: Partial<TimelineConfig>): void {
    this._config.update((current) => ({ ...current, ...config }));
  }

  updateViewport(viewport: Partial<TimelineViewport>): void {
    this._viewport.update((current) => ({ ...current, ...viewport }));
  }

  addItem(item: TimelineItem): void {
    this._items.update((items) => [...items, item]);
  }

  updateItem(updatedItem: TimelineItem): void {
    this._items.update((items) =>
      items.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  }

  removeItem(itemId: number): void {
    this._items.update((items) => items.filter((item) => item.id !== itemId));
  }

  getItemPosition(item: TimelineItem): { x: number; width: number } {
    const config = this._config();
    const viewport = this._viewport();

    const x = TimelineUtils.calculateItemX(
      item.start,
      viewport.startDate,
      config.pixelsPerDay * viewport.zoomLevel
    );

    const width = TimelineUtils.calculateItemWidth(
      item.start,
      item.end,
      config.pixelsPerDay * viewport.zoomLevel,
      config.itemMinWidth
    );

    return { x, width };
  }

  getItemAtPosition(x: number, y: number): TimelineItem | null {
    const config = this._config();
    const laneIndex = Math.floor(y / 64);
    const lanes = this.lanes();

    if (laneIndex < 0 || laneIndex >= lanes.length) {
      return null;
    }

    const lane = lanes[laneIndex];

    for (const item of lane.items) {
      const position = this.getItemPosition(item);
      if (x >= position.x && x <= position.x + position.width) {
        return item;
      }
    }

    return null;
  }

  private assignLanes(items: TimelineItem[]): TimelineLane[] {
    const sortedItems = [...items].sort(
      (a, b) =>
        TimelineUtils.parseDate(a.start).getTime() -
        TimelineUtils.parseDate(b.start).getTime()
    );

    const lanes: TimelineLane[] = [];
    let laneIdCounter = 0;

    const assignItemToLane = (item: TimelineItem): void => {
      for (const lane of lanes) {
        const lastItem = lane.items[lane.items.length - 1];
        const lastItemEnd = TimelineUtils.parseDate(lastItem.end);
        const currentItemStart = TimelineUtils.parseDate(item.start);

        if (lastItemEnd < currentItemStart) {
          lane.items.push(item);
          return;
        }
      }

      lanes.push({
        id: laneIdCounter++,
        items: [item],
      });
    };

    sortedItems.forEach(assignItemToLane);
    return lanes;
  }
}
