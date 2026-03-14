// export const STORAGE_KEYS = {
//     NOTIFICATIONS: "notifications",
//     THEME: "theme",  // ← new key for Dark Mode
//   };
  
//   // Example wrapper if you already have it:
//   import AsyncStorage from "@react-native-async-storage/async-storage";
  
//   export const storage = {
//     get: async (key: string) => {
//       const value = await AsyncStorage.getItem(key);
//       return value !== null ? JSON.parse(value) : null;
//     },
//     set: async (key: string, value: any) => {
//       await AsyncStorage.setItem(key, JSON.stringify(value));
//     },
//   };

// lib/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
export const STORAGE_KEYS = {
  NOTIFICATIONS: 'notifications',
  THEME: 'theme', // Dark Mode
};

// Type-safe wrapper
export const storage = {
  // Get a value from AsyncStorage
  get: async (key: string): Promise<any> => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Error getting key "${key}" from AsyncStorage:`, error);
      return null;
    }
  },

  // Save a value to AsyncStorage
  set: async (key: string, value: any): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting key "${key}" in AsyncStorage:`, error);
    }
  },

  // Remove a key from AsyncStorage
  remove: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing key "${key}" from AsyncStorage:`, error);
    }
  },
};