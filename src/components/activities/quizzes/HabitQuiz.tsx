import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const habitSuggestions = [
  'Take 3 deep breaths when you wake up',
  'Drink a glass of water first thing in the morning',
  'Write down one thing you\'re grateful for',
  'Take a 5-minute walk outside',
  'Do 5 minutes of stretching',
  'Listen to calming music for 10 minutes',
];

interface HabitQuizProps {
  onComplete: () => void;
  interactive?: boolean;
}

const HabitQuiz = ({ onComplete, interactive }: HabitQuizProps) => {
  const [selectedHabit, setSelectedHabit] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleSelect = (habit: string) => {
    setSelectedHabit(habit);
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Habit Quiz 💡</h2>
        <p className="text-muted-foreground">Discover which small habit can boost your mood today</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <p className="text-lg font-semibold text-foreground mb-4 text-center">
            Which habit interests you most?
          </p>
          <div className="space-y-3">
            {habitSuggestions.map((habit, index) => (
              <motion.button
                key={index}
                onClick={() => handleSelect(habit)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/10 transition-all text-left"
              >
                {habit}
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Habit Selected! 💡</h3>
          <p className="text-lg text-primary mb-2">{selectedHabit}</p>
          <p className="text-muted-foreground">Try this habit today and see how it makes you feel!</p>
        </motion.div>
      )}
    </div>
  );
};

export default HabitQuiz;
