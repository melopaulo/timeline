import { TimelineItem } from './interfaces';

export class TimelineUtils {
  static parseDate(dateString: string): Date {
    return new Date(dateString + 'T00:00:00');
  }

  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  static daysBetween(start: Date, end: Date): number {
    const diffTime = end.getTime() - start.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  static calculateItemX(
    itemStart: string,
    timelineStart: Date,
    pixelsPerDay: number
  ): number {
    const itemStartDate = this.parseDate(itemStart);
    const daysDiff = this.daysBetween(timelineStart, itemStartDate);
    return daysDiff * pixelsPerDay;
  }

  static calculateItemWidth(
    itemStart: string,
    itemEnd: string,
    pixelsPerDay: number,
    minWidth: number
  ): number {
    const startDate = this.parseDate(itemStart);
    const endDate = this.parseDate(itemEnd);
    const duration = this.daysBetween(startDate, endDate) + 1;
    const calculatedWidth = duration * pixelsPerDay;
    return Math.max(calculatedWidth, minWidth);
  }

  static getDateRange(items: TimelineItem[]): { min: Date; max: Date } {
    if (items.length === 0) {
      const today = new Date();
      return { min: today, max: today };
    }

    let minDate = this.parseDate(items[0].start);
    let maxDate = this.parseDate(items[0].end);

    items.forEach((item) => {
      const startDate = this.parseDate(item.start);
      const endDate = this.parseDate(item.end);

      if (startDate < minDate) minDate = startDate;
      if (endDate > maxDate) maxDate = endDate;
    });

    return { min: minDate, max: maxDate };
  }
}
