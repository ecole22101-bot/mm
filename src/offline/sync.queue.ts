import { db, SyncQueueItem } from './database';

export async function addToSyncQueue(
  type: SyncQueueItem['type'],
  data: any
): Promise<number> {
  const item: SyncQueueItem = {
    type,
    data,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };
  const id = await db.sync_queue.add(item);
  return id;
}

export async function getPendingSyncItems(): Promise<SyncQueueItem[]> {
  return await db.sync_queue.where('status').equals('PENDING').toArray();
}

export async function updateSyncItemStatus(
  id: number,
  status: SyncQueueItem['status'],
  error?: string
) {
  if (status === 'SUCCESS') {
    // Delete successfully synced item to clear local queue cache
    await db.sync_queue.delete(id);
  } else {
    await db.sync_queue.update(id, { status, error });
  }
}

export async function clearAllSyncQueue() {
  await db.sync_queue.clear();
}
