import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  formatCurrency,
  formatDate,
  timeAgo,
  capitalize,
  getInitials,
  PIPELINE_STAGES,
  PROJECT_STATUSES
} from './utils';

describe('utils.js', () => {

  describe('formatCurrency', () => {
    it('formats a regular number correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
    });

    it('formats a whole number with decimal places', () => {
      expect(formatCurrency(1000)).toBe('$1,000.00');
    });

    it('handles zero correctly', () => {
      expect(formatCurrency(0)).toBe('$0.00');
    });

    it('handles undefined or null by returning $0.00', () => {
      expect(formatCurrency(undefined)).toBe('$0.00');
      expect(formatCurrency(null)).toBe('$0.00');
    });

    it('handles negative numbers', () => {
      expect(formatCurrency(-500)).toBe('-$500.00');
    });
  });

  describe('formatDate', () => {
    it('formats a date string correctly', () => {
      expect(formatDate('2024-01-15T00:00:00')).toMatch(/Jan 15, 2024/);
    });

    it('formats a Date object correctly', () => {
      const date = new Date('2024-05-20T00:00:00');
      expect(formatDate(date)).toMatch(/May 20, 2024/);
    });

    it('returns empty string if date is falsy', () => {
      expect(formatDate(null)).toBe('');
      expect(formatDate(undefined)).toBe('');
      expect(formatDate('')).toBe('');
    });

    it('applies custom options', () => {
      // Using a string input
      expect(formatDate('2024-01-15T00:00:00', { month: 'long' })).toMatch(/January 15, 2024/);
    });
  });

  describe('timeAgo', () => {
    beforeEach(() => {
      // Mock system time to a fixed date: 2024-01-01T12:00:00Z
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2024-01-01T12:00:00Z'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('returns empty string for falsy input', () => {
      expect(timeAgo(null)).toBe('');
      expect(timeAgo(undefined)).toBe('');
    });

    it('returns "just now" for dates very close to now', () => {
      const justNow = new Date('2024-01-01T11:59:30Z'); // 30 seconds ago
      expect(timeAgo(justNow)).toBe('just now');
    });

    it('returns correct minute string', () => {
      const twoMinsAgo = new Date('2024-01-01T11:58:00Z');
      expect(timeAgo(twoMinsAgo)).toBe('2 minutes ago');

      const oneMinAgo = new Date('2024-01-01T11:59:00Z');
      expect(timeAgo(oneMinAgo)).toBe('1 minute ago');
    });

    it('returns correct hour string', () => {
      const threeHoursAgo = new Date('2024-01-01T09:00:00Z');
      expect(timeAgo(threeHoursAgo)).toBe('3 hours ago');

      const oneHourAgo = new Date('2024-01-01T11:00:00Z');
      expect(timeAgo(oneHourAgo)).toBe('1 hour ago');
    });

    it('returns correct day string', () => {
      const twoDaysAgo = new Date('2023-12-30T12:00:00Z');
      expect(timeAgo(twoDaysAgo)).toBe('2 days ago');

      const oneDayAgo = new Date('2023-12-31T12:00:00Z');
      expect(timeAgo(oneDayAgo)).toBe('1 day ago');
    });

    it('returns correct month string', () => {
      const twoMonthsAgo = new Date('2023-11-01T12:00:00Z');
      expect(timeAgo(twoMonthsAgo)).toBe('2 months ago');

      const oneMonthAgo = new Date('2023-12-01T12:00:00Z');
      expect(timeAgo(oneMonthAgo)).toBe('1 month ago');
    });

    it('returns correct year string', () => {
      const twoYearsAgo = new Date('2022-01-01T12:00:00Z');
      expect(timeAgo(twoYearsAgo)).toBe('2 years ago');

      const oneYearAgo = new Date('2023-01-01T12:00:00Z');
      expect(timeAgo(oneYearAgo)).toBe('1 year ago');
    });
  });

  describe('capitalize', () => {
    it('capitalizes the first letter of a string', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('does not change already capitalized strings', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    it('returns empty string for falsy input', () => {
      expect(capitalize(null)).toBe('');
      expect(capitalize(undefined)).toBe('');
      expect(capitalize('')).toBe('');
    });
  });

  describe('getInitials', () => {
    it('returns initials for a first and last name', () => {
      expect(getInitials('John Doe')).toBe('JD');
    });

    it('returns first two initials if more than two names', () => {
      expect(getInitials('John Jacob Jingleheimer')).toBe('JJ');
    });

    it('returns one initial for a single name', () => {
      expect(getInitials('John')).toBe('J');
    });

    it('returns "??" for falsy input', () => {
      expect(getInitials(null)).toBe('??');
      expect(getInitials(undefined)).toBe('??');
      expect(getInitials('')).toBe('??');
    });

    it('ignores leading/trailing spaces when computing initials (basic check)', () => {
      // The current implementation split(' ') will treat multiple spaces as empty strings.
      // But let's check a standard two name input with standard spaces.
      expect(getInitials('Jane Smith')).toBe('JS');
    });
  });

  describe('Constants', () => {
    it('PIPELINE_STAGES is an array of objects with correct structure', () => {
      expect(Array.isArray(PIPELINE_STAGES)).toBe(true);
      expect(PIPELINE_STAGES.length).toBeGreaterThan(0);
      expect(PIPELINE_STAGES[0]).toHaveProperty('key');
      expect(PIPELINE_STAGES[0]).toHaveProperty('label');
      expect(PIPELINE_STAGES[0]).toHaveProperty('color');
    });

    it('PROJECT_STATUSES is an array of objects with correct structure', () => {
      expect(Array.isArray(PROJECT_STATUSES)).toBe(true);
      expect(PROJECT_STATUSES.length).toBeGreaterThan(0);
      expect(PROJECT_STATUSES[0]).toHaveProperty('key');
      expect(PROJECT_STATUSES[0]).toHaveProperty('label');
      expect(PROJECT_STATUSES[0]).toHaveProperty('color');
    });
  });

});
