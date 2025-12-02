// LocalStorage utilities for data persistence

export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  
  remove: (key: string): void => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
};

// Storage keys
export const STORAGE_KEYS = {
  APPOINTMENTS: 'cms_appointments',
  ENCOUNTERS: 'cms_encounters',
  BILLING: 'cms_billing',
  PATIENTS: 'cms_patients',
  PROFILE_PHOTO: 'cms_profile_photo',
} as const;
