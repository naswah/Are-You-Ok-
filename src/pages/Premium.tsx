import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lock } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { usePremium } from '@/hooks/usePremium';
import { premiumRecommendations } from '@/data/recommendations';
import { Recommendation } from '@/types/wellness';
import ActivityWrapper from '@/components/activities/ActivityWrapper';
import CheckoutDialog from '@/components/payment/CheckoutDialog';
import AuthDialog from '@/components/auth/AuthDialog';
import { useToast } from '@/hooks/use-toast';
import FloatingShapes from '@/components/wellness/FloatingShapes';
import Header from '@/components/wellness/Header';

const Premium = () => {
  const { user } = useAuth();
  const { isPremium, isLoading } = usePremium();
  const { toast } = useToast();
  const [selectedActivity, setSelectedActivity] = useState<Recommendation | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const handleActivityClick = (rec: Recommendation) => {
    if (!isPremium) {
      if (!user) {
        setShowAuth(true);
        return;
      }
      setShowCheckout(true);
      return;
    }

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
    <>
      <Helmet>
        <title>Premium Activities | ARE YOU OK?</title>
        <meta name="description" content="Access all premium wellness activities designed to support your mental health journey." />
      </Helmet>

      <div className="min-h-screen gradient-hero relative overflow-hidden">
        <FloatingShapes />
        <Header />

        <main className="relative z-10 min-h-screen px-4 py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-semibold text-primary">Premium</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Premium Wellness Activities
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Access exclusive guided sessions, extended practices, and personalized wellness tools designed to support your mental health journey.
              </p>
            </motion.div>

            {/* Premium Status Check */}
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading...</p>
              </div>
            ) : !isPremium ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="wellness-card p-8 text-center max-w-2xl mx-auto mb-8"
              >
                <Lock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Unlock Premium Access
                </h2>
                <p className="text-muted-foreground mb-6">
                  Upgrade to premium to access all {premiumRecommendations.length} exclusive wellness activities.
                </p>
                <motion.button
                  onClick={() => {
                    if (!user) {
                      setShowAuth(true);
                    } else {
                      setShowCheckout(true);
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2 mx-auto"
                >
                  <Sparkles className="w-5 h-5" />
                  Upgrade to Premium
                </motion.button>
              </motion.div>
            ) : null}

            {/* Premium Activities Grid */}
            {isPremium && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {premiumRecommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => handleActivityClick(rec)}
                    className="wellness-card p-6 flex items-start gap-4 cursor-pointer hover:scale-[1.02] transition-transform relative overflow-hidden group"
                  >
                    {/* Premium Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="px-2 py-1 rounded-full bg-primary/20 border border-primary/30">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                    </div>

                    <span className="text-4xl">{rec.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {rec.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                      <div className="mt-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          <Sparkles className="w-3 h-3" />
                          Premium
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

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
                setTimeout(() => {
                  if (!isPremium) {
                    setShowCheckout(true);
                  }
                }, 500);
              }}
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default Premium;
