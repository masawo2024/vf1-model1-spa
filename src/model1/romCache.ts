/**
 * Browser-local IndexedDB cache for user-supplied VF1 ROM ZIP archives.
 * Stores the archive strictly inside the user's own browser storage (never uploaded)
 * so subsequent visits launch automatically without re-dragging the ZIP.
 */

export interface CachedRomEntry {
  name: string;
  buffer: ArrayBuffer;
  savedAt: number;
}

const DB_NAME = 'vf1-model1-rom-cache';
const DB_VERSION = 1;
const STORE_NAME = 'rom';
const ACTIVE_KEY = 'active';

function openRomDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadCachedRom(): Promise<CachedRomEntry | null> {
  const db = await openRomDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(ACTIVE_KEY);
      req.onsuccess = () => {
        const val = req.result as Partial<CachedRomEntry> | undefined;
        if (val && typeof val.name === 'string' && val.buffer instanceof ArrayBuffer && val.buffer.byteLength > 0) {
          resolve({
            name: val.name,
            buffer: val.buffer,
            savedAt: typeof val.savedAt === 'number' ? val.savedAt : Date.now(),
          });
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function saveCachedRom(name: string, buffer: ArrayBuffer): Promise<boolean> {
  const db = await openRomDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const entry: CachedRomEntry = {
        name,
        buffer,
        savedAt: Date.now(),
      };
      tx.objectStore(STORE_NAME).put(entry, ACTIVE_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
      tx.onabort = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

export async function clearCachedRom(): Promise<void> {
  const db = await openRomDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(ACTIVE_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
