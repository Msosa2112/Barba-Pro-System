import { describe, it, expect, beforeEach } from 'vitest';
import { useEstimatorStore } from './useEstimatorStore';

describe('useEstimatorStore - addToReceipt', () => {
  beforeEach(() => {
    // Reset state before each test
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'k-style',
        size: '5',
        linearFeet: '0',
      },
      prices: [],
      receiptItems: [],
    });
  });

  it('should not add item if linearFeet is 0', () => {
    const store = useEstimatorStore.getState();
    store.addToReceipt();
    expect(useEstimatorStore.getState().receiptItems.length).toBe(0);
  });

  it('should use exact match price from catalog', () => {
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'k-style',
        size: '5',
        linearFeet: '10',
      },
      prices: [
        { item_name: '5in K-Style Gutter', unit_price: 15.00 },
        { item_name: 'Other Item', unit_price: 10.00 }
      ]
    });

    useEstimatorStore.getState().addToReceipt();

    const receiptItems = useEstimatorStore.getState().receiptItems;
    expect(receiptItems.length).toBe(1);
    expect(receiptItems[0].price).toBe(150.00); // 10 LF * 15.00
    expect(receiptItems[0].details).toBe('10 LF @ 15.00/ft');
  });

  it('should use fallback category match if exact match not found', () => {
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'k-style',
        size: '5',
        linearFeet: '10',
      },
      prices: [
        { item_name: 'Generic Gutter', category: 'Gutters', unit_price: 14.00 },
        { item_name: 'Other Item', category: 'Roofing', unit_price: 10.00 }
      ]
    });

    useEstimatorStore.getState().addToReceipt();

    const receiptItems = useEstimatorStore.getState().receiptItems;
    expect(receiptItems.length).toBe(1);
    expect(receiptItems[0].price).toBe(140.00); // 10 LF * 14.00
    expect(receiptItems[0].details).toBe('10 LF @ 14.00/ft');
  });

  it('should use default price (12.50) if no matching item found in catalog', () => {
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'half-round',
        size: '6',
        linearFeet: '10',
      },
      prices: [] // Empty catalog
    });

    useEstimatorStore.getState().addToReceipt();

    const receiptItems = useEstimatorStore.getState().receiptItems;
    expect(receiptItems.length).toBe(1);
    expect(receiptItems[0].price).toBe(125.00); // 10 LF * 12.50
    expect(receiptItems[0].details).toBe('10 LF @ 12.50/ft');
    expect(receiptItems[0].name).toContain('6" Half-Round');
  });

  it('should prepend the new item to the receiptItems list', () => {
    useEstimatorStore.setState({
      gutterConfig: {
        profile: 'k-style',
        size: '5',
        linearFeet: '10',
      },
      receiptItems: [
        { id: 1, name: 'Labor', price: 100 }
      ]
    });

    useEstimatorStore.getState().addToReceipt();

    const receiptItems = useEstimatorStore.getState().receiptItems;
    expect(receiptItems.length).toBe(2);
    expect(receiptItems[0].name).toContain('Gutter Run');
    expect(receiptItems[1].id).toBe(1);
  });
});
