import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingList, Material, Household, UserPreferences } from '../types';

const KEYS = {
  LISTS: 'shopping_lists',
  MATERIALS: 'materials',
  HOUSEHOLDS: 'households',
  USER_PREFS: 'user_preferences',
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

  async getUserPreferences(userId: string): Promise<UserPreferences> {
    try {
      const data = await AsyncStorage.getItem(KEYS.USER_PREFS);
      const allPrefs: { [userId: string]: UserPreferences } = data ? JSON.parse(data) : {};
      return allPrefs[userId] || { userId, favoriteMaterialIds: [], materialTags: {} };
    } catch (error) {
      console.error('Failed to get user preferences:', error);
      return { userId, favoriteMaterialIds: [], materialTags: {} };
    }
  },

  async saveUserPreferences(prefs: UserPreferences): Promise<void> {
    try {
      const data = await AsyncStorage.getItem(KEYS.USER_PREFS);
      const allPrefs: { [userId: string]: UserPreferences } = data ? JSON.parse(data) : {};
      allPrefs[prefs.userId] = prefs;
      await AsyncStorage.setItem(KEYS.USER_PREFS, JSON.stringify(allPrefs));
    } catch (error) {
      console.error('Failed to save user preferences:', error);
      throw error;
    }
  },

  async toggleFavorite(userId: string, materialId: string): Promise<void> {
    try {
      const prefs = await this.getUserPreferences(userId);
      const index = prefs.favoriteMaterialIds.indexOf(materialId);
      if (index >= 0) {
        prefs.favoriteMaterialIds.splice(index, 1);
      } else {
        prefs.favoriteMaterialIds.push(materialId);
      }
      await this.saveUserPreferences(prefs);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      throw error;
    }
  },

  async addTag(userId: string, materialId: string, tag: string): Promise<void> {
    try {
      const prefs = await this.getUserPreferences(userId);
      if (!prefs.materialTags[materialId]) {
        prefs.materialTags[materialId] = [];
      }
      if (!prefs.materialTags[materialId].includes(tag)) {
        prefs.materialTags[materialId].push(tag);
      }
      await this.saveUserPreferences(prefs);
    } catch (error) {
      console.error('Failed to add tag:', error);
      throw error;
    }
  },

  async removeTag(userId: string, materialId: string, tag: string): Promise<void> {
    try {
      const prefs = await this.getUserPreferences(userId);
      if (prefs.materialTags[materialId]) {
        prefs.materialTags[materialId] = prefs.materialTags[materialId].filter(t => t !== tag);
      }
      await this.saveUserPreferences(prefs);
    } catch (error) {
      console.error('Failed to remove tag:', error);
      throw error;
    }
  },

  async findHouseholdByInviteCode(inviteCode: string): Promise<Household | null> {
    try {
      const data = await AsyncStorage.getItem(KEYS.HOUSEHOLDS);
      const households: Household[] = data ? JSON.parse(data) : [];
      return households.find(h => h.inviteCode === inviteCode) || null;
    } catch (error) {
      console.error('Failed to find household by invite code:', error);
      return null;
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch (error) {
      console.error('Failed to clear storage:', error);
      throw error;
    }
  },
};
