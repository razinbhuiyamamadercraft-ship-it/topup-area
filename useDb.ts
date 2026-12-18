import { useSyncExternalStore } from 'react';
import { getDb, subscribe } from '../services/store';

export const useDb = () => useSyncExternalStore(subscribe, getDb, getDb);

export function useUser() {
  const db = useDb();
  return db.users.find((u) => u.id === db.sessionUserId) ?? null;
}
