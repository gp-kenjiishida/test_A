import { useState, useCallback, useRef } from 'react';
import { getItem, setItem } from '../storage/index.js';

/**
 * Hook to sync state with localStorage via the namespaced storage wrapper.
 * @param {string} key - The storage key (without namespace prefix).
 * @param {*} initialValue - Default value if nothing is stored.
 * @returns {[*, Function, boolean]} - [value, setValue, storageError]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    return getItem(key, initialValue);
  });

  const [hasStorageError, setHasStorageError] = useState(false);

  // ref で最新値を追跡することで、useCallback の deps から storedValue を除外し
  // setValue の参照が毎レンダーで変わることによる無限ループを防ぐ
  const storedValueRef = useRef(storedValue);
  storedValueRef.current = storedValue;

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValueRef.current) : value;
        setStoredValue(valueToStore);
        const success = setItem(key, valueToStore);
        setHasStorageError(!success);
      } catch {
        setHasStorageError(true);
      }
    },
    [key]
  );

  return [storedValue, setValue, hasStorageError];
}
