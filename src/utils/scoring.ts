import { AnswerOption, Answer, ResultMood, MoodResult, Question } from '@/types/wellness';

export const getScoreForAnswer = (answer: AnswerOption, isSensitive: boolean): number => {
  if (isSensitive) {
    // Sensitive question #10: "Do you feel mentally safe and comfortable with your thoughts?"
    // Yes = HIGH score (concerning, not safe), No = 0 (safe, good)
    const sensitiveScores: Record<AnswerOption, number> = {
      yes: 20,      // High score - concerning, indicates not safe
      mostly: 15,   // Medium-high
      notReally: 10, // Medium
      no: 0,        // Low score - safe, good answer
    };
    return sensitiveScores[answer];
  }

  // Regular questions: Yes = 0 points (good answer), No = high points (concerning)
  const regularScores: Record<AnswerOption, number> = {
    yes: 0,        // Good, positive answer
    mostly: 4,     // Low points
    notReally: 6,  // Medium points
    no: 8,         // High points - concerning answer
  };
  return regularScores[answer];
};

export const calculateTotalScore = (answers: Answer[], questions: Question[]): number => {
  let total = 0;
  
  answers.forEach(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    if (question) {
      // All questions use the same scoring logic based on isSensitive flag
      // No need for category-specific inversion
      total += answer.score;
    }
  });
  
  return total;
};

export const normalizeScore = (totalScore: number): number => {
  // Max possible score calculation:
  // Regular questions (10): Each max 8 points = 80 points
  // Sensitive question (1): Max 20 points
  // Total max = 100 points
  const maxScore = 100;
  // Score is already on 0-100 scale, just ensure it's capped
  return Math.min(100, Math.max(0, Math.round(totalScore)));
};

export const getMoodFromScore = (normalizedScore: number): ResultMood => {
  if (normalizedScore <= 30) return 'doingGreat';
  if (normalizedScore <= 60) return 'doingOkay';
  if (normalizedScore <= 80) return 'needsExtraCare';
  return 'needsSupport';
};

export const getMoodResult = (normalizedScore: number): MoodResult => {
  const mood = getMoodFromScore(normalizedScore);
  
  const moodResults: Record<ResultMood, MoodResult> = {
    doingGreat: {
      mood: 'doingGreat',
      label: 'Doing Great!',
      emoji: '😊',
      color: 'hsl(145, 60%, 50%)',
      colorClass: 'text-wellness-green',
      message: "You're in a positive mental state! Keep nurturing your wellness with fun activities.",
    },
    doingOkay: {
      mood: 'doingOkay',
      label: 'Doing Okay',
      emoji: '😐',
      color: 'hsl(212, 70%, 77%)',
      colorClass: 'text-primary',
      message: "You're doing alright but could use some gentle activities to boost your mood.",
    },
    needsExtraCare: {
      mood: 'needsExtraCare',
      label: 'Needs Extra Care',
      emoji: '😔',
      color: 'hsl(248, 40%, 81%)',
      colorClass: 'text-accent',
      message: "You deserve some extra attention. Try calming activities to help you feel better.",
    },
    needsSupport: {
      mood: 'needsSupport',
      label: 'Needs Support',
      emoji: '💙',
      color: 'hsl(212, 70%, 77%)',
      colorClass: 'text-primary',
      message: "It's okay to not be okay. Here are gentle, soothing activities to help you through.",
    },
  };
  
  return moodResults[mood];
};
