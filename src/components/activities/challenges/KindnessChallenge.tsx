import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const kindnessActs = [
  'Send a kind message to a friend',
  'Compliment someone today',
  'Hold the door open for someone',
  'Smile at a stranger',
  'Write a thank you note',
  'Help someone with a task',
  'Share something positive',
  'Listen actively to someone',
];

interface KindnessChallengeProps {
  onComplete: () => void;
  random?: boolean;
}

const KindnessChallenge = ({ onComplete, random }: KindnessChallengeProps) => {
  const [selectedAct, setSelectedAct] = useState(
    random ? kindnessActs[Math.floor(Math.random() * kindnessActs.length)] : kindnessActs[0]
  );
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Random Act of Kindness 💚</h2>
        <p className="text-muted-foreground">Spread kindness today!</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        {!completed ? (
          <>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">💚</div>
              <p className="text-lg font-semibold text-foreground mb-4">
                {selectedAct}
              </p>
              <p className="text-sm text-muted-foreground">
                Complete this act of kindness and mark it done!
              </p>
            </div>

            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
            >
              I've Done It!
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-2">Kindness Complete! 💚</h3>
            <p className="text-muted-foreground">Thank you for spreading kindness!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default KindnessChallenge;
