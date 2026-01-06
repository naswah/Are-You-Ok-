import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const moodEmojis = ['😊', '😢', '😴', '😰', '😡', '😌', '🤔', '😎', '🥳', '😔'];

interface MoodTrackerProps {
  onComplete: () => void;
  type?: 'streak' | 'mood';
  graph?: boolean;
  emojis?: number;
  animation?: boolean;
}

const MoodTracker = ({ onComplete, type = 'mood', graph, emojis = 1, animation }: MoodTrackerProps) => {
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const handleMoodSelect = (emoji: string) => {
    if (emojis === 1) {
      setSelectedMoods([emoji]);
      setCompleted(true);
      setTimeout(() => onComplete(), animation ? 2000 : 1000);
    } else {
      const newMoods = [...selectedMoods, emoji];
      setSelectedMoods(newMoods);
      if (newMoods.length >= emojis) {
        setCompleted(true);
        setTimeout(() => onComplete(), animation ? 2000 : 1000);
      }
    }
  };

  if (type === 'streak') {
    return (
      <div className="p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">Emoji Streak Tracker 🔥</h2>
          <p className="text-muted-foreground">Track your consistency!</p>
        </div>
        <div className="wellness-card p-6 max-w-lg mx-auto text-center">
          <p className="text-4xl mb-4">🔥</p>
          <p className="text-foreground mb-4">Keep up your wellness journey!</p>
          <motion.button
            onClick={() => {
              setCompleted(true);
              setTimeout(() => onComplete(), 1000);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
          >
            Continue Streak
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Mood Tracker 📊</h2>
        <p className="text-muted-foreground">
          {emojis === 1 ? 'Select your current mood' : `Select ${emojis} emojis that describe your mood`}
        </p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <div className="grid grid-cols-5 gap-4 mb-6">
            {moodEmojis.map((emoji) => (
              <motion.button
                key={emoji}
                onClick={() => handleMoodSelect(emoji)}
                disabled={selectedMoods.includes(emoji) && emojis === 1}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`text-4xl p-4 rounded-xl transition-all ${
                  selectedMoods.includes(emoji)
                    ? 'bg-primary/20 scale-110'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {emoji}
              </motion.button>
            ))}
          </div>
          {emojis > 1 && (
            <p className="text-sm text-center text-muted-foreground">
              Selected: {selectedMoods.length} / {emojis}
            </p>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          {animation && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-4"
            >
              {selectedMoods.join(' ')}
            </motion.div>
          )}
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Mood Recorded! 📊</h3>
          <p className="text-muted-foreground">Thanks for checking in with yourself!</p>
        </motion.div>
      )}
    </div>
  );
};

export default MoodTracker;
