import { STORAGE_KEYS } from '../constants/app.constants';

export const setStorageItem = <T>(key: string, value: T): void => {
  try {
    const serializedValue = JSON.stringify(value);
    localStorage.setItem(key, serializedValue);
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getStorageItem = <T>(key: string, defaultValue?: T): T | null => {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue || null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue || null;
  }
};

export const removeStorageItem = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};

export const clearStorage = (): void => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

export const isStorageAvailable = (): boolean => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};

// Specific storage functions for the app
export const saveUserPreferences = (preferences: any): void => {
  setStorageItem(STORAGE_KEYS.USER_PREFERENCES, preferences);
};

export const getUserPreferences = (): any => {
  return getStorageItem(STORAGE_KEYS.USER_PREFERENCES, {});
};

export const saveFilters = (filters: any): void => {
  setStorageItem(STORAGE_KEYS.FILTERS, filters);
};

export const getFilters = (): any => {
  return getStorageItem(STORAGE_KEYS.FILTERS, {});
};

export const saveTheme = (theme: string): void => {
  setStorageItem(STORAGE_KEYS.THEME, theme);
};

export const getTheme = (): string => {
  return getStorageItem(STORAGE_KEYS.THEME, 'light') as string;
};
