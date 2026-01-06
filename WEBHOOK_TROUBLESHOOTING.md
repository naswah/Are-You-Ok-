# Payment Verification Troubleshooting

## Error: "Edge Function returned a non-2xx status code"

If you're getting this error when clicking "Verify Payment Now", check the following:

### 1. Is the function deployed?
- Go to Supabase Dashboard → Edge Functions
- Check if `verify-payment-session` function exists
- If not, deploy it using the code from `EDGE_FUNCTIONS_CODE.md`

### 2. Is JWT verification disabled?
- Click on the `verify-payment-session` function
- Go to Settings/Configuration
- **Disable "Verify JWT with legacy secret"** (set it to OFF)
- This is the same setting you disabled for `create-checkout-session`

### 3. Are all secrets configured?
Make sure these secrets are set in Edge Functions → Secrets:
- `STRIPE_SECRET_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

### 4. Check function logs
- Go to Supabase Dashboard → Edge Functions → `verify-payment-session`
- Click on "Logs" or "Invocations"
- Look for error messages that will tell you what went wrong

### 5. Common errors and fixes

**Error: "Function not found" (404)**
- The function isn't deployed. Deploy it from `EDGE_FUNCTIONS_CODE.md`

**Error: "Unauthorized" (401)**
- JWT verification is enabled. Disable it in function settings.
- Or you're not logged in. Make sure you're authenticated.

**Error: "Missing sessionId or userId" (400)**
- This shouldn't happen, but check browser console for details.

**Error: "Payment not completed" (400)**
- The Stripe session hasn't been paid yet. Wait a moment and try again.

### 6. Alternative: Set up webhook (Recommended)
Instead of manual verification, set up the Stripe webhook:
1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://[your-project-ref].supabase.co/functions/v1/stripe-webhook`
3. Select event: `checkout.session.completed`
4. Copy webhook secret and add as `STRIPE_WEBHOOK_SECRET` in Supabase
5. Deploy `stripe-webhook` function

This way, payments are processed automatically without manual verification.
