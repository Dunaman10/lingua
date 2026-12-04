import type { SupportedLanguageCode, Unit } from '@/types/learning';

export const UNITS: Unit[] = [
  {
    id: 'es-unit-1',
    languageCode: 'es',
    order: 1,
    title: 'Greetings & Basics',
    description: 'Say hello, introduce yourself, and use polite everyday words.',
    themeColor: '#58CC02',
    lessonIds: ['es-lesson-1', 'es-lesson-2'],
  },
  {
    id: 'fr-unit-1',
    languageCode: 'fr',
    order: 1,
    title: 'Polite Essentials',
    description: 'Master French greetings, thank-yous, and simple introductions.',
    themeColor: '#1CB0F6',
    lessonIds: ['fr-lesson-1'],
  },
  {
    id: 'ja-unit-1',
    languageCode: 'ja',
    order: 1,
    title: 'First Expressions',
    description: 'Learn polite greetings and how to introduce yourself naturally.',
    themeColor: '#CE82FF',
    lessonIds: ['ja-lesson-1'],
  },
];

export function getUnitsByLanguage(languageCode: SupportedLanguageCode): Unit[] {
  return UNITS.filter((unit) => unit.languageCode === languageCode).sort(
    (a, b) => a.order - b.order
  );
}
