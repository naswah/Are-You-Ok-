import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface ConfettiAnimationProps {
  onComplete: () => void;
  duration?: number;
  points?: boolean;
}

const ConfettiAnimation = ({ onComplete, duration = 3000, points }: ConfettiAnimationProps) => {
  const [showComplete, setShowComplete] = useState(false);
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowComplete(true);
      setTimeout(() => onComplete(), 1000);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  return (
    <div className="p-6 relative overflow-hidden min-h-[400px] flex items-center justify-center">
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: -50,
              rotate: 0,
            }}
            animate={{
              y: window.innerHeight + 100,
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute w-3 h-3 rounded-full"
            style={{
              backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Celebration!</h2>
        {points && (
          <p className="text-muted-foreground">+10 points earned!</p>
        )}
        {showComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto text-primary" />
            <p className="text-sm text-muted-foreground mt-2">Activity Complete!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ConfettiAnimation;
