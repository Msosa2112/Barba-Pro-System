import { describe, it, expect, beforeEach } from 'vitest';
import { useEstimatorStore } from './useEstimatorStore';

describe('useEstimatorStore Numpad Logic (appendDigit)', () => {
  beforeEach(() => {
    // Reset the store state before each test
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'k-style',
        size: '5',
        linearFeet: '0',
      },
    });
  });

  it('replaces initial 0 with the digit if digit is not a decimal', () => {
    const { appendDigit } = useEstimatorStore.getState();
    appendDigit('5');
    expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('5');
  });

  it('appends a decimal point to initial 0 correctly', () => {
    const { appendDigit } = useEstimatorStore.getState();
    appendDigit('.');
    expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('0.');
  });

  it('concatenates multiple digits correctly', () => {
    const { appendDigit } = useEstimatorStore.getState();
    appendDigit('1');
    appendDigit('2');
    appendDigit('3');
    expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('123');
  });

  it('prevents multiple decimals', () => {
    const { appendDigit } = useEstimatorStore.getState();
    appendDigit('1');
    appendDigit('.');
    appendDigit('5');
    appendDigit('.'); // This should be ignored
    appendDigit('2');
    expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('1.52');
  });

  it('allows a decimal to be appended to a non-zero number', () => {
    const { appendDigit } = useEstimatorStore.getState();
    appendDigit('4');
    appendDigit('.');
    expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('4.');
  });
});
