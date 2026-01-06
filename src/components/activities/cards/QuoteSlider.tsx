import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const quotes = [
  { text: 'You are braver than you believe, stronger than you seem, and smarter than you think.', author: 'A.A. Milne' },
  { text: 'The only way out is through.', author: 'Robert Frost' },
  { text: 'It\'s okay to not be okay. It\'s okay to take a break.', author: 'Unknown' },
  { text: 'Progress, not perfection.', author: 'Unknown' },
  { text: 'You don\'t have to be perfect to be amazing.', author: 'Unknown' },
];

interface QuoteSliderProps {
  onComplete: () => void;
  count?: number;
  swipeable?: boolean;
}

const QuoteSlider = ({ onComplete, count = 5, swipeable }: QuoteSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const displayQuotes = quotes.slice(0, count);

  const handleNext = () => {
    if (currentIndex < displayQuotes.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setCompleted(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Positive Quotes 💬</h2>
        <p className="text-muted-foreground">Swipe through motivational quotes</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-8 max-w-lg mx-auto min-h-[300px] flex flex-col">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col justify-center text-center mb-6"
          >
            <p className="text-xl font-medium text-foreground mb-4">
              "{displayQuotes[currentIndex].text}"
            </p>
            <p className="text-sm text-muted-foreground">— {displayQuotes[currentIndex].author}</p>
          </motion.div>

          <div className="flex items-center justify-between">
            <motion.button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              whileHover={{ scale: currentIndex === 0 ? 1 : 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {displayQuotes.length}
            </span>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg hover:bg-muted transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Quotes Complete! 💬</h3>
          <p className="text-muted-foreground">Hope these quotes inspired you!</p>
        </motion.div>
      )}
    </div>
  );
};

export default QuoteSlider;
