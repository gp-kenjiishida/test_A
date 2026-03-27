const NAMESPACE = 'steamjp';
const SCHEMA_VERSION = 1;

function getKey(key) {
  return `${NAMESPACE}:${key}`;
}

export function getItem(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(getKey(key));
    if (raw === null) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(getKey(key), JSON.stringify(value));
    return true;
  } catch (e) {
    if (e instanceof Error && e.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded');
    }
    return false;
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(getKey(key));
  } catch {
    // Silently ignore errors in removeItem
  }
}

export function clearAll() {
  try {
    const keysToRemove = Object.keys(localStorage).filter(
      (k) => k.startsWith(NAMESPACE + ':')
    );
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Silently ignore errors in clearAll
  }
}

export function getSchemaVersion() {
  return getItem('schemaVersion', 0);
}

export function initStorage() {
  const version = getSchemaVersion();
  if (version < SCHEMA_VERSION) {
    // Migration: v0 -> v1 (initial setup)
    setItem('schemaVersion', SCHEMA_VERSION);
  }
}
