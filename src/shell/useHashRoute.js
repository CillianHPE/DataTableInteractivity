import { useSyncExternalStore } from 'react';

const subscribe = (callback) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};

const getPath = () => window.location.hash.replace(/^#/, '') || '/';

export const useHashRoute = () => useSyncExternalStore(subscribe, getPath);
