import { writable } from 'svelte/store';
import { storage } from '../storage';

const STORAGE_KEY = 'oi-startpage:settings';

export interface Settings {
  /** 状态栏/签名区域展示的自定义签名文案 */
  signature: string;
  /** 倒数日模块的标题，如 "NOIP 2026" */
  countdownLabel: string;
  /** 倒数日目标日期，ISO 8601（YYYY-MM-DD） */
  countdownTarget: string;
}

const defaultSettings: Settings = {
  signature: '// stay sharp, keep hacking.',
  countdownLabel: 'NOIP 2026',
  countdownTarget: '2026-11-14',
};

function createSettingsStore() {
  const { subscribe, set, update } = writable<Settings>(defaultSettings);

  async function init(): Promise<void> {
    const saved = await storage.get<Settings>(STORAGE_KEY);
    if (saved) set({ ...defaultSettings, ...saved });
  }

  async function patch(partial: Partial<Settings>): Promise<void> {
    update((current) => {
      const next = { ...current, ...partial };
      void storage.set(STORAGE_KEY, next);
      return next;
    });
  }

  return { subscribe, init, patch };
}

export const settings = createSettingsStore();
