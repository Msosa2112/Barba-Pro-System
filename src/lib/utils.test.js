import { describe, it, expect } from 'vitest';
import { formatDate } from './utils.js';

describe('formatDate', () => {
  it('returns empty string for falsy inputs', () => {
    expect(formatDate(null)).toBe('');
    expect(formatDate(undefined)).toBe('');
    expect(formatDate('')).toBe('');
    expect(formatDate(0)).toBe('');
    expect(formatDate(false)).toBe('');
  });

  it('formats a valid Date object correctly', () => {
    const date = new Date('2023-10-15T12:00:00Z');
    expect(formatDate(date)).toMatch(/Oct 15, 2023/);
  });

  it('formats a valid date string correctly', () => {
    const dateString = '2023-10-15T12:00:00Z';
    expect(formatDate(dateString)).toMatch(/Oct 15, 2023/);
  });

  it('respects custom formatting options', () => {
    const date = new Date('2023-10-15T12:00:00Z');
    const options = { month: 'long', year: '2-digit' };
    expect(formatDate(date, options)).toMatch(/October 15, 23/);
  });
});
