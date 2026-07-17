import { useMemo } from 'react';
import { getProducts, getAdminProducts } from '../utils/dataStore';
import { useStoreSync } from './useStoreSync';

export const useProducts = () => {
  const version = useStoreSync();
  return useMemo(() => getProducts(), [version]);
};

export const useAdminProducts = () => {
  const version = useStoreSync();
  return useMemo(() => getAdminProducts(), [version]);
};
