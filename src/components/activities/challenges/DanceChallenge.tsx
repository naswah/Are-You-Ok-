import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Pause } from 'lucide-react';

interface DanceChallengeProps {
  onComplete: () => void;
  duration?: number;
}

const DanceChallenge = ({ onComplete, duration = 5 }: DanceChallengeProps) => {
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleStart = () => {
    setIsActive(true);
    const interval = setInterval(() => {
      setTimeElapsed((t) => {
        if (t >= duration * 60) {
          clearInterval(interval);
          setIsActive(false);
          setCompleted(true);
          setTimeout(() => onComplete(), 2000);
          return duration * 60;
        }
        return t + 1;
      });
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Dance Challenge 💃</h2>
        <p className="text-muted-foreground">Move your body and dance your stress away!</p>
      </div>

      <div className="wellness-card p-8 max-w-lg mx-auto text-center">
        {!completed ? (
          <>
            <motion.div
              animate={{
                rotate: isActive ? [0, 10, -10, 10, 0] : 0,
                scale: isActive ? [1, 1.1, 1] : 1,
              }}
              transition={{
                duration: 1,
                repeat: isActive ? Infinity : 0,
              }}
              className="text-8xl mb-6"
            >
              💃
            </motion.div>

            <div className="mb-6">
              <p className="text-3xl font-bold text-foreground mb-2">
                {formatTime(duration * 60 - timeElapsed)}
              </p>
              <div className="w-full bg-muted rounded-full h-2">
                <motion.div
                  className="bg-primary h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(timeElapsed / (duration * 60)) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {!isActive ? (
              <motion.button
                onClick={handleStart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2 mx-auto"
              >
                <Play className="w-5 h-5" />
                Start Dancing!
              </motion.button>
            ) : (
              <motion.button
                onClick={() => setIsActive(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold transition-all flex items-center gap-2 mx-auto"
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
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-2">Dance Complete! 💃</h3>
            <p className="text-muted-foreground">Great job moving your body!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DanceChallenge;
