import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingList, Material, Household } from '../types';

const KEYS = {
  LISTS: 'shopping_lists',
  MATERIALS: 'materials',
  HOUSEHOLDS: 'households',
  FAVORITES: 'favorites',
};

export const StorageService = {
  async getLists(): Promise<ShoppingList[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.LISTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get lists:', error);
      return [];
    }
  },

  async saveList(list: ShoppingList): Promise<void> {
    try {
      const lists = await this.getLists();
      const index = lists.findIndex(l => l.id === list.id);
      if (index >= 0) {
        lists[index] = list;
      } else {
        lists.push(list);
      }
      await AsyncStorage.setItem(KEYS.LISTS, JSON.stringify(lists));
    } catch (error) {
      console.error('Failed to save list:', error);
      throw error;
    }
  },

  async deleteList(listId: string): Promise<void> {
    try {
      const lists = await this.getLists();
      const filtered = lists.filter(l => l.id !== listId);
      await AsyncStorage.setItem(KEYS.LISTS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete list:', error);
      throw error;
    }
  },

  async getMaterials(): Promise<Material[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.MATERIALS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get materials:', error);
      return [];
    }
  },

  async saveMaterials(materials: Material[]): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.MATERIALS, JSON.stringify(materials));
    } catch (error) {
      console.error('Failed to save materials:', error);
      throw error;
    }
  },

  async getHousehold(homeId: string): Promise<Household | null> {
    try {
      const data = await AsyncStorage.getItem(KEYS.HOUSEHOLDS);
      const households: Household[] = data ? JSON.parse(data) : [];
      return households.find(h => h.id === homeId) || null;
    } catch (error) {
      console.error('Failed to get household:', error);
      return null;
    }
  },

  async saveHousehold(household: Household): Promise<void> {
    try {
      const data = await AsyncStorage.getItem(KEYS.HOUSEHOLDS);
      const households: Household[] = data ? JSON.parse(data) : [];
      const index = households.findIndex(h => h.id === household.id);
      if (index >= 0) {
        households[index] = household;
      } else {
        households.push(household);
      }
      await AsyncStorage.setItem(KEYS.HOUSEHOLDS, JSON.stringify(households));
    } catch (error) {
      console.error('Failed to save household:', error);
      throw error;
    }
  },

  async getFavorites(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get favorites:', error);
      return [];
    }
  },

  async toggleFavorite(materialId: string): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const index = favorites.indexOf(materialId);
      if (index >= 0) {
        favorites.splice(index, 1);
      } else {
        favorites.push(materialId);
      }
      await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      throw error;
    }
  },
};
