import { useEstimatorStore } from './useEstimatorStore';
import { supabase } from '../lib/supabase';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn().mockReturnThis(),
    select: vi.fn()
  }
}));

describe('useEstimatorStore', () => {
  let consoleErrorMock;

  beforeEach(() => {
    // Reset state before each test
    const initialState = useEstimatorStore.getInitialState ? useEstimatorStore.getInitialState() : { prices: [], loadingPrices: false, activeCategory: null, gutterConfig: { profile: 'k-style', size: '5', linearFeet: '0' }, receiptItems: [] };
    useEstimatorStore.setState(initialState, true);

    vi.clearAllMocks();
    consoleErrorMock = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorMock.mockRestore();
  });

  it('should handle fetchPrices error correctly', async () => {
    // Setup mock error response
    const mockError = new Error('Test Error');
    supabase.select.mockResolvedValueOnce({ data: null, error: mockError });

    // Verify initial state
    expect(useEstimatorStore.getState().loadingPrices).toBe(false);

    // Call fetchPrices
    const fetchPromise = useEstimatorStore.getState().fetchPrices();

    // At this exact moment, loadingPrices should be true
    expect(useEstimatorStore.getState().loadingPrices).toBe(true);

    await fetchPromise;

    // After resolving, loadingPrices should be false
    expect(useEstimatorStore.getState().loadingPrices).toBe(false);

    // Verify error was logged
    expect(consoleErrorMock).toHaveBeenCalledWith('Error fetching prices', mockError);

    // Verify prices didn't change
    expect(useEstimatorStore.getState().prices).toEqual([]);
  });
});
