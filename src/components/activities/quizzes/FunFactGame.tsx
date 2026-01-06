import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const funFacts = [
  { fact: 'Laughing can reduce stress hormones!', points: 10 },
  { fact: 'Hugging releases oxytocin, the "love hormone"', points: 10 },
  { fact: 'Gratitude can improve sleep quality', points: 10 },
  { fact: 'Deep breathing activates the parasympathetic nervous system', points: 10 },
  { fact: 'Exercise releases endorphins, natural mood boosters', points: 10 },
];

interface FunFactGameProps {
  onComplete: () => void;
  points?: boolean;
}

const FunFactGame = ({ onComplete, points }: FunFactGameProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleNext = () => {
    if (currentIndex < funFacts.length - 1) {
      setTotalPoints((p) => p + funFacts[currentIndex].points);
      setCurrentIndex((i) => i + 1);
    } else {
      setTotalPoints((p) => p + funFacts[currentIndex].points);
      setCompleted(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Fun Fact Game 🎯</h2>
        <p className="text-muted-foreground">Learn interesting facts and earn points!</p>
        {points && (
          <p className="text-lg font-semibold text-primary mt-2">
            Points: {totalPoints}
          </p>
        )}
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <div className="text-center mb-6">
            <p className="text-xl text-foreground mb-4">
              {funFacts[currentIndex].fact}
            </p>
            <p className="text-sm text-muted-foreground">
              Fact {currentIndex + 1} of {funFacts.length}
            </p>
          </div>

          <motion.button
            onClick={handleNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
          >
            {currentIndex < funFacts.length - 1 ? 'Next Fact' : 'Complete'}
          </motion.button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Game Complete! 🎯</h3>
          {points && (
            <p className="text-lg font-semibold text-primary mb-2">
              Total Points: {totalPoints}
            </p>
          )}
          <p className="text-muted-foreground">Great job learning new facts!</p>
        </motion.div>
      )}
    </div>
  );
};

export default FunFactGame;
