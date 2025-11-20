import { Linking } from 'react-native';
import { ShoppingList, Material, LanguageCode } from '../types';
import { MOCK_MATERIALS } from './mockData';

class SharingService {
  formatListForWhatsApp(
    list: ShoppingList,
    materials: Material[],
    language: LanguageCode = 'en'
  ): string {
    const lines: string[] = [];
    
    lines.push(`*${list.name}*`);
    lines.push('');
    
    list.items.forEach((item, index) => {
      const material = materials.find(m => m.id === item.materialId);
      if (material) {
        const materialName = material.name[language];
        const unit = material.units.find(u => u.id === item.unitId);
        const unitSymbol = unit?.symbol || '';
        
        let line = `${index + 1}. ${materialName} - ${item.quantity}${unitSymbol}`;
        
        if (item.customNote) {
          const note = item.translatedNote || item.customNote;
          line += `\n   _${note}_`;
        }
        
        lines.push(line);
      }
    });
    
    lines.push('');
    lines.push(`_Created via Selal App_`);
    
    return lines.join('\n');
  }

  async shareViaWhatsApp(
    list: ShoppingList,
    language: LanguageCode = 'en',
    phoneNumber?: string
  ): Promise<void> {
    const materials = MOCK_MATERIALS;
    const formattedText = this.formatListForWhatsApp(list, materials, language);
    const encodedText = encodeURIComponent(formattedText);
    
    let url = `whatsapp://send?text=${encodedText}`;
    if (phoneNumber) {
      url = `whatsapp://send?phone=${phoneNumber}&text=${encodedText}`;
    }
    
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      throw new Error('WhatsApp is not installed');
    }
  }

  generateDeepLink(inviteCode: string): string {
    return `selal://join/${inviteCode}`;
  }

  async shareInviteCode(inviteCode: string, householdName: string): Promise<void> {
    const message = `Join my household "${householdName}" on Selal!\n\nInvite Code: ${inviteCode}\n\nOr use this link: ${this.generateDeepLink(inviteCode)}`;
    const encodedText = encodeURIComponent(message);
    const url = `whatsapp://send?text=${encodedText}`;
    
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      throw new Error('WhatsApp is not installed');
    }
  }
}

export const sharingService = new SharingService();
