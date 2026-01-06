import { Recommendation, ScoreRange } from '@/types/wellness';
import { recommendationsByScoreRange, premiumRecommendations } from '@/data/recommendations';

/**
 * Convert normalized score (0-100) to score range
 */
export const getScoreRange = (normalizedScore: number): ScoreRange => {
  if (normalizedScore <= 30) return '0-30';
  if (normalizedScore <= 60) return '31-60';
  if (normalizedScore <= 80) return '61-80';
  return '81-100';
};

/**
 * Fisher-Yates shuffle algorithm for true randomization
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Get N random recommendations for a score range
 * @param scoreRange - The score range to get recommendations for
 * @param count - Number of recommendations to return (default: 3)
 * @param excludeIds - Optional array of IDs to exclude
 * @returns Array of random recommendations
 */
export const getRandomRecommendations = (
  scoreRange: ScoreRange,
  count: number = 3,
  excludeIds: string[] = []
): Recommendation[] => {
  const availableRecommendations = recommendationsByScoreRange[scoreRange] || [];
  
  // Filter out excluded IDs and premium recommendations
  const freeRecommendations = availableRecommendations.filter(
    rec => !rec.isPremium && !excludeIds.includes(rec.id)
  );
  
  // Shuffle and take first N
  const shuffled = shuffleArray(freeRecommendations);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

/**
 * Get premium recommendations (fixed, same for everyone)
 */
export const getPremiumRecommendations = (): Recommendation[] => {
  return premiumRecommendations;
};

/**
 * Get all recommendations for a score range (for debugging/admin)
 */
export const getAllRecommendationsForRange = (scoreRange: ScoreRange): Recommendation[] => {
  return recommendationsByScoreRange[scoreRange] || [];
};
