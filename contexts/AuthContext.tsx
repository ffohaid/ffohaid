import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Household, HouseholdMember } from '../types';
import { householdService } from '../services/household';
import { StorageService } from '../services/storage';
import { MOCK_MATERIALS } from '../services/mockData';

export type UserRole = 'main' | 'sub' | 'buyer';

export interface User {
  id: string;
  phone: string;
  homeId: string;
  role: UserRole;
  language: string;
  displayName?: string;
}

interface AuthContextType {
  user: User | null;
  household: Household | null;
  isLoading: boolean;
  login: (phone: string, otp: string, language: string) => Promise<void>;
  logout: () => Promise<void>;
  updateLanguage: (language: string) => Promise<void>;
  createHousehold: (name: string) => Promise<void>;
  joinHousehold: (inviteCode: string) => Promise<void>;
  refreshHousehold: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [household, setHousehold] = useState<Household | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (user?.homeId) {
      loadHousehold(user.homeId);
    }
  }, [user?.homeId]);

  const loadUser = async () => {
    try {
      const userJson = await AsyncStorage.getItem('user');
      if (userJson) {
        setUser(JSON.parse(userJson));
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadHousehold = async (homeId: string) => {
    try {
      const hh = await StorageService.getHousehold(homeId);
      setHousehold(hh);
    } catch (error) {
      console.error('Failed to load household:', error);
    }
  };

  const login = async (phone: string, otp: string, language: string) => {
    const userId = `user_${Date.now()}`;
    const newUser: User = {
      id: userId,
      phone,
      homeId: '',
      role: 'main',
      language,
    };
    
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    await StorageService.saveMaterials(MOCK_MATERIALS);
    setUser(newUser);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
    setHousehold(null);
  };

  const updateLanguage = async (language: string) => {
    if (user) {
      const updatedUser = { ...user, language };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      if (household) {
        const member = household.members.find(m => m.id === user.id);
        if (member) {
          member.language = language;
          await StorageService.saveHousehold(household);
          setHousehold({ ...household });
        }
      }
    }
  };

  const createHousehold = async (name: string) => {
    if (!user) throw new Error('User not logged in');
    
    const member: HouseholdMember = {
      id: user.id,
      phone: user.phone,
      displayName: user.displayName,
      role: 'main',
      language: user.language,
    };
    
    const hh = await householdService.createHousehold(name, member);
    const updatedUser = { ...user, homeId: hh.id };
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setHousehold(hh);
  };

  const joinHousehold = async (inviteCode: string) => {
    if (!user) throw new Error('User not logged in');
    
    const member: HouseholdMember = {
      id: user.id,
      phone: user.phone,
      displayName: user.displayName,
      role: 'sub',
      language: user.language,
    };
    
    const hh = await householdService.joinHousehold(inviteCode, member);
    if (!hh) throw new Error('Invalid invite code');
    
    const updatedUser = { ...user, homeId: hh.id, role: member.role };
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setHousehold(hh);
  };

  const refreshHousehold = async () => {
    if (user?.homeId) {
      await loadHousehold(user.homeId);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      household,
      isLoading, 
      login, 
      logout, 
      updateLanguage,
      createHousehold,
      joinHousehold,
      refreshHousehold,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
