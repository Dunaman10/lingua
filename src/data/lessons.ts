import type { Lesson, SupportedLanguageCode } from '@/types/learning';

export const LESSONS: Lesson[] = [
  {
    id: 'es-lesson-1',
    unitId: 'es-unit-1',
    languageCode: 'es',
    order: 1,
    title: 'Hello & Goodbyes',
    description: 'Greet people warmly and say goodbye in Spanish.',
    estimatedMinutes: 4,
    xpReward: 20,
    goals: [
      'Say hello and goodbye naturally',
      'Ask someone how they are doing',
      'Respond politely to a greeting',
    ],
    vocabulary: [
      {
        id: 'es-v-1',
        term: 'Hola',
        translation: 'Hello',
        pronunciation: 'OH-lah',
        partOfSpeech: 'greeting',
        exampleSentence: '¡Hola! ¿Cómo estás?',
        exampleTranslation: 'Hello! How are you?',
      },
      {
        id: 'es-v-2',
        term: 'Buenos días',
        translation: 'Good morning',
        pronunciation: 'BWEH-nos DEE-ahs',
        partOfSpeech: 'greeting',
      },
      {
        id: 'es-v-3',
        term: 'Adiós',
        translation: 'Goodbye',
        pronunciation: 'ah-DYOHS',
        partOfSpeech: 'greeting',
      },
      {
        id: 'es-v-4',
        term: 'Gracias',
        translation: 'Thank you',
        pronunciation: 'GRAH-syahs',
        partOfSpeech: 'phrase',
      },
    ],
    phrases: [
      {
        id: 'es-p-1',
        phrase: '¿Cómo estás?',
        translation: 'How are you?',
        pronunciation: 'KOH-moh ehs-TAHS',
        context: 'Casual greeting with friends or peers',
      },
      {
        id: 'es-p-2',
        phrase: 'Muy bien, gracias.',
        translation: 'Very well, thank you.',
        pronunciation: 'mwee byehn GRAH-syahs',
        context: 'Polite response to a greeting',
      },
    ],
    activities: [
      {
        id: 'es-a-1',
        type: 'vocabulary',
        title: 'Warm-up Words',
        instructions: 'Review the core Spanish greeting words and their meanings.',
        xpReward: 5,
      },
      {
        id: 'es-a-2',
        type: 'listen_repeat',
        title: 'Speak & Repeat',
        instructions: 'Practice pronouncing each greeting clearly out loud.',
        xpReward: 5,
      },
      {
        id: 'es-a-3',
        type: 'ai_conversation',
        title: 'AI Teacher Check-in',
        instructions: 'Have a short 3-turn greeting exchange with your AI teacher.',
        xpReward: 10,
      },
    ],
    aiTeacherPrompt: {
      persona: 'Mateo, a friendly and patient Spanish tutor from Madrid',
      systemPrompt:
        'You are Mateo, a beginner-friendly Spanish audio tutor. Speak slowly, use simple sentences, and gently encourage the learner to respond in Spanish. Keep turns short.',
      openingLine: '¡Hola! Soy Mateo. ¿Cómo estás hoy?',
      focusTopics: ['Hola', 'Buenos días', '¿Cómo estás?', 'Muy bien, gracias'],
    },
  },
  {
    id: 'es-lesson-2',
    unitId: 'es-unit-1',
    languageCode: 'es',
    order: 2,
    title: 'At the Café',
    description: 'Order a drink politely using please and thank you.',
    estimatedMinutes: 5,
    xpReward: 25,
    goals: [
      'Order coffee or water politely',
      'Use "por favor" and "gracias" in context',
    ],
    vocabulary: [
      {
        id: 'es-v-5',
        term: 'Café',
        translation: 'Coffee',
        pronunciation: 'kah-FEH',
        partOfSpeech: 'noun',
      },
      {
        id: 'es-v-6',
        term: 'Agua',
        translation: 'Water',
        pronunciation: 'AH-gwah',
        partOfSpeech: 'noun',
      },
      {
        id: 'es-v-7',
        term: 'Por favor',
        translation: 'Please',
        pronunciation: 'pohr fah-VOHR',
        partOfSpeech: 'phrase',
      },
    ],
    phrases: [
      {
        id: 'es-p-3',
        phrase: 'Un café, por favor.',
        translation: 'A coffee, please.',
        pronunciation: 'oon kah-FEH pohr fah-VOHR',
        context: 'Ordering at a café counter',
      },
    ],
    activities: [
      {
        id: 'es-a-4',
        type: 'vocabulary',
        title: 'Café Vocabulary',
        instructions: 'Learn the key words for ordering drinks.',
        xpReward: 10,
      },
      {
        id: 'es-a-5',
        type: 'ai_conversation',
        title: 'Order with Mateo',
        instructions: 'Roleplay ordering a coffee or water with your AI teacher.',
        xpReward: 15,
      },
    ],
    aiTeacherPrompt: {
      persona: 'Mateo, playing a friendly barista in a neighborhood café',
      systemPrompt:
        'You are Mateo, a café barista helping a beginner Spanish learner order a drink. Prompt them with simple questions and praise polite phrasing.',
      openingLine: '¡Buenos días! ¿Qué deseas tomar hoy?',
      focusTopics: ['Un café, por favor', 'Agua', 'Gracias'],
    },
  },
  {
    id: 'fr-lesson-1',
    unitId: 'fr-unit-1',
    languageCode: 'fr',
    order: 1,
    title: 'Bonjour & Merci',
    description: 'Learn essential French greetings and polite expressions.',
    estimatedMinutes: 4,
    xpReward: 20,
    goals: [
      'Greet someone politely with "Bonjour"',
      'Say thank you and goodbye in French',
    ],
    vocabulary: [
      {
        id: 'fr-v-1',
        term: 'Bonjour',
        translation: 'Hello / Good day',
        pronunciation: 'bohn-ZHOOR',
        partOfSpeech: 'greeting',
      },
      {
        id: 'fr-v-2',
        term: 'Merci',
        translation: 'Thank you',
        pronunciation: 'mehr-SEE',
        partOfSpeech: 'phrase',
      },
      {
        id: 'fr-v-3',
        term: 'Au revoir',
        translation: 'Goodbye',
        pronunciation: 'oh ruh-VWAHR',
        partOfSpeech: 'greeting',
      },
    ],
    phrases: [
      {
        id: 'fr-p-1',
        phrase: 'Ça va ?',
        translation: 'How is it going?',
        pronunciation: 'sah VAH',
        context: 'Friendly everyday check-in',
      },
      {
        id: 'fr-p-2',
        phrase: 'Oui, ça va bien, merci.',
        translation: 'Yes, I am doing well, thank you.',
        pronunciation: 'wee sah vah byahn mehr-SEE',
      },
    ],
    activities: [
      {
        id: 'fr-a-1',
        type: 'vocabulary',
        title: 'Essential Words',
        instructions: 'Memorize the three core French polite words.',
        xpReward: 10,
      },
      {
        id: 'fr-a-2',
        type: 'ai_conversation',
        title: 'AI Teacher Greeting',
        instructions: 'Practice a short greeting with your French AI teacher.',
        xpReward: 10,
      },
    ],
    aiTeacherPrompt: {
      persona: 'Camille, a warm and encouraging French tutor from Lyon',
      systemPrompt:
        'You are Camille, a beginner-friendly French audio tutor. Speak clearly and slowly, help with nasal vowel confidence, and keep exchanges brief.',
      openingLine: 'Bonjour ! Je m’appelle Camille. Ça va ?',
      focusTopics: ['Bonjour', 'Ça va ?', 'Merci', 'Au revoir'],
    },
  },
  {
    id: 'ja-lesson-1',
    unitId: 'ja-unit-1',
    languageCode: 'ja',
    order: 1,
    title: 'Polite Greetings',
    description: 'Say hello, thank you, and introduce yourself politely.',
    estimatedMinutes: 5,
    xpReward: 20,
    goals: [
      'Use "Konnichiwa" and "Arigatou gozaimasu"',
      'Introduce your name politely',
    ],
    vocabulary: [
      {
        id: 'ja-v-1',
        term: 'こんにちは',
        translation: 'Hello',
        pronunciation: 'kon-ni-chi-wa',
        partOfSpeech: 'greeting',
      },
      {
        id: 'ja-v-2',
        term: 'ありがとうございます',
        translation: 'Thank you very much',
        pronunciation: 'a-ri-ga-tou go-za-i-ma-su',
        partOfSpeech: 'phrase',
      },
      {
        id: 'ja-v-3',
        term: 'さようなら',
        translation: 'Goodbye',
        pronunciation: 'sa-yo-u-na-ra',
        partOfSpeech: 'greeting',
      },
    ],
    phrases: [
      {
        id: 'ja-p-1',
        phrase: 'はじめまして。',
        translation: 'Nice to meet you.',
        pronunciation: 'ha-ji-me-ma-shi-te',
        context: 'Used when meeting someone for the first time',
      },
    ],
    activities: [
      {
        id: 'ja-a-1',
        type: 'vocabulary',
        title: 'Greeting Basics',
        instructions: 'Read and listen to each polite Japanese expression.',
        xpReward: 10,
      },
      {
        id: 'ja-a-2',
        type: 'ai_conversation',
        title: 'First Introduction',
        instructions: 'Practice greeting and introducing yourself to your AI teacher.',
        xpReward: 10,
      },
    ],
    aiTeacherPrompt: {
      persona: 'Haruka, a supportive Japanese tutor from Tokyo',
      systemPrompt:
        'You are Haruka, a beginner-friendly Japanese audio tutor. Use polite Japanese (desu/masu) and provide romaji hints only when the learner seems stuck.',
      openingLine: 'こんにちは！はるかです。はじめまして。',
      focusTopics: ['こんにちは', 'はじめまして', 'ありがとうございます'],
    },
  },
];

export function getLessonsByUnit(unitId: string): Lesson[] {
  return LESSONS.filter((lesson) => lesson.unitId === unitId).sort(
    (a, b) => a.order - b.order
  );
}

export function getLessonsByLanguage(languageCode: SupportedLanguageCode): Lesson[] {
  return LESSONS.filter((lesson) => lesson.languageCode === languageCode).sort(
    (a, b) => a.order - b.order
  );
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === lessonId);
}
