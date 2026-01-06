import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Check } from 'lucide-react';

interface WalkReminderProps {
  onComplete: () => void;
  duration?: number;
  checkbox?: boolean;
}

const WalkReminder = ({ onComplete, duration = 10, checkbox }: WalkReminderProps) => {
  const [walked, setWalked] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setWalked(true);
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Walk Reminder 🚶‍♀️</h2>
        <p className="text-muted-foreground">Take a refreshing {duration}-minute walk!</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        {!completed ? (
          <>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🚶‍♀️</div>
              <p className="text-lg text-foreground mb-2">
                Take a {duration}-minute walk
              </p>
              <p className="text-sm text-muted-foreground">
                Fresh air and movement can do wonders for your mood!
              </p>
            </div>

            {checkbox ? (
              <motion.button
                onClick={handleComplete}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 rounded-xl border-2 border-primary bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                I've Completed My Walk
              </motion.button>
            ) : (
              <motion.button
                onClick={handleComplete}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
              >
                Mark as Complete
              </motion.button>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-2">Walk Complete! 🚶‍♀️</h3>
            <p className="text-muted-foreground">Great job getting some fresh air!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WalkReminder;
