import { Household, HouseholdMember } from '../types';
import { StorageService } from './storage';

class HouseholdService {
  generateInviteCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  generateQRCode(inviteCode: string): string {
    return `selal://join/${inviteCode}`;
  }

  async createHousehold(name: string, mainUser: HouseholdMember): Promise<Household> {
    const inviteCode = this.generateInviteCode();
    const household: Household = {
      id: `home_${Date.now()}`,
      name,
      inviteCode,
      qrCode: this.generateQRCode(inviteCode),
      members: [mainUser],
      createdAt: new Date().toISOString(),
    };

    await StorageService.saveHousehold(household);
    return household;
  }

  async joinHousehold(inviteCode: string, member: HouseholdMember): Promise<Household | null> {
    const household = await StorageService.findHouseholdByInviteCode(inviteCode);
    if (!household) {
      return null;
    }

    const existingMember = household.members.find(m => m.phone === member.phone);
    if (existingMember) {
      return household;
    }

    household.members.push(member);
    await StorageService.saveHousehold(household);
    return household;
  }

  async removeMember(householdId: string, memberId: string): Promise<void> {
    const household = await StorageService.getHousehold(householdId);
    if (!household) {
      throw new Error('Household not found');
    }

    household.members = household.members.filter(m => m.id !== memberId);
    await StorageService.saveHousehold(household);
  }

  async updateMemberRole(
    householdId: string,
    memberId: string,
    newRole: 'main' | 'sub' | 'buyer'
  ): Promise<void> {
    const household = await StorageService.getHousehold(householdId);
    if (!household) {
      throw new Error('Household not found');
    }

    const member = household.members.find(m => m.id === memberId);
    if (member) {
      member.role = newRole;
      await StorageService.saveHousehold(household);
    }
  }
}

export const householdService = new HouseholdService();
