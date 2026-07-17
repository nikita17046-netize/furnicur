import { useEffect, useState, useCallback } from 'react';

export const useStoreSync = () => {
  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => {
    setVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    window.addEventListener('rannade-data-update', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('rannade-data-update', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return version;
};
