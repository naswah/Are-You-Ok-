import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2024-11-20.acacia',
  httpClient: Stripe.createFetchHttpClient(),
});

const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') || '';

serve(async (req) => {
  try {
    const signature = req.headers.get('stripe-signature');
    if (!signature) {
      return new Response('No signature', { status: 400 });
    }

    const body = await req.text();
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return new Response(`Webhook Error: ${err.message}`, { status: 400 });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Get user_id from metadata
        const userId = session.metadata?.user_id;
        if (!userId) {
          console.error('No user_id in session metadata');
          return new Response('No user_id in metadata', { status: 400 });
        }

        // Update user's premium status
        const { error: profileError } = await supabase
          .from('profiles')
          .update({
            is_premium: true,
            premium_purchased_at: new Date().toISOString(),
          })
          .eq('user_id', userId);

        if (profileError) {
          console.error('Error updating profile:', profileError);
          throw profileError;
        }

        // Create payment record
        const amount = session.amount_total ? session.amount_total / 100 : 0; // Convert from cents
        const currency = session.currency?.toUpperCase() || 'USD';

        const { error: paymentError } = await supabase
          .from('payments')
          .insert({
            user_id: userId,
            amount: amount,
            currency: currency,
            status: 'completed',
            payment_type: 'premium_access',
          });

        if (paymentError) {
          console.error('Error creating payment record:', paymentError);
          // Don't throw - profile update succeeded, payment record is secondary
        }

        console.log(`Premium access activated for user: ${userId}`);
        break;
      }

      case 'payment_intent.succeeded': {
        // Handle successful payment intent if needed
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('PaymentIntent succeeded:', paymentIntent.id);
        break;
      }

      case 'payment_intent.payment_failed': {
        // Handle failed payment
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('PaymentIntent failed:', paymentIntent.id);
        
        // Optionally update payment status in database
        const userId = paymentIntent.metadata?.user_id;
        if (userId) {
          const supabase = createClient(supabaseUrl, supabaseServiceKey);
          await supabase
            .from('payments')
            .insert({
              user_id: userId,
              amount: paymentIntent.amount / 100,
              currency: paymentIntent.currency.toUpperCase(),
              status: 'failed',
              payment_type: 'premium_access',
            });
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error: any) {
    console.error('Webhook handler error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});
