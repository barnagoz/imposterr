export const STORAGE_KEY = "imposterr-store-v1";

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function safeReadLocalStorage(key: string): unknown {
  if (!isBrowser()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export function safeRemoveLocalStorage(key: string): void {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures and keep app usable.
  }
}

