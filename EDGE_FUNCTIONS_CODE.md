# Edge Functions Code for Supabase Dashboard

Copy and paste these codes directly into the Supabase Dashboard when creating Edge Functions.

---

## Function 1: create-checkout-session

**Function Name:** `create-checkout-session`

**Code to paste:**

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2024-11-20.acacia',
  httpClient: Stripe.createFetchHttpClient(),
});

const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

const PREMIUM_PRICE_ID = Deno.env.get('STRIPE_PREMIUM_PRICE_ID') || '';

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    // Get authorization header - Supabase automatically adds Bearer token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Get apikey from headers - Supabase automatically includes the anon key here
    const apikey = req.headers.get('apikey') || req.headers.get('x-api-key');
    
    // Use the apikey from headers (anon key) or service role key to verify JWT
    // The apikey header contains the anon key when called from frontend
    const anonKey = apikey || supabaseServiceKey;
    
    // Create Supabase client to verify JWT
    const supabaseClient = createClient(supabaseUrl, anonKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    // Verify user is authenticated
    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      console.error('Auth error:', userError);
      return new Response(
        JSON.stringify({ error: 'Unauthorized', details: userError?.message }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Use service role client for database operations
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Parse request body
    const { userEmail, successUrl, cancelUrl } = await req.json();

    if (!userEmail || !successUrl || !cancelUrl) {
      return new Response(
        JSON.stringify({ error: 'Missing required parameters' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check if user already has premium
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_premium')
      .eq('user_id', user.id)
      .maybeSingle();

    if (profile?.is_premium) {
      return new Response(
        JSON.stringify({ error: 'User already has premium access' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: PREMIUM_PRICE_ID || undefined,
          quantity: 1,
          // Fallback if price_id is not set - use price_data
          ...(PREMIUM_PRICE_ID ? {} : {
            price_data: {
              currency: 'usd',
              product_data: {
                name: 'Premium Wellness Access',
                description: 'Lifetime access to all premium wellness activities',
              },
              unit_amount: 999, // $9.99 in cents
            },
          }),
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: userEmail,
      metadata: {
        user_id: user.id,
        type: 'premium_access',
      },
    });

    return new Response(
      JSON.stringify({
        sessionId: session.id,
        url: session.url,
      }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error('Error creating checkout session:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 500,
      }
    );
  }
});
```

---

## Function 2: stripe-webhook

**Function Name:** `stripe-webhook`

**Code to paste:**

```typescript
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
```

---

## How to Deploy:

1. **Go to Supabase Dashboard** → Your Project → **Edge Functions**

2. **Create First Function:**
   - Click "Create a new function" or "New Function"
   - Function name: `create-checkout-session`
   - Delete the default code
   - Paste the first code block above
   - Click "Deploy function"

3. **Create Second Function:**
   - Click "Create a new function" again
   - Function name: `stripe-webhook`
   - Delete the default code
   - Paste the second code block above
   - Click "Deploy function"

4. **Set Secrets:**
   - Go to Edge Functions → **Secrets**
   - Add these secrets:
     - `STRIPE_SECRET_KEY` = `sk_test_...` (from Stripe)
     - `STRIPE_WEBHOOK_SECRET` = `whsec_...` (from Stripe webhook)
     - `STRIPE_PREMIUM_PRICE_ID` = `price_...` (optional, from Stripe product)
     - `SUPABASE_URL` = Your Supabase project URL
     - `SUPABASE_SERVICE_ROLE_KEY` = Your service role key (from Supabase Settings → API)
   
   **Note:** The anon key is automatically passed in the request headers by Supabase, so you don't need to add it as a secret.

3. **Create Third Function (Optional - Fallback):**
   - Click "Create a new function" again
   - Function name: `verify-payment-session`
   - Delete the default code
   - Paste the third code block below
   - **IMPORTANT:** Before deploying, go to the function settings and **disable "Verify JWT with legacy secret"** (same as you did for create-checkout-session)
   - Click "Deploy function"

---

## Function 3: verify-payment-session (Fallback)

**Function Name:** `verify-payment-session`

**Code to paste:**

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2024-11-20.acacia',
  httpClient: Stripe.createFetchHttpClient(),
});

const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    // Get authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Get apikey from headers
    const apikey = req.headers.get('apikey') || req.headers.get('x-api-key');
    const anonKey = apikey || supabaseServiceKey;
    
    // Verify user is authenticated
    const supabaseClient = createClient(supabaseUrl, anonKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Parse request body
    const { sessionId, userId } = await req.json();

    if (!sessionId || !userId) {
      return new Response(
        JSON.stringify({ error: 'Missing sessionId or userId' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verify user owns this session
    if (user.id !== userId) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Retrieve session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return new Response(
        JSON.stringify({ error: 'Payment not completed', success: false }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Use service role client for database operations
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Check if already processed
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (existingPayment) {
      return new Response(
        JSON.stringify({ success: true, alreadyProcessed: true }),
        { headers: { 'Content-Type': 'application/json' }, status: 200 }
      );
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
    const amount = session.amount_total ? session.amount_total / 100 : 0;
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
      // Don't throw - profile update succeeded
    }

    return new Response(
      JSON.stringify({ success: true, alreadyProcessed: false }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error('Verify payment error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error', success: false }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 500,
      }
    );
  }
});
```

---

## IMPORTANT: Set Up Stripe Webhook

**The webhook is required for automatic payment processing. Here's how to set it up:**

1. **Go to Stripe Dashboard** → Developers → Webhooks
2. **Click "Add endpoint"**
3. **Endpoint URL:** `https://[your-project-ref].supabase.co/functions/v1/stripe-webhook`
   - Replace `[your-project-ref]` with your Supabase project reference
   - Example: `https://uudgqkudrpuiztwknqcg.supabase.co/functions/v1/stripe-webhook`
4. **Select events to listen to:**
   - `checkout.session.completed` ✅ (Required)
   - `payment_intent.succeeded` (Optional)
   - `payment_intent.payment_failed` (Optional)
5. **Click "Add endpoint"**
6. **Copy the Webhook signing secret** (starts with `whsec_`)
7. **Add it as a secret** in Supabase Edge Functions → Secrets:
   - Name: `STRIPE_WEBHOOK_SECRET`
   - Value: `whsec_...` (the secret you copied)

**Note:** If the webhook isn't set up, users can still verify their payment manually using the "Verify Payment Now" button on the success page (requires the `verify-payment-session` function to be deployed).

That's it! Your functions are now deployed and ready to use.
