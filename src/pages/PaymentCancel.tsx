import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import { Helmet } from 'react-helmet';
import FloatingShapes from '@/components/wellness/FloatingShapes';
import Header from '@/components/wellness/Header';
import CheckoutDialog from '@/components/payment/CheckoutDialog';
import { useState } from 'react';

const PaymentCancel = () => {
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleGoHome = () => {
    navigate('/');
  };

  const handleRetry = () => {
    setShowCheckout(true);
  };

  return (
    <>
      <Helmet>
        <title>Payment Cancelled | ARE YOU OK?</title>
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="mb-6"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <XCircle className="w-12 h-12 text-muted-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Payment Cancelled
              </h1>
              <p className="text-muted-foreground mb-6">
                Your payment was cancelled. No charges were made to your account.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <motion.button
                onClick={handleRetry}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Try Again
              </motion.button>

              <motion.button
                onClick={handleGoHome}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 px-6 rounded-xl border-2 border-border text-foreground font-medium hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Return to App
              </motion.button>
            </motion.div>

            <p className="text-xs text-muted-foreground mt-6">
              You can try again anytime. Your premium features will be available after successful payment.
            </p>
          </motion.div>
        </main>

        <CheckoutDialog
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => {
            setShowCheckout(false);
            navigate('/payment/success');
          }}
        />
      </div>
    </>
  );
};

export default PaymentCancel;
