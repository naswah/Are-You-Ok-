import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface GratitudeCardProps {
  onComplete: () => void;
  shareable?: boolean;
  input?: boolean;
  animation?: boolean;
}

const GratitudeCard = ({ onComplete, shareable, input, animation }: GratitudeCardProps) => {
  const { toast } = useToast();
  const [gratitude, setGratitude] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = () => {
    if (!gratitude.trim()) {
      toast({
        title: 'Please enter something',
        description: 'Write what you\'re grateful for.',
        variant: 'destructive',
      });
      return;
    }
    setCompleted(true);
    setTimeout(() => onComplete(), animation ? 2000 : 1000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Gratitude Card',
        text: `I'm grateful for: ${gratitude}`,
      });
    } else {
      navigator.clipboard.writeText(`I'm grateful for: ${gratitude}`);
      toast({
        title: 'Copied to clipboard!',
        description: 'Share your gratitude with others.',
      });
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Gratitude Card 💝</h2>
        <p className="text-muted-foreground">What are you grateful for today?</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto space-y-4">
          {input ? (
            <textarea
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
              placeholder="I'm grateful for..."
              className="w-full min-h-[150px] px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none resize-none"
            />
          ) : (
            <div className="p-6 bg-primary/10 rounded-xl border-2 border-primary/20">
              <p className="text-foreground text-lg">Take a moment to reflect on what you're grateful for.</p>
            </div>
          )}

          <div className="flex gap-3">
            <motion.button
              onClick={handleSubmit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
            >
              Save Gratitude
            </motion.button>
            {shareable && gratitude && (
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-3 rounded-xl border-2 border-border hover:bg-muted transition-all"
              >
                <Share2 className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          {animation && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-4"
            >
              ✨
            </motion.div>
          )}
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Gratitude Saved! 💝</h3>
          <p className="text-muted-foreground">Keep focusing on the positive!</p>
        </motion.div>
      )}
    </div>
  );
};

export default GratitudeCard;
