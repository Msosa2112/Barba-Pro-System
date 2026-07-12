import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { timeAgo } from './utils';

describe('timeAgo', () => {
  beforeEach(() => {
    // Mock the current system time to be deterministic
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-01-01T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return empty string if no date is provided', () => {
    expect(timeAgo()).toBe('');
    expect(timeAgo(null)).toBe('');
    expect(timeAgo('')).toBe('');
  });

  it('should return "just now" for times less than a minute ago', () => {
    const thirtySecondsAgo = new Date('2024-01-01T11:59:30.000Z');
    expect(timeAgo(thirtySecondsAgo)).toBe('just now');
    expect(timeAgo(thirtySecondsAgo.toISOString())).toBe('just now');
  });

  it('should format minutes correctly (singular and plural)', () => {
    const oneMinuteAgo = new Date('2024-01-01T11:59:00.000Z');
    expect(timeAgo(oneMinuteAgo)).toBe('1 minute ago');

    const fiveMinutesAgo = new Date('2024-01-01T11:55:00.000Z');
    expect(timeAgo(fiveMinutesAgo)).toBe('5 minutes ago');
  });

  it('should format hours correctly (singular and plural)', () => {
    const oneHourAgo = new Date('2024-01-01T11:00:00.000Z');
    expect(timeAgo(oneHourAgo)).toBe('1 hour ago');

    const threeHoursAgo = new Date('2024-01-01T09:00:00.000Z');
    expect(timeAgo(threeHoursAgo)).toBe('3 hours ago');
  });

  it('should format days correctly (singular and plural)', () => {
    const oneDayAgo = new Date('2023-12-31T12:00:00.000Z');
    expect(timeAgo(oneDayAgo)).toBe('1 day ago');

    const fourDaysAgo = new Date('2023-12-28T12:00:00.000Z');
    expect(timeAgo(fourDaysAgo)).toBe('4 days ago');
  });

  it('should format weeks correctly (singular and plural)', () => {
    const oneWeekAgo = new Date('2023-12-25T12:00:00.000Z');
    expect(timeAgo(oneWeekAgo)).toBe('1 week ago');

    const threeWeeksAgo = new Date('2023-12-11T12:00:00.000Z');
    expect(timeAgo(threeWeeksAgo)).toBe('3 weeks ago');
  });

  it('should format months correctly (singular and plural)', () => {
    // 30 days is exactly 1 month in the interval logic: 2592000 seconds
    const oneMonthAgo = new Date(new Date('2024-01-01T12:00:00.000Z').getTime() - 2592000 * 1000);
    expect(timeAgo(oneMonthAgo)).toBe('1 month ago');

    const twoMonthsAgo = new Date(new Date('2024-01-01T12:00:00.000Z').getTime() - 2 * 2592000 * 1000);
    expect(timeAgo(twoMonthsAgo)).toBe('2 months ago');
  });

  it('should format years correctly (singular and plural)', () => {
    // 365 days is exactly 1 year in the interval logic: 31536000 seconds
    const oneYearAgo = new Date(new Date('2024-01-01T12:00:00.000Z').getTime() - 31536000 * 1000);
    expect(timeAgo(oneYearAgo)).toBe('1 year ago');

    const fiveYearsAgo = new Date(new Date('2024-01-01T12:00:00.000Z').getTime() - 5 * 31536000 * 1000);
    expect(timeAgo(fiveYearsAgo)).toBe('5 years ago');
  });
});
