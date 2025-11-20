export type LanguageCode = 'en' | 'ar' | 'hi' | 'si' | 'sw' | 'am' | 'fil';

export interface TranslatedText {
  en: string;
  ar: string;
  hi: string;
  si: string;
  sw: string;
  am: string;
  fil: string;
}

export interface Material {
  id: string;
  name: TranslatedText;
  category: string;
  image?: string;
  units: Unit[];
  isFavorite?: boolean;
  tags?: string[];
}

export interface Unit {
  id: string;
  name: TranslatedText;
  symbol: string;
}

export interface ListItem {
  materialId: string;
  quantity: number;
  unitId: string;
  customNote?: string;
  translatedNote?: string;
}

export type ListStatus = 'new' | 'in_progress' | 'purchased';

export interface ShoppingList {
  id: string;
  name: string;
  homeId: string;
  creatorId: string;
  creatorName?: string;
  items: ListItem[];
  status: ListStatus;
  recipientIds: string[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface HouseholdMember {
  id: string;
  phone: string;
  displayName?: string;
  role: 'main' | 'sub' | 'buyer';
  language: string;
}

export interface Household {
  id: string;
  name: string;
  inviteCode: string;
  qrCode?: string;
  members: HouseholdMember[];
  createdAt: string;
}

export interface UserPreferences {
  userId: string;
  favoriteMaterialIds: string[];
  materialTags: { [materialId: string]: string[] };
}

export interface Category {
  id: string;
  name: TranslatedText;
  icon?: string;
}
