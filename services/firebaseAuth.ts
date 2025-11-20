import AsyncStorage from '@react-native-async-storage/async-storage';

export interface FirebaseUser {
  uid: string;
  phoneNumber: string;
  displayName?: string;
}

class FirebaseAuthService {
  private currentUser: FirebaseUser | null = null;
  private verificationId: string | null = null;
  private mockOTP: string = '123456';

  async sendOTP(phoneNumber: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    this.verificationId = `verify_${Date.now()}`;
    
    console.log(`[Mock Firebase] OTP sent to ${phoneNumber}: ${this.mockOTP}`);
    
    return this.verificationId;
  }

  async verifyOTP(verificationId: string, otp: string): Promise<FirebaseUser> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (verificationId !== this.verificationId) {
      throw new Error('Invalid verification ID');
    }
    
    if (otp !== this.mockOTP) {
      throw new Error('Invalid OTP code');
    }
    
    const user: FirebaseUser = {
      uid: `user_${Date.now()}`,
      phoneNumber: '+1234567890',
    };
    
    this.currentUser = user;
    await AsyncStorage.setItem('firebase_user', JSON.stringify(user));
    
    return user;
  }

  async signOut(): Promise<void> {
    this.currentUser = null;
    await AsyncStorage.removeItem('firebase_user');
  }

  async getCurrentUser(): Promise<FirebaseUser | null> {
    if (this.currentUser) {
      return this.currentUser;
    }
    
    const userJson = await AsyncStorage.getItem('firebase_user');
    if (userJson) {
      this.currentUser = JSON.parse(userJson);
      return this.currentUser;
    }
    
    return null;
  }

  isSignedIn(): boolean {
    return this.currentUser !== null;
  }
}

export const firebaseAuth = new FirebaseAuthService();
