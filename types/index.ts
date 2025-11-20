export interface Material {
  id: string;
  name: {
    en: string;
    ar: string;
    hi: string;
    si: string;
    sw: string;
    am: string;
    fil: string;
  };
  category: string;
  image?: string;
  units: Unit[];
}

export interface Unit {
  id: string;
  name: {
    en: string;
    ar: string;
    hi: string;
    si: string;
    sw: string;
    am: string;
    fil: string;
  };
  symbol: string;
}

export interface ListItem {
  materialId: string;
  quantity: number;
  unitId: string;
  customNote?: string;
  translatedNote?: string;
}

export interface ShoppingList {
  id: string;
  name: string;
  homeId: string;
  creatorId: string;
  items: ListItem[];
  status: 'new' | 'in_progress' | 'purchased';
  recipientIds: string[];
  createdAt: string;
  updatedAt: string;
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
  members: HouseholdMember[];
  createdAt: string;
}
