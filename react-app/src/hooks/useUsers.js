import { useMemo } from 'react';
import { getUsers } from '../utils/dataStore';
import { useStoreSync } from './useStoreSync';

export const useUsers = () => {
  const version = useStoreSync();
  return useMemo(() => getUsers(), [version]);
};
