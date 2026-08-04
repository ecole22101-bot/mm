import { useState, useEffect } from 'react';
import { SyncManager } from '../../../pwa/sync-manager';
import { getPendingSyncItems } from '../../../offline/sync.queue';

export function useOfflineSync(isOnline: boolean) {
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [lastSyncedCount, setLastSyncedCount] = useState<number>(0);

  const checkPending = async () => {
    const items = await getPendingSyncItems();
    setPendingCount(items.length);
  };

  useEffect(() => {
    checkPending();
    const unsubscribe = SyncManager.subscribe((status, count) => {
      setSyncState(status);
      if (status === 'success') {
        setLastSyncedCount(count);
      }
      checkPending();
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isOnline && pendingCount > 0) {
      SyncManager.processSyncQueue();
    }
  }, [isOnline, pendingCount]);

  const triggerManualSync = async () => {
    if (!isOnline) return;
    await SyncManager.processSyncQueue();
    await checkPending();
  };

  return {
    syncState,
    pendingCount,
    lastSyncedCount,
    triggerManualSync,
    checkPending,
  };
}
