export type MoodLevel = 'great' | 'good' | 'okay' | 'low' | 'veryLow' | 'struggling';

export interface MoodOption {
  id: MoodLevel;
  emoji: string;
  label: string;
  color: string;
}

export type AnswerOption = 'yes' | 'mostly' | 'notReally' | 'no';

export interface Question {
  id: string;
  text: string;
  category: 'emotional' | 'stress' | 'support' | 'safety' | 'outlook';
  points: number;
  isSensitive?: boolean;
}

export interface Answer {
  questionId: string;
  answer: AnswerOption;
  score: number;
}

export interface QuestionnaireResult {
  totalScore: number;
  normalizedScore: number;
  mood: ResultMood;
  answers: Answer[];
  completedAt: Date;
}

export type ResultMood = 'doingGreat' | 'doingOkay' | 'needsExtraCare' | 'needsSupport';

export type ScoreRange = '0-30' | '31-60' | '61-80' | '81-100';

export type InteractiveType = 'game' | 'animation' | 'quiz' | 'challenge' | 'simple' | 'social' | 'tracker';

export interface MoodResult {
  mood: ResultMood;
  label: string;
  emoji: string;
  color: string;
  colorClass: string;
  message: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'breathing' | 'movement' | 'reflection' | 'connection' | 'rest' | 'hydration' | 'game' | 'social' | 'creative' | 'music';
  isPremium: boolean;
  forMoods?: ResultMood[]; // For backward compatibility
  scoreRanges?: ScoreRange[]; // New: score-based recommendations
  interactiveType?: InteractiveType;
  interactiveData?: Record<string, any>; // Component-specific data
}
