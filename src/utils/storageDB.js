/**
 * CineVerse IndexedDB Storage Utility
 * 
 * Stores large binary assets (video files) in IndexedDB since they are too large
 * for localStorage (which has a ~5-10MB limit). Poster/backdrop images use Base64
 * data URLs stored in localStorage via the movie metadata, but video files can be
 * hundreds of megabytes and must use IndexedDB's blob storage.
 * 
 * Database: "CineVerseDB"
 * Object Store: "videoAssets" — keyed by movie ID
 */

const DB_NAME = 'CineVerseDB';
const DB_VERSION = 1;
const VIDEO_STORE = 'videoAssets';

/**
 * Open (or create) the IndexedDB database.
 * @returns {Promise<IDBDatabase>}
 */
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(VIDEO_STORE)) {
        db.createObjectStore(VIDEO_STORE, { keyPath: 'movieId' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Store a video File/Blob in IndexedDB, keyed by the movie's unique ID.
 * @param {string} movieId - Unique movie identifier
 * @param {File|Blob} file - The video file blob
 * @param {string} fileName - Original file name for display
 * @param {string} mimeType - MIME type string (e.g. "video/mp4")
 * @returns {Promise<void>}
 */
export async function saveVideoBlob(movieId, file, fileName, mimeType) {
  const db = await openDB();
  const ext = (fileName || file?.name || '').split('.').pop().toLowerCase();
  const resolvedMime = mimeType || file?.type || (ext === 'mkv' ? 'video/x-matroska' : 'video/mp4');

  // Wrap blob with explicit MIME type if missing or generic
  const blobToSave = (file && file.type) ? file : new Blob([file], { type: resolvedMime });

  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readwrite');
    const store = tx.objectStore(VIDEO_STORE);
    store.put({
      movieId,
      blob: blobToSave,
      fileName: fileName || file?.name || (ext === 'mkv' ? 'video.mkv' : 'video.mp4'),
      mimeType: resolvedMime,
      savedAt: Date.now()
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Retrieve a video blob from IndexedDB and return a fresh Object URL.
 * @param {string} movieId - Unique movie identifier
 * @returns {Promise<{url: string, fileName: string, mimeType: string} | null>}
 */
export async function getVideoUrl(movieId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE, 'readonly');
      const store = tx.objectStore(VIDEO_STORE);
      const request = store.get(movieId);
      request.onsuccess = () => {
        const record = request.result;
        if (record && record.blob) {
          const ext = (record.fileName || '').split('.').pop().toLowerCase();
          const mime = record.mimeType || (ext === 'mkv' ? 'video/x-matroska' : 'video/mp4');
          const blobWithMime = record.blob.type ? record.blob : new Blob([record.blob], { type: mime });
          const url = URL.createObjectURL(blobWithMime);
          resolve({
            url,
            fileName: record.fileName,
            mimeType: mime
          });
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch {
    return null;
  }
}

/**
 * Delete a video blob from IndexedDB.
 * @param {string} movieId - Unique movie identifier
 * @returns {Promise<void>}
 */
export async function deleteVideoBlob(movieId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE, 'readwrite');
      const store = tx.objectStore(VIDEO_STORE);
      store.delete(movieId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Silently ignore deletion errors
  }
}

/**
 * Check if a video blob exists in IndexedDB for a given movie.
 * @param {string} movieId
 * @returns {Promise<boolean>}
 */
export async function hasVideoBlob(movieId) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(VIDEO_STORE, 'readonly');
      const store = tx.objectStore(VIDEO_STORE);
      const request = store.count(movieId);
      request.onsuccess = () => resolve(request.result > 0);
      request.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}
