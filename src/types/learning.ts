export type SupportedLanguageCode = 'es' | 'fr' | 'ja';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Language {
  code: SupportedLanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  difficulty: DifficultyLevel;
  description: string;
}

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'phrase'
  | 'greeting'
  | 'number';

export interface VocabularyItem {
  id: string;
  term: string;
  translation: string;
  pronunciation?: string;
  partOfSpeech?: PartOfSpeech;
  exampleSentence?: string;
  exampleTranslation?: string;
}

export interface PhraseItem {
  id: string;
  phrase: string;
  translation: string;
  pronunciation?: string;
  context?: string;
}

export type ActivityType =
  | 'vocabulary'
  | 'listen_repeat'
  | 'ai_conversation'
  | 'quick_quiz';

export interface LessonActivity {
  id: string;
  type: ActivityType;
  title: string;
  instructions: string;
  xpReward: number;
}

/**
 * Prompt configuration used by future audio-based Vision Agent lessons.
 */
export interface AITeacherPrompt {
  persona: string;
  systemPrompt: string;
  openingLine: string;
  focusTopics: string[];
}

export interface Lesson {
  id: string;
  unitId: string;
  languageCode: SupportedLanguageCode;
  order: number;
  title: string;
  description: string;
  estimatedMinutes: number;
  xpReward: number;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  activities: LessonActivity[];
  aiTeacherPrompt: AITeacherPrompt;
}

export interface Unit {
  id: string;
  languageCode: SupportedLanguageCode;
  order: number;
  title: string;
  description: string;
  themeColor: string;
  lessonIds: string[];
}
