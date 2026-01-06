import { useState, useEffect } from 'react';

interface ActivityCompletion {
  activityId: string;
  completedAt: Date;
  scoreRange?: string;
}

const STORAGE_KEY = 'wellness_activity_completions';

export const useActivityTracking = () => {
  const [completions, setCompletions] = useState<ActivityCompletion[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    loadCompletions();
  }, []);

  useEffect(() => {
    calculateStreak();
  }, [completions]);

  const loadCompletions = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setCompletions(
          parsed.map((c: any) => ({
            ...c,
            completedAt: new Date(c.completedAt),
          }))
        );
      }
    } catch (error) {
      console.error('Error loading activity completions:', error);
    }
  };

  const saveCompletions = (newCompletions: ActivityCompletion[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newCompletions));
      setCompletions(newCompletions);
    } catch (error) {
      console.error('Error saving activity completions:', error);
    }
  };

  const markActivityComplete = (activityId: string, scoreRange?: string) => {
    const newCompletion: ActivityCompletion = {
      activityId,
      completedAt: new Date(),
      scoreRange,
    };

    const updated = [...completions, newCompletion];
    saveCompletions(updated);
  };

  const calculateStreak = () => {
    if (completions.length === 0) {
      setStreak(0);
      return;
    }

    const sorted = [...completions].sort(
      (a, b) => b.completedAt.getTime() - a.completedAt.getTime()
    );

    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const completion of sorted) {
      const completionDate = new Date(completion.completedAt);
      completionDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor(
        (today.getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysDiff === currentStreak) {
        currentStreak++;
      } else if (daysDiff > currentStreak) {
        break;
      }
    }

    setStreak(currentStreak);
  };

  const getActivityCount = (activityId: string) => {
    return completions.filter((c) => c.activityId === activityId).length;
  };

  const getTotalCompletions = () => {
    return completions.length;
  };

  const clearCompletions = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCompletions([]);
    setStreak(0);
  };

  return {
    completions,
    streak,
    markActivityComplete,
    getActivityCount,
    getTotalCompletions,
    clearCompletions,
  };
};
