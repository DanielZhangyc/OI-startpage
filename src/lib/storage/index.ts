/**
 * 存储适配层：优先使用 chrome.storage.local（扩展环境，跨设备不同步但持久化在本地）。
 * `npm run dev` 时页面运行在普通浏览器标签里、没有 chrome.storage API，
 * 此时降级为 localStorage，保证本地开发预览可用。
 */

interface StorageAdapter {
  get<T>(key: string): Promise<T | undefined>;
  set<T>(key: string, value: T): Promise<void>;
}

function hasChromeStorage(): boolean {
  return typeof chrome !== 'undefined' && !!chrome.storage?.local;
}

const chromeAdapter: StorageAdapter = {
  async get<T>(key: string): Promise<T | undefined> {
    const result = await chrome.storage.local.get(key);
    return result[key] as T | undefined;
  },
  async set<T>(key: string, value: T): Promise<void> {
    await chrome.storage.local.set({ [key]: value });
  },
};

const localStorageAdapter: StorageAdapter = {
  async get<T>(key: string): Promise<T | undefined> {
    const raw = localStorage.getItem(key);
    if (raw === null) return undefined;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return undefined;
    }
  },
  async set<T>(key: string, value: T): Promise<void> {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

export const storage: StorageAdapter = hasChromeStorage() ? chromeAdapter : localStorageAdapter;
