import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const affirmations = [
  'I am capable and strong',
  'I deserve happiness and peace',
  'I am doing my best, and that is enough',
  'I am worthy of love and care',
  'I can handle whatever comes my way',
  'I choose to focus on the positive',
  'I am grateful for this moment',
  'I am enough, just as I am',
];

interface AffirmationClickerProps {
  onComplete: () => void;
}

const AffirmationClicker = ({ onComplete }: AffirmationClickerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [clicked, setClicked] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleClick = () => {
    if (currentIndex < affirmations.length - 1) {
      setCurrentIndex((i) => i + 1);
      setClicked((c) => c + 1);
    } else {
      setCompleted(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Positive Affirmations ✨</h2>
        <p className="text-muted-foreground">Click to reveal positive affirmations</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-8 max-w-lg mx-auto text-center min-h-[300px] flex flex-col items-center justify-center">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-2xl font-semibold text-foreground mb-4">
              {affirmations[currentIndex]}
            </p>
            <p className="text-sm text-muted-foreground">
              {currentIndex + 1} of {affirmations.length}
            </p>
          </motion.div>

          <motion.button
            onClick={handleClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
          >
            {currentIndex < affirmations.length - 1 ? 'Next Affirmation' : 'Complete'}
          </motion.button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Affirmations Complete! ✨</h3>
          <p className="text-muted-foreground">You've read {affirmations.length} positive affirmations!</p>
        </motion.div>
      )}
    </div>
  );
};

export default AffirmationClicker;
