import type { Language, SupportedLanguageCode } from '@/types/learning';

export const LANGUAGES: Language[] = [
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    difficulty: 'beginner',
    description: 'Start with everyday greetings, café orders, and simple conversations.',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    difficulty: 'beginner',
    description: 'Learn polite essentials, pronunciation basics, and daily phrases.',
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    difficulty: 'beginner',
    description: 'Practice foundational greetings, introductions, and polite expressions.',
  },
];

export function getLanguageByCode(code: SupportedLanguageCode): Language | undefined {
  return LANGUAGES.find((language) => language.code === code);
}
