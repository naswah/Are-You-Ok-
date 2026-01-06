import { loadStripe } from '@stripe/stripe-js';
import { supabase } from '@/integrations/supabase/client';

const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

if (!STRIPE_PUBLISHABLE_KEY) {
  console.warn('VITE_STRIPE_PUBLISHABLE_KEY is not set');
}

// Initialize Stripe
export const getStripe = () => {
  if (!STRIPE_PUBLISHABLE_KEY) {
    throw new Error('Stripe publishable key is not configured');
  }
  return loadStripe(STRIPE_PUBLISHABLE_KEY);
};

export interface CreateCheckoutSessionParams {
  userId: string;
  userEmail: string;
  successUrl: string;
  cancelUrl: string;
}

/**
 * Create a Stripe checkout session via Supabase Edge Function
 * This function calls a backend endpoint that creates the session securely
 */
export const createCheckoutSession = async (
  params: CreateCheckoutSessionParams
): Promise<{ sessionId: string; url: string } | null> => {
  try {
    // Get the current session for authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error('User must be authenticated to create checkout session');
    }

    // Call the Supabase Edge Function
    const { data, error } = await supabase.functions.invoke('create-checkout-session', {
      body: {
        userEmail: params.userEmail,
        successUrl: params.successUrl,
        cancelUrl: params.cancelUrl,
      },
    });

    if (error) {
      console.error('Edge function error:', error);
      throw new Error(error.message || 'Failed to create checkout session');
    }

    if (!data?.sessionId || !data?.url) {
      throw new Error('Invalid response from checkout session creation');
    }

    return {
      sessionId: data.sessionId,
      url: data.url,
    };
  } catch (error: any) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

/**
 * Alternative: Create checkout session directly (requires backend API)
 * This is a fallback if Edge Functions are not available
 */
export const createCheckoutSessionDirect = async (
  params: CreateCheckoutSessionParams
): Promise<{ sessionId: string; url: string } | null> => {
  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const data = await response.json();
    return {
      sessionId: data.sessionId,
      url: data.url,
    };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};
