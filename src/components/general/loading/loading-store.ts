import { useSyncExternalStore } from 'react';

let pending = 0;
const listeners = new Set<() => void>();

function update(change: number) {
  pending += change;
  listeners.forEach(listener => listener());
}

export async function trackLoading<T>(promise: Promise<T>) {
  update(1);
  try {
    return await promise;
  } finally {
    update(-1);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useIsLoading() {
  return useSyncExternalStore(
    subscribe,
    () => pending > 0,
    () => false
  );
}
