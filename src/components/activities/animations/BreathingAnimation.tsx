import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Pause } from 'lucide-react';

interface BreathingAnimationProps {
  onComplete: () => void;
  duration?: number;
  visualization?: string;
  circle?: boolean;
  progress?: boolean;
}

const BreathingAnimation = ({ 
  onComplete, 
  duration = 300, 
  visualization,
  circle = false,
  progress = false 
}: BreathingAnimationProps) => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'pause'>('inhale');
  const [cycle, setCycle] = useState(0);
  const [progressValue, setProgressValue] = useState(0);
  const totalCycles = Math.ceil(duration / 16); // ~16 seconds per cycle

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setPhase((prev) => {
        if (prev === 'inhale') return 'hold';
        if (prev === 'hold') return 'exhale';
        if (prev === 'exhale') return 'pause';
        return 'inhale';
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (phase === 'pause') {
      setCycle((c) => {
        const newCycle = c + 1;
        if (newCycle >= totalCycles) {
          setIsActive(false);
          setTimeout(() => onComplete(), 1000);
        }
        return newCycle;
      });
    }
  }, [phase, totalCycles, onComplete]);

  useEffect(() => {
    if (isActive) {
      const progressInterval = setInterval(() => {
        setProgressValue((prev) => {
          const newValue = prev + (100 / (totalCycles * 16));
          return newValue >= 100 ? 100 : newValue;
        });
      }, 1000);
      return () => clearInterval(progressInterval);
    }
  }, [isActive, totalCycles]);

  const getScale = () => {
    if (phase === 'inhale') return 1.2;
    if (phase === 'hold') return 1.2;
    if (phase === 'exhale') return 0.8;
    return 1;
  };

  const getColor = () => {
    if (phase === 'inhale') return 'bg-primary';
    if (phase === 'hold') return 'bg-primary/80';
    if (phase === 'exhale') return 'bg-primary/60';
    return 'bg-primary/40';
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Breathing Exercise 🌬️</h2>
        <p className="text-muted-foreground">
          {phase === 'inhale' && 'Breathe in...'}
          {phase === 'hold' && 'Hold...'}
          {phase === 'exhale' && 'Breathe out...'}
          {phase === 'pause' && 'Rest...'}
        </p>
        {progress && (
          <div className="mt-4">
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="bg-primary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressValue}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Cycle {cycle} of {totalCycles}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-6">
        {circle ? (
          <motion.div
            animate={{
              scale: getScale(),
            }}
            transition={{ duration: 4, ease: 'easeInOut' }}
            className={`w-48 h-48 rounded-full ${getColor()} flex items-center justify-center`}
          >
            <span className="text-4xl text-primary-foreground">
              {visualization === 'balloon' ? '🎈' : '🌬️'}
            </span>
          </motion.div>
        ) : (
          <motion.div
            animate={{
              scale: getScale(),
            }}
            transition={{ duration: 4, ease: 'easeInOut' }}
            className={`w-32 h-32 rounded-full ${getColor()} flex items-center justify-center`}
          >
            <span className="text-2xl text-primary-foreground">🌬️</span>
          </motion.div>
        )}

        <motion.button
          onClick={() => setIsActive(!isActive)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2"
        >
          {isActive ? (
            <>
              <Pause className="w-5 h-5" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Start
            </>
          )}
        </motion.button>

        {!isActive && cycle >= totalCycles && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Breathing exercise complete!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BreathingAnimation;
