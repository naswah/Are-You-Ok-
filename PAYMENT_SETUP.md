# Stripe Payment Integration Setup Guide

This guide will help you set up the Stripe payment integration for premium features.

## Prerequisites

1. A Stripe account (sign up at https://stripe.com)
2. Supabase project with Edge Functions enabled
3. Environment variables configured

## Step 1: Database Migration

Run the database migration to add premium fields:

```bash
# If using Supabase CLI
supabase db reset

# Or apply the migration manually in Supabase Dashboard
# Go to SQL Editor and run: supabase/migrations/20260103113100_add_premium_fields.sql
```

## Step 2: Stripe Setup

### 2.1 Create a Product and Price in Stripe

1. Go to Stripe Dashboard → Products
2. Click "Add product"
3. Set:
   - Name: "Premium Wellness Access"
   - Description: "Lifetime access to all premium wellness activities"
   - Pricing: One-time payment of $9.99
4. Copy the **Price ID** (starts with `price_`)

### 2.2 Get Stripe API Keys

1. Go to Stripe Dashboard → Developers → API keys
2. Copy:
   - **Publishable key** (starts with `pk_`)
   - **Secret key** (starts with `sk_`)

### 2.3 Set up Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. Set endpoint URL: `https://[your-project-ref].supabase.co/functions/v1/stripe-webhook`
4. Select events to listen to:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
5. Copy the **Webhook signing secret** (starts with `whsec_`)

## Step 3: Environment Variables

### 3.1 Frontend (.env file)

Create a `.env` file in the project root:

```env
# Supabase
VITE_SUPABASE_URL=https://[your-project-ref].supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=[your-supabase-anon-key]

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_[your-publishable-key]
```

### 3.2 Supabase Edge Functions

Set these secrets in Supabase Dashboard → Project Settings → Edge Functions:

```bash
STRIPE_SECRET_KEY=sk_test_[your-secret-key]
STRIPE_WEBHOOK_SECRET=whsec_[your-webhook-secret]
STRIPE_PREMIUM_PRICE_ID=price_[your-price-id]  # Optional, will use fallback if not set
SUPABASE_URL=https://[your-project-ref].supabase.co
SUPABASE_SERVICE_ROLE_KEY=[your-service-role-key]
```

Or use Supabase CLI:

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_...
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
supabase secrets set STRIPE_PREMIUM_PRICE_ID=price_...
supabase secrets set SUPABASE_URL=https://...
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=...
```

## Step 4: Deploy Edge Functions

You can deploy Edge Functions directly from the Supabase Dashboard (recommended) or use the CLI.

### Option A: Deploy via Supabase Dashboard (Easiest)

1. Go to your Supabase Dashboard → Edge Functions
2. Click "Create a new function" or "New Function"
3. For each function:

   **Function 1: `create-checkout-session`**
   - Function name: `create-checkout-session`
   - Copy and paste the code from `EDGE_FUNCTIONS_CODE.md` (see below)
   - Click "Deploy function"

   **Function 2: `stripe-webhook`**
   - Function name: `stripe-webhook`
   - Copy and paste the code from `EDGE_FUNCTIONS_CODE.md` (see below)
   - Click "Deploy function"

### Option B: Deploy via CLI (Alternative)

Install Supabase CLI using Homebrew (macOS):
```bash
brew install supabase/tap/supabase
```

Or use other methods: https://github.com/supabase/cli#install-the-cli

Then deploy:
```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref [your-project-ref]

# Deploy functions
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

## Step 5: Test the Integration

### 5.1 Test Mode

1. Use Stripe test cards:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
   - Any future expiry date and any CVC

2. Test the flow:
   - Complete a wellness check-in
   - Click on a premium recommendation
   - Complete checkout with test card
   - Verify premium status is activated

### 5.2 Verify Webhook

1. Check Stripe Dashboard → Webhooks → Your endpoint
2. View webhook events and responses
3. Check Supabase logs for Edge Function execution

## Step 6: Go Live

When ready for production:

1. Switch to Stripe Live mode
2. Update environment variables with live keys
3. Update webhook endpoint URL to production
4. Redeploy Edge Functions
5. Test with real payment (small amount)

## Troubleshooting

### Payment not activating premium

1. Check webhook is receiving events in Stripe Dashboard
2. Check Edge Function logs in Supabase Dashboard
3. Verify `STRIPE_WEBHOOK_SECRET` matches the webhook endpoint secret
4. Check database migration was applied correctly

### Checkout session not creating

1. Verify `STRIPE_SECRET_KEY` is set correctly
2. Check Edge Function logs for errors
3. Verify user is authenticated
4. Check `STRIPE_PREMIUM_PRICE_ID` or fallback price_data

### Premium status not updating

1. Check webhook is processing `checkout.session.completed` event
2. Verify user_id is in session metadata
3. Check RLS policies allow updates to profiles table
4. Verify Edge Function has service role key for database access

## Support

For issues:
- Stripe: https://support.stripe.com
- Supabase: https://supabase.com/docs
- Check Edge Function logs in Supabase Dashboard
