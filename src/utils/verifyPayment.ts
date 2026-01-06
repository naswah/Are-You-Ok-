import { supabase } from '@/integrations/supabase/client';
import { loadStripe } from '@stripe/stripe-js';

const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

/**
 * Verify payment session and update database if webhook hasn't processed it yet
 * This is a fallback mechanism in case webhook fails or isn't configured
 */
export const verifyAndUpdatePayment = async (sessionId: string, userId: string): Promise<{
  success: boolean;
  alreadyProcessed: boolean;
  error?: string;
}> => {
  try {
    // Check if payment already exists
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (existingPayment) {
      return { success: true, alreadyProcessed: true };
    }

    // Verify session with Stripe
    if (!STRIPE_PUBLISHABLE_KEY) {
      throw new Error('Stripe publishable key not configured');
    }

    const stripe = await loadStripe(STRIPE_PUBLISHABLE_KEY);
    if (!stripe) {
      throw new Error('Failed to load Stripe');
    }

    // Call our Edge Function to verify the session
    const { data, error } = await supabase.functions.invoke('verify-payment-session', {
      body: {
        sessionId,
        userId,
      },
    });

    if (error) {
      console.error('Edge function error details:', error);
      // If error has a message, use it; otherwise provide a helpful message
      const errorMessage = error.message || 
        (error.context?.status === 404 ? 'Function not found. Please deploy verify-payment-session function.' :
         error.context?.status === 401 ? 'Authentication failed. Please make sure you are logged in.' :
         'Failed to verify payment. Please check function logs.');
      throw new Error(errorMessage);
    }

    if (data?.success) {
      return { success: true, alreadyProcessed: data.alreadyProcessed || false };
    }

    return { success: false, alreadyProcessed: false, error: data?.error || 'Verification failed' };
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return { success: false, alreadyProcessed: false, error: error.message };
  }
};
