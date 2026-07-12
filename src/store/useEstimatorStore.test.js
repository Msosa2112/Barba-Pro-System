import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useEstimatorStore } from './useEstimatorStore';
import { supabase } from '../lib/supabase';

// Mock the supabase client
vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn()
    }))
  }
}));

describe('useEstimatorStore', () => {
  const initialState = useEstimatorStore.getState();

  beforeEach(() => {
    // Reset the store to its initial state before each test
    useEstimatorStore.setState(initialState, true);
    vi.clearAllMocks();
  });

  describe('Initial State', () => {
    it('should have correct default state', () => {
      const state = useEstimatorStore.getState();
      expect(state.activeCategory).toBeNull();
      expect(state.prices).toEqual([]);
      expect(state.loadingPrices).toBe(false);
      expect(state.gutterConfig).toEqual({
        profile: 'k-style',
        size: '5',
        linearFeet: '0',
      });
      expect(state.receiptItems).toHaveLength(1);
      expect(state.receiptItems[0].name).toBe('Labor (Install)');
    });
  });

  describe('Basic Actions', () => {
    it('setActiveCategory updates activeCategory', () => {
      useEstimatorStore.getState().setActiveCategory('Gutters');
      expect(useEstimatorStore.getState().activeCategory).toBe('Gutters');
    });

    it('setGutterProfile updates gutter profile', () => {
      useEstimatorStore.getState().setGutterProfile('half-round');
      expect(useEstimatorStore.getState().gutterConfig.profile).toBe('half-round');
      expect(useEstimatorStore.getState().gutterConfig.size).toBe('5'); // Remains same
    });

    it('setGutterSize updates gutter size', () => {
      useEstimatorStore.getState().setGutterSize('6');
      expect(useEstimatorStore.getState().gutterConfig.size).toBe('6');
      expect(useEstimatorStore.getState().gutterConfig.profile).toBe('k-style'); // Remains same
    });
  });

  describe('Numpad Logic', () => {
    it('appendDigit replaces initial 0 with new digit', () => {
      useEstimatorStore.getState().appendDigit('5');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('5');
    });

    it('appendDigit appends digit to existing digits', () => {
      useEstimatorStore.getState().appendDigit('5');
      useEstimatorStore.getState().appendDigit('0');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('50');
    });

    it('appendDigit allows one decimal point', () => {
      useEstimatorStore.getState().appendDigit('5');
      useEstimatorStore.getState().appendDigit('.');
      useEstimatorStore.getState().appendDigit('5');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('5.5');
    });

    it('appendDigit allows starting with decimal point', () => {
      useEstimatorStore.getState().appendDigit('.');
      useEstimatorStore.getState().appendDigit('5');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('0.5');
    });

    it('appendDigit prevents multiple decimal points', () => {
      useEstimatorStore.getState().appendDigit('5');
      useEstimatorStore.getState().appendDigit('.');
      useEstimatorStore.getState().appendDigit('5');
      useEstimatorStore.getState().appendDigit('.');
      useEstimatorStore.getState().appendDigit('0');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('5.50');
    });

    it('clearDigits resets linearFeet to 0', () => {
      useEstimatorStore.getState().appendDigit('1');
      useEstimatorStore.getState().appendDigit('0');
      useEstimatorStore.getState().appendDigit('0');
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('100');

      useEstimatorStore.getState().clearDigits();
      expect(useEstimatorStore.getState().gutterConfig.linearFeet).toBe('0');
    });
  });

  describe('Receipt Logic', () => {
    it('addToReceipt does nothing if linearFeet is 0', () => {
      const initialReceiptLength = useEstimatorStore.getState().receiptItems.length;
      useEstimatorStore.getState().addToReceipt();
      expect(useEstimatorStore.getState().receiptItems.length).toBe(initialReceiptLength);
    });

    it('addToReceipt adds item using fallback price if no catalog match', () => {
      useEstimatorStore.getState().appendDigit('1');
      useEstimatorStore.getState().appendDigit('0'); // 10 LF
      useEstimatorStore.getState().setGutterSize('5');
      useEstimatorStore.getState().setGutterProfile('k-style');

      const initialReceiptLength = useEstimatorStore.getState().receiptItems.length;
      useEstimatorStore.getState().addToReceipt();

      const items = useEstimatorStore.getState().receiptItems;
      expect(items.length).toBe(initialReceiptLength + 1);

      const addedItem = items[0]; // added to top
      expect(addedItem.name).toBe('Gutter Run (5" K-Style)');
      expect(addedItem.details).toBe('10 LF @ $12.50/ft');
      expect(addedItem.price).toBe(125); // 10 * 12.50
    });

    it('addToReceipt adds item using catalog price if match found', () => {
      // Setup some mock prices in the store directly
      useEstimatorStore.setState({
        prices: [
          { category: 'Gutters', item_name: '6in Half-Round Gutter', unit_price: 20.00 }
        ]
      });

      useEstimatorStore.getState().appendDigit('2');
      useEstimatorStore.getState().appendDigit('0'); // 20 LF
      useEstimatorStore.getState().setGutterSize('6');
      useEstimatorStore.getState().setGutterProfile('half-round');

      useEstimatorStore.getState().addToReceipt();

      const addedItem = useEstimatorStore.getState().receiptItems[0];
      expect(addedItem.name).toBe('Gutter Run (6" Half-Round)');
      expect(addedItem.details).toBe('20 LF @ $20.00/ft');
      expect(addedItem.price).toBe(400); // 20 * 20.00
    });

    it('calculateTotal calculates correct total including default labor', () => {
      // Default state has 1 labor item for 845.00
      expect(useEstimatorStore.getState().calculateTotal()).toBe(845.00);

      useEstimatorStore.getState().appendDigit('1');
      useEstimatorStore.getState().appendDigit('0'); // 10 LF
      useEstimatorStore.getState().addToReceipt(); // Fallback price 12.50 * 10 = 125.00

      expect(useEstimatorStore.getState().calculateTotal()).toBe(845.00 + 125.00);
    });
  });

  describe('Async Actions', () => {
    it('fetchPrices updates state on success', async () => {
      const mockData = [{ id: 1, item_name: 'Test Gutter' }];

      // Mock supabase.from().select() to resolve with mockData
      supabase.from.mockReturnValueOnce({
        select: vi.fn().mockResolvedValueOnce({ data: mockData, error: null })
      });

      const promise = useEstimatorStore.getState().fetchPrices();

      // Should set loading to true immediately
      expect(useEstimatorStore.getState().loadingPrices).toBe(true);

      await promise;

      // Should update state after resolution
      expect(useEstimatorStore.getState().loadingPrices).toBe(false);
      expect(useEstimatorStore.getState().prices).toEqual(mockData);
    });

    it('fetchPrices updates state on error', async () => {
      const mockError = new Error('Database error');

      // Mock supabase.from().select() to resolve with an error
      supabase.from.mockReturnValueOnce({
        select: vi.fn().mockResolvedValueOnce({ data: null, error: mockError })
      });

      // We might need to mock console.error to avoid spam in test output
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      const promise = useEstimatorStore.getState().fetchPrices();

      expect(useEstimatorStore.getState().loadingPrices).toBe(true);

      await promise;

      expect(useEstimatorStore.getState().loadingPrices).toBe(false);
      expect(useEstimatorStore.getState().prices).toEqual([]); // Still empty
      expect(consoleSpy).toHaveBeenCalledWith('Error fetching prices', mockError);

      consoleSpy.mockRestore();
    });
  });
});
