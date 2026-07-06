import { writable, get } from 'svelte/store';
import { applyTheme, type Base16Scheme } from '../theme/base16';
import { builtinSchemes } from '../theme/schemes';
import { storage } from '../storage';

const STORAGE_KEY = 'oi-startpage:theme';

function findSchemeIndex(schemeName: string | undefined): number {
  if (!schemeName) return 0;
  const index = builtinSchemes.findIndex((s) => s.scheme === schemeName);
  return index === -1 ? 0 : index;
}

function createThemeStore() {
  const { subscribe, set } = writable<Base16Scheme>(builtinSchemes[0]);

  async function init(): Promise<void> {
    const savedName = await storage.get<string>(STORAGE_KEY);
    const scheme = builtinSchemes[findSchemeIndex(savedName)];
    set(scheme);
    applyTheme(scheme);
  }

  async function setScheme(scheme: Base16Scheme): Promise<void> {
    set(scheme);
    applyTheme(scheme);
    await storage.set(STORAGE_KEY, scheme.scheme);
  }

  async function cycleNext(): Promise<void> {
    const current = get({ subscribe });
    const currentIndex = findSchemeIndex(current.scheme);
    const next = builtinSchemes[(currentIndex + 1) % builtinSchemes.length];
    await setScheme(next);
  }

  return { subscribe, init, setScheme, cycleNext };
}

export const theme = createThemeStore();
