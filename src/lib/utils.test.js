import { describe, it, expect } from 'vitest';
import { formatCurrency } from './utils';

describe('formatCurrency', () => {
  it('formats positive integers correctly', () => {
    expect(formatCurrency(100)).toBe('$100.00');
    expect(formatCurrency(1000)).toBe('$1,000.00');
    expect(formatCurrency(1234567)).toBe('$1,234,567.00');
  });

  it('formats positive decimals correctly', () => {
    expect(formatCurrency(100.5)).toBe('$100.50');
    expect(formatCurrency(1234.56)).toBe('$1,234.56');
    expect(formatCurrency(1234.567)).toBe('$1,234.57'); // rounds up
  });

  it('formats negative numbers correctly', () => {
    expect(formatCurrency(-100)).toBe('-$100.00');
    expect(formatCurrency(-1234.56)).toBe('-$1,234.56');
  });

  it('handles zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('handles falsy values by returning $0.00', () => {
    expect(formatCurrency(null)).toBe('$0.00');
    expect(formatCurrency(undefined)).toBe('$0.00');
    expect(formatCurrency(false)).toBe('$0.00');
    expect(formatCurrency('')).toBe('$0.00');
  });

  it('handles string representations of numbers', () => {
    expect(formatCurrency('100')).toBe('$100.00');
    expect(formatCurrency('1234.56')).toBe('$1,234.56');
  });
});
