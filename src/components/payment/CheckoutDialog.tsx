import { useState } from 'react';
import { X, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { createCheckoutSession } from '@/utils/payment';

interface CheckoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const PREMIUM_PRICE = 9.99;
const PREMIUM_FEATURES = [
  'Guided Box Breathing sessions',
  'Calming Yoga Flow videos',
  'Structured Journaling Prompts',
  'Sleep Meditation guides',
  'Unlimited access to all premium activities',
];

const CheckoutDialog = ({ isOpen, onClose, onSuccess }: CheckoutDialogProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!user || !user.email) {
      toast({
        title: 'Authentication required',
        description: 'Please log in to purchase premium access.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      const successUrl = `${window.location.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${window.location.origin}/payment/cancel`;

      const session = await createCheckoutSession({
        userId: user.id, // Still needed for interface, but Edge Function gets it from auth
        userEmail: user.email || '',
        successUrl,
        cancelUrl,
      });

      if (session?.url) {
        // Redirect to Stripe Checkout
        window.location.href = session.url;
      } else {
        throw new Error('Failed to create checkout session');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast({
        title: 'Payment error',
        description: error.message || 'Failed to start checkout. Please try again.',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] wellness-card border-0 p-0 overflow-hidden max-h-[90vh] overflow-y-auto !top-[50%] !left-[50%] !translate-x-[-50%] !translate-y-[-50%]">
        <div className="absolute inset-0 gradient-calm opacity-50 pointer-events-none" />
        
        <div className="relative z-10 p-6">
          <DialogHeader>
            <div className="flex items-center justify-between mb-4">
              <DialogTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                Unlock Premium
              </DialogTitle>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-muted/50 transition-colors"
                disabled={loading}
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <DialogDescription className="text-base text-muted-foreground">
              Get lifetime access to all premium wellness activities
            </DialogDescription>
          </DialogHeader>

          <div className="my-6 space-y-4">
            {/* Price */}
            <div className="text-center py-4">
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-4xl font-bold text-foreground">${PREMIUM_PRICE}</span>
                <span className="text-muted-foreground">one-time</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Pay once, access forever
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">What's included:</h3>
              <ul className="space-y-2">
                {PREMIUM_FEATURES.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Button */}
          <div className="space-y-3">
            <button
              onClick={handleCheckout}
              disabled={loading || !user}
              className="w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Continue to Checkout
                </>
              )}
            </button>
            
            {!user && (
              <p className="text-xs text-center text-muted-foreground">
                Please log in to purchase premium access
              </p>
            )}
          </div>

          {/* Security note */}
          <p className="text-xs text-center text-muted-foreground mt-4">
            🔒 Secure payment powered by Stripe
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutDialog;
