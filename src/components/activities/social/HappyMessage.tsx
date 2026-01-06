import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface HappyMessageProps {
  onComplete: () => void;
  shareable?: boolean;
}

const HappyMessage = ({ onComplete, shareable }: HappyMessageProps) => {
  const { toast } = useToast();
  const [message, setMessage] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleCreate = () => {
    if (!message.trim()) {
      toast({
        title: 'Please enter a message',
        description: 'Write something happy to share!',
        variant: 'destructive',
      });
      return;
    }
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Happy Message',
        text: message,
      });
    } else {
      navigator.clipboard.writeText(message);
      toast({
        title: 'Copied to clipboard!',
        description: 'Share your happy message!',
      });
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Share a Happy Message 💌</h2>
        <p className="text-muted-foreground">Create a beautiful message to share your joy</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your happy message here..."
            className="w-full min-h-[150px] px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none resize-none mb-4"
          />
          <div className="flex gap-3">
            <motion.button
              onClick={handleCreate}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
            >
              Create Card
            </motion.button>
            {shareable && message && (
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
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-4"
          >
            ✨
          </motion.div>
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Message Created! 💌</h3>
          <p className="text-muted-foreground">Spread your happiness!</p>
        </motion.div>
      )}
    </div>
  );
};

export default HappyMessage;
