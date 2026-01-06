import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { Recommendation } from '@/types/wellness';
import { useToast } from '@/hooks/use-toast';

interface SimpleActivityProps {
  recommendation: Recommendation;
  onComplete: () => void;
}

const SimpleActivity = ({ recommendation, onComplete }: SimpleActivityProps) => {
  const { toast } = useToast();
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-6xl mb-4"
        >
          {recommendation.icon}
        </motion.div>
        <h2 className="text-2xl font-bold text-foreground mb-2">{recommendation.title}</h2>
        <p className="text-muted-foreground">{recommendation.description}</p>
      </div>

      {!completed ? (
        <div className="space-y-4">
          <div className="wellness-card p-6 text-center">
            <p className="text-foreground mb-4">Click the button below when you've completed this activity.</p>
            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
            >
              Mark as Complete
            </motion.button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </motion.div>
          <h3 className="text-xl font-bold text-foreground mb-2">Activity Complete! 🎉</h3>
          <p className="text-muted-foreground">Great job taking care of yourself!</p>
        </motion.div>
      )}
    </div>
  );
};

export default SimpleActivity;
