import { useMemo } from 'react';
import { getOrders } from '../utils/dataStore';
import { useStoreSync } from './useStoreSync';

export const useOrders = () => {
  const version = useStoreSync();
  return useMemo(() => getOrders(), [version]);
};
