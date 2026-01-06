import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface DoodleChallengeProps {
  onComplete: () => void;
  duration?: number;
}

const prompts = [
  'Draw a flower',
  'Draw a smiley face',
  'Draw a star',
  'Draw a heart',
  'Draw a sun',
  'Draw a tree',
  'Draw a cloud',
  'Draw a circle',
];

const DoodleChallenge = ({ onComplete, duration = 2 }: DoodleChallengeProps) => {
  const [prompt, setPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Doodle Challenge 🎨</h2>
        <p className="text-muted-foreground">Express yourself creatively!</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        {!completed ? (
          <>
            <div className="text-center mb-6">
              <p className="text-xl font-semibold text-foreground mb-4">
                Draw: <span className="text-primary">{prompt}</span>
              </p>
              <div className="w-full h-64 border-2 border-dashed border-border rounded-xl bg-muted/30 flex items-center justify-center">
                <p className="text-muted-foreground">Your canvas (draw on paper or digitally!)</p>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                You have {duration} minutes
              </p>
            </div>

            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
            >
              I'm Done!
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-2">Doodle Complete! 🎨</h3>
            <p className="text-muted-foreground">Great creative expression!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DoodleChallenge;
