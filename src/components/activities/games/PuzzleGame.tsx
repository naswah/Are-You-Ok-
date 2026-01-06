import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface PuzzleGameProps {
  onComplete: () => void;
  difficulty?: 'easy' | 'medium' | 'hard';
}

const PuzzleGame = ({ onComplete, difficulty = 'easy' }: PuzzleGameProps) => {
  const size = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 4 : 5;
  const total = size * size;
  
  const [puzzle, setPuzzle] = useState<number[]>([]);
  const [emptyIndex, setEmptyIndex] = useState(0);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    initializePuzzle();
  }, []);

  const initializePuzzle = () => {
    const numbers = Array.from({ length: total - 1 }, (_, i) => i + 1);
    const shuffled = numbers.sort(() => Math.random() - 0.5);
    setPuzzle([...shuffled, 0]);
    setEmptyIndex(total - 1);
    setSolved(false);
  };

  const handleTileClick = (index: number) => {
    const row = Math.floor(index / size);
    const col = index % size;
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;

    if (
      (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1)
    ) {
      const newPuzzle = [...puzzle];
      [newPuzzle[index], newPuzzle[emptyIndex]] = [newPuzzle[emptyIndex], newPuzzle[index]];
      setPuzzle(newPuzzle);
      setEmptyIndex(index);

      // Check if solved
      const isSolved = newPuzzle.every((val, idx) => val === (idx + 1) % total);
      if (isSolved) {
        setSolved(true);
        setTimeout(() => onComplete(), 2000);
      }
    }
  };

  if (solved) {
    return (
      <div className="p-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mb-4"
        >
          <CheckCircle2 className="w-16 h-16 mx-auto text-primary" />
        </motion.div>
        <h3 className="text-xl font-bold text-foreground mb-2">Puzzle Solved! 🎉</h3>
        <p className="text-muted-foreground">Excellent work!</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Puzzle Game 🧩</h2>
        <p className="text-muted-foreground">Slide the tiles to solve the puzzle!</p>
      </div>

      <div className="flex justify-center">
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {puzzle.map((value, index) => (
            <motion.button
              key={index}
              onClick={() => handleTileClick(index)}
              disabled={value === 0}
              whileHover={{ scale: value === 0 ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-16 h-16 rounded-lg font-bold text-lg transition-all ${
                value === 0
                  ? 'bg-transparent'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              {value !== 0 && value}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PuzzleGame;
