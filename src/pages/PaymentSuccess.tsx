import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { usePremium } from '@/hooks/usePremium';
import { verifyAndUpdatePayment } from '@/utils/verifyPayment';
import { useToast } from '@/hooks/use-toast';
import FloatingShapes from '@/components/wellness/FloatingShapes';
import Header from '@/components/wellness/Header';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isPremium, checkPremiumStatus, isLoading } = usePremium();
  const { toast } = useToast();
  const [checking, setChecking] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Check premium status after a short delay to allow webhook to process
    const checkStatus = async () => {
      if (user) {
        // Wait a bit for webhook to process
        await new Promise(resolve => setTimeout(resolve, 2000));
        await checkPremiumStatus();
        
        // If still not premium and we have a session ID, try to verify manually
        if (!isPremium && sessionId) {
          const result = await verifyAndUpdatePayment(sessionId, user.id);
          if (result.success) {
            await checkPremiumStatus();
            if (result.alreadyProcessed) {
              toast({
                title: 'Payment already processed',
                description: 'Your premium access is active.',
              });
            } else {
              toast({
                title: 'Payment verified! 🎉',
                description: 'Your premium access has been activated.',
              });
            }
          }
        }
        
        setChecking(false);
      } else {
        setChecking(false);
      }
    };

    checkStatus();
  }, [user, checkPremiumStatus, sessionId, isPremium, toast]);

  const handleManualVerify = async () => {
    if (!user || !sessionId) return;
    
    setVerifying(true);
    const result = await verifyAndUpdatePayment(sessionId, user.id);
    
    if (result.success) {
      await checkPremiumStatus();
      toast({
        title: result.alreadyProcessed ? 'Already processed' : 'Payment verified! 🎉',
        description: 'Your premium access has been activated.',
      });
    } else {
      const errorMsg = result.error || 'Could not verify payment.';
      console.error('Verification error:', errorMsg);
      toast({
        title: 'Verification failed',
        description: errorMsg.includes('not found') 
          ? 'Function not deployed. Please deploy verify-payment-session function in Supabase.'
          : errorMsg.includes('Authentication')
          ? 'Please make sure you are logged in and try again.'
          : errorMsg,
        variant: 'destructive',
      });
    }
    
    setVerifying(false);
  };

  const handleContinue = () => {
    navigate('/premium');
  };

  return (
    <>
      <Helmet>
        <title>Payment Successful | ARE YOU OK?</title>
      </Helmet>

      <div className="min-h-screen gradient-hero relative overflow-hidden">
        <FloatingShapes />
        <Header />

        <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full wellness-card text-center"
          >
            {checking || isLoading ? (
              <div className="py-12">
                <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  Processing Your Payment
                </h1>
                <p className="text-muted-foreground">
                  Please wait while we activate your premium access...
                </p>
              </div>
            ) : (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="mb-6"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Payment Successful! 🎉
                  </h1>
                  <p className="text-muted-foreground mb-6">
                    Thank you for your purchase. Your premium access is now active.
                  </p>
                </motion.div>

                {isPremium ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-xl bg-primary/10 border-2 border-primary/20">
                      <Sparkles className="w-8 h-8 mx-auto mb-2 text-primary" />
                      <h2 className="font-semibold text-foreground mb-1">
                        Premium Activated!
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        You now have access to all premium wellness activities.
                      </p>
                    </div>

                    <motion.button
                      onClick={handleContinue}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      Start Exploring Premium Features
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-xl bg-muted border-2 border-border">
                      <p className="text-sm text-muted-foreground mb-4">
                        Your payment was successful, but premium access is still being activated.
                        This usually takes a few moments.
                      </p>
                      <p className="text-xs text-muted-foreground mb-4">
                        Session ID: {sessionId || 'N/A'}
                      </p>
                      <motion.button
                        onClick={handleManualVerify}
                        disabled={verifying}
                        whileHover={{ scale: verifying ? 1 : 1.02 }}
                        whileTap={{ scale: verifying ? 1 : 0.98 }}
                        className="w-full py-2 px-4 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {verifying ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-4 h-4" />
                            Verify Payment Now
                          </>
                        )}
                      </motion.button>
                    </div>

                    <motion.button
                      onClick={handleContinue}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
                    >
                      Return to App
                    </motion.button>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </main>
      </div>
    </>
  );
};

export default PaymentSuccess;
