import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Recommendation } from '@/types/wellness';
import { Lock, ArrowLeft, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { usePremium } from '@/hooks/usePremium';
import { getRandomRecommendations, getPremiumRecommendations, getScoreRange } from '@/utils/recommendations';
import CheckoutDialog from '@/components/payment/CheckoutDialog';
import AuthDialog from '@/components/auth/AuthDialog';
import ActivityWrapper from '@/components/activities/ActivityWrapper';

interface RecommendationListProps {
  normalizedScore: number;
  onRetake: () => void;
  onBack: () => void;
}

const RecommendationList = ({ normalizedScore, onRetake, onBack }: RecommendationListProps) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const { isPremium } = usePremium();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Recommendation | null>(null);
  
  // Get score range and random recommendations
  const scoreRange = useMemo(() => getScoreRange(normalizedScore), [normalizedScore]);
  const freeRecs = useMemo(() => getRandomRecommendations(scoreRange, 3), [scoreRange]);
  const premiumRecs = useMemo(() => getPremiumRecommendations(), []);

  const handleActivityClick = (rec: Recommendation) => {
    // If premium and user doesn't have access
    if (rec.isPremium && !isPremium) {
      // If not logged in, prompt for login
      if (!user) {
        setShowAuth(true);
        return;
      }
      // If logged in but not premium, show checkout
      setShowCheckout(true);
      return;
    }

    // Open the activity
    setSelectedActivity(rec);
  };

  const handleActivityClose = () => {
    setSelectedActivity(null);
  };

  const handleActivityComplete = () => {
    setSelectedActivity(null);
    toast({
      title: '🎉 Activity Complete!',
      description: 'Great job taking care of yourself!',
    });
  };

  const handleCheckoutSuccess = () => {
    setShowCheckout(false);
    toast({
      title: '🎉 Welcome to Premium!',
      description: 'Your premium access is being activated. Please refresh if needed.',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Your Wellness Toolkit 🌿
        </h2>
        <p className="text-muted-foreground">
          Activities chosen just for you based on how you're feeling
        </p>
      </motion.div>

      {/* Free recommendations */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <span>✨</span> Start Here (Free)
        </h3>
        <div className="grid gap-4">
          {freeRecs.map((rec, index) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleActivityClick(rec)}
              className="wellness-card p-4 flex items-start gap-4 cursor-pointer hover:scale-[1.01] transition-transform"
            >
              <span className="text-3xl">{rec.icon}</span>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{rec.title}</h4>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Premium recommendations */}
      {premiumRecs.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span>🌟</span> Premium Activities
          </h3>
          <div className="grid gap-4">
            {premiumRecs.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={() => handleActivityClick(rec)}
                className={`wellness-card p-4 flex items-start gap-4 cursor-pointer relative overflow-hidden transition-opacity ${
                  isPremium 
                    ? 'opacity-100 hover:scale-[1.01]' 
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {!isPremium && (
                <div className="absolute top-2 right-2">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
                )}
                <span className={`text-3xl ${isPremium ? '' : 'grayscale'}`}>{rec.icon}</span>
                <div>
                  <h4 className="font-semibold text-foreground">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 mt-8"
      >
        <button
          onClick={onBack}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-border text-foreground font-medium hover:bg-muted/50 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Results
        </button>
        <button
          onClick={onRetake}
          className="flex-1 btn-wellness"
        >
          <RotateCcw className="w-5 h-5" />
          Check In Again
        </button>
      </motion.div>

      {/* Activity Wrapper */}
      {selectedActivity && (
        <ActivityWrapper
          recommendation={selectedActivity}
          isOpen={!!selectedActivity}
          onClose={handleActivityClose}
          onComplete={handleActivityComplete}
        />
      )}

      {/* Payment Dialogs */}
      <CheckoutDialog
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        onSuccess={handleCheckoutSuccess}
      />
      <AuthDialog
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onSuccess={() => {
          setShowAuth(false);
          // After login, show checkout if still not premium
          setTimeout(() => {
            if (!isPremium) {
              setShowCheckout(true);
            }
          }, 500);
        }}
      />
    </motion.div>
  );
};

export default RecommendationList;
