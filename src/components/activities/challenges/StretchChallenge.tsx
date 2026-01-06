import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Pause } from 'lucide-react';

interface StretchChallengeProps {
  onComplete: () => void;
  count?: number;
  animated?: boolean;
  duration?: number;
  guided?: boolean;
}

const stretches = [
  { name: 'Neck Roll', emoji: '🔄', duration: 30 },
  { name: 'Shoulder Shrug', emoji: '🤷', duration: 30 },
  { name: 'Arm Circles', emoji: '⭕', duration: 30 },
  { name: 'Side Stretch', emoji: '↔️', duration: 30 },
  { name: 'Forward Fold', emoji: '🙇', duration: 30 },
];

const StretchChallenge = ({ onComplete, count = 3, animated, duration, guided }: StretchChallengeProps) => {
  const [currentStretch, setCurrentStretch] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);

  const displayStretches = stretches.slice(0, count);
  const currentDuration = duration || displayStretches[currentStretch]?.duration || 30;

  const handleStart = () => {
    setIsActive(true);
    const interval = setInterval(() => {
      setTimeElapsed((t) => {
        if (t >= currentDuration) {
          if (currentStretch < displayStretches.length - 1) {
            setCurrentStretch((s) => s + 1);
            return 0;
          } else {
            clearInterval(interval);
            setIsActive(false);
            setCompleted(true);
            setTimeout(() => onComplete(), 2000);
            return currentDuration;
          }
        }
        return t + 1;
      });
    }, 1000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Stretch Challenge 🤸</h2>
        <p className="text-muted-foreground">Follow these gentle stretches</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        {!completed ? (
          <>
            <div className="text-center mb-6">
              <motion.div
                animate={{
                  scale: animated && isActive ? [1, 1.1, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: animated && isActive ? Infinity : 0,
                }}
                className="text-6xl mb-4"
              >
                {displayStretches[currentStretch]?.emoji}
              </motion.div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {displayStretches[currentStretch]?.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                Stretch {currentStretch + 1} of {displayStretches.length}
              </p>
              {isActive && (
                <div className="mt-4">
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      className="bg-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(timeElapsed / currentDuration) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {currentDuration - timeElapsed} seconds remaining
                  </p>
                </div>
              )}
            </div>

            {!isActive ? (
              <motion.button
                onClick={handleStart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Start Stretching
              </motion.button>
            ) : (
              <motion.button
                onClick={() => setIsActive(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Pause className="w-5 h-5" />
                Pause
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
            <h3 className="text-xl font-bold text-foreground mb-2">Stretches Complete! 🤸</h3>
            <p className="text-muted-foreground">Great job taking care of your body!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default StretchChallenge;
