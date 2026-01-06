import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lightbulb } from 'lucide-react';

interface BrainPuzzleProps {
  onComplete: () => void;
  difficulty?: 'easy' | 'medium' | 'hard';
  type?: 'puzzle' | 'riddle';
}

const riddles = [
  {
    question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
    answer: "echo",
    hints: ["It's a sound phenomenon", "It repeats what you say"],
  },
  {
    question: "The more you take, the more you leave behind. What am I?",
    answer: "footsteps",
    hints: ["Think about walking", "They're left behind as you move"],
  },
  {
    question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    answer: "map",
    hints: ["It shows locations", "You use it for navigation"],
  },
];

const BrainPuzzle = ({ onComplete, difficulty = 'medium', type = 'puzzle' }: BrainPuzzleProps) => {
  const [currentRiddle, setCurrentRiddle] = useState(Math.floor(Math.random() * riddles.length));
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [solved, setSolved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.toLowerCase().trim() === riddles[currentRiddle].answer.toLowerCase()) {
      setSolved(true);
      setTimeout(() => onComplete(), 2000);
    } else {
      setAnswer('');
      setShowHint(true);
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
        <h3 className="text-xl font-bold text-foreground mb-2">Correct! 🎉</h3>
        <p className="text-muted-foreground">Great thinking!</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Brain Teaser 🧩</h2>
        <p className="text-muted-foreground">Solve this riddle to complete the challenge!</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        <div className="mb-6">
          <p className="text-lg text-foreground mb-4">{riddles[currentRiddle].question}</p>
          
          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4"
            >
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Hint:</p>
                  <p className="text-sm text-muted-foreground">{riddles[currentRiddle].hints[0]}</p>
                </div>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer..."
              className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none"
              autoFocus
            />
            <div className="flex gap-3">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
              >
                Submit
              </motion.button>
              {!showHint && (
                <motion.button
                  type="button"
                  onClick={() => setShowHint(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-3 rounded-xl border-2 border-border hover:bg-muted transition-all"
                >
                  <Lightbulb className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BrainPuzzle;
