import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw } from 'lucide-react';

interface MemoryGameProps {
  onComplete: () => void;
  difficulty?: 'easy' | 'medium' | 'hard';
}

const MemoryGame = ({ onComplete, difficulty = 'medium' }: MemoryGameProps) => {
  const [cards, setCards] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const cardCount = difficulty === 'easy' ? 8 : difficulty === 'medium' ? 12 : 16;

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const pairs = Array.from({ length: cardCount / 2 }, (_, i) => i + 1);
    const shuffled = [...pairs, ...pairs].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameComplete(false);
  };

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    setMoves(m => m + 1);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  useEffect(() => {
    if (matched.length === cardCount) {
      setGameComplete(true);
      setTimeout(() => onComplete(), 2000);
    }
  }, [matched, cardCount, onComplete]);

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Memory Game 🧠</h2>
        <p className="text-muted-foreground">Match the pairs to complete the game!</p>
        <div className="flex justify-center gap-4 mt-4">
          <span className="text-sm text-muted-foreground">Moves: {moves}</span>
          <button
            onClick={initializeGame}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {gameComplete ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Perfect! 🎉</h3>
          <p className="text-muted-foreground">You completed it in {moves} moves!</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {cards.map((value, index) => {
            const isFlipped = flipped.includes(index);
            const isMatched = matched.includes(index);

            return (
              <motion.button
                key={index}
                onClick={() => handleCardClick(index)}
                disabled={isMatched}
                whileHover={{ scale: isMatched ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`aspect-square rounded-xl font-bold text-2xl transition-all ${
                  isMatched
                    ? 'bg-primary/20 text-primary'
                    : isFlipped
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                }`}
              >
                <AnimatePresence mode="wait">
                  {isFlipped || isMatched ? (
                    <motion.span
                      key="value"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                    >
                      {value}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="question"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      ?
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MemoryGame;
