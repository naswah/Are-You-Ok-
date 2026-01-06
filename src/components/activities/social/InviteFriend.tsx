import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Share2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface InviteFriendProps {
  onComplete: () => void;
  shareable?: boolean;
}

const InviteFriend = ({ onComplete, shareable }: InviteFriendProps) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const inviteLink = `${window.location.origin}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    toast({
      title: 'Link copied!',
      description: 'Share this link with your friend!',
    });
    setTimeout(() => {
      setCopied(false);
      onComplete();
    }, 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Wellness Check-In',
          text: 'Try this wellness check-in tool!',
          url: inviteLink,
        });
        setTimeout(() => onComplete(), 1000);
      } catch (err) {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Invite a Friend 👥</h2>
        <p className="text-muted-foreground">Share wellness with someone you care about</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">👥</div>
          <p className="text-foreground mb-4">
            Share this link with a friend to help them check in with their wellness:
          </p>
          <div className="p-3 bg-muted rounded-lg mb-4">
            <p className="text-sm text-muted-foreground break-all">{inviteLink}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 rounded-xl border-2 border-border hover:bg-muted transition-all flex items-center justify-center gap-2"
          >
            <Copy className="w-5 h-5" />
            {copied ? 'Copied!' : 'Copy Link'}
          </motion.button>
          {shareable && (
            <motion.button
              onClick={handleShare}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              Share
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InviteFriend;
