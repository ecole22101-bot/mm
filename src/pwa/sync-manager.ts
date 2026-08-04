import { getPendingSyncItems, updateSyncItemStatus } from '../offline/sync.queue';

export class SyncManager {
  private static isSyncing = false;
  private static listeners: Array<(status: 'idle' | 'syncing' | 'success' | 'error', count: number) => void> = [];

  public static subscribe(listener: (status: 'idle' | 'syncing' | 'success' | 'error', count: number) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private static notify(status: 'idle' | 'syncing' | 'success' | 'error', count: number) {
    this.listeners.forEach((l) => l(status, count));
  }

  public static async processSyncQueue(): Promise<{ syncedCount: number; errorsCount: number }> {
    if (this.isSyncing) return { syncedCount: 0, errorsCount: 0 };
    if (!navigator.onLine) {
      this.notify('idle', 0);
      return { syncedCount: 0, errorsCount: 0 };
    }

    const pending = await getPendingSyncItems();
    if (pending.length === 0) {
      this.notify('idle', 0);
      return { syncedCount: 0, errorsCount: 0 };
    }

    this.isSyncing = true;
    this.notify('syncing', pending.length);

    let syncedCount = 0;
    let errorsCount = 0;

    for (const item of pending) {
      try {
        await updateSyncItemStatus(item.id!, 'SENDING');
        
        // Simulate network API transmission delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Mock API call simulation
        console.log(`[PWA SyncManager] Successfully synced ${item.type} (ID: ${item.id}) to API Server`);
        await updateSyncItemStatus(item.id!, 'SUCCESS');
        syncedCount++;
      } catch (err: any) {
        console.error(`[PWA SyncManager] Failed to sync item ${item.id}`, err);
        await updateSyncItemStatus(item.id!, 'FAILED', err?.message || 'Network sync error');
        errorsCount++;
      }
    }

    this.isSyncing = false;
    if (syncedCount > 0) {
      this.notify('success', syncedCount);
      setTimeout(() => {
        this.notify('idle', 0);
      }, 4000);
    } else {
      this.notify('error', errorsCount);
    }

    return { syncedCount, errorsCount };
  }

  public static initAutoSync() {
    window.addEventListener('online', () => {
      console.log('[PWA SyncManager] Network connection restored. Triggering auto-sync...');
      this.processSyncQueue();
    });
  }
}
