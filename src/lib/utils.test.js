import { describe, it, expect } from 'vitest';
import { capitalize } from './utils.js';

describe('capitalize', () => {
  it('capitalizes the first letter of a lowercase word', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
  });

  it('returns the same string if the first letter is already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
    expect(capitalize('React')).toBe('React');
  });

  it('handles empty strings', () => {
    expect(capitalize('')).toBe('');
  });

  it('handles falsy values (null, undefined)', () => {
    expect(capitalize(null)).toBe('');
    expect(capitalize(undefined)).toBe('');
  });

  it('capitalizes single character strings', () => {
    expect(capitalize('a')).toBe('A');
    expect(capitalize('A')).toBe('A');
    expect(capitalize('z')).toBe('Z');
  });

  it('does not modify strings starting with non-alphabetical characters', () => {
    expect(capitalize('123')).toBe('123');
    expect(capitalize('!hello')).toBe('!hello');
    expect(capitalize(' hello')).toBe(' hello');
  });

  it('does not modify the rest of the string', () => {
    expect(capitalize('hELLO')).toBe('HELLO');
    expect(capitalize('javascript is fun')).toBe('Javascript is fun');
  });
});
