import { describe, it, expect } from 'vitest';
import { getInitials } from './utils';

describe('getInitials', () => {
  it('returns "??" for falsy values', () => {
    expect(getInitials(null)).toBe('??');
    expect(getInitials(undefined)).toBe('??');
    expect(getInitials('')).toBe('??');
    expect(getInitials(false)).toBe('??');
  });

  it('handles single word names correctly', () => {
    expect(getInitials('John')).toBe('J');
    expect(getInitials('alice')).toBe('A');
  });

  it('handles two word names correctly', () => {
    expect(getInitials('John Doe')).toBe('JD');
    expect(getInitials('alice smith')).toBe('AS');
  });

  it('handles names with more than two words by taking the first two initials', () => {
    expect(getInitials('John Doe Smith')).toBe('JD');
    expect(getInitials('Mary Jane Watson')).toBe('MJ');
  });

  it('ignores extra spaces between words', () => {
    expect(getInitials('John   Doe')).toBe('JD');
    expect(getInitials('  Alice  ')).toBe('A');
  });
});
