import { LanguageCode, TranslatedText } from '../types';

const MOCK_TRANSLATIONS: { [key: string]: TranslatedText } = {
  'Please get fresh ones': {
    en: 'Please get fresh ones',
    ar: 'يرجى الحصول على طازجة',
    hi: 'कृपया ताज़ा लें',
    si: 'කරුණාකර නැවුම් ඒවා ගන්න',
    sw: 'Tafadhali pata safi',
    am: 'እባክዎን ፍሬሽ ያግኙ',
    fil: 'Kumuha ng sariwa',
  },
  'Organic if available': {
    en: 'Organic if available',
    ar: 'عضوي إذا كان متاحًا',
    hi: 'उपलब्ध होने पर जैविक',
    si: 'ලබා ගත හැකි නම් ජෛවික',
    sw: 'Organic ikipatikana',
    am: 'ኦርጋኒክ ከተገኘ',
    fil: 'Organiko kung available',
  },
};

class TranslationService {
  async translateText(text: string, targetLanguage: LanguageCode): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const cached = MOCK_TRANSLATIONS[text];
    if (cached) {
      return cached[targetLanguage];
    }
    
    return `[${targetLanguage}] ${text}`;
  }

  async translateToAll(text: string): Promise<TranslatedText> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const cached = MOCK_TRANSLATIONS[text];
    if (cached) {
      return cached;
    }
    
    return {
      en: text,
      ar: `[ar] ${text}`,
      hi: `[hi] ${text}`,
      si: `[si] ${text}`,
      sw: `[sw] ${text}`,
      am: `[am] ${text}`,
      fil: `[fil] ${text}`,
    };
  }

  addMockTranslation(text: string, translations: TranslatedText) {
    MOCK_TRANSLATIONS[text] = translations;
  }
}

export const translationService = new TranslationService();
