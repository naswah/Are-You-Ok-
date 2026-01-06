-- Add premium status fields to profiles table
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS is_premium BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS premium_purchased_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

-- Create index for premium users lookup
CREATE INDEX IF NOT EXISTS idx_profiles_is_premium ON public.profiles(is_premium);

-- Add comment for documentation
COMMENT ON COLUMN public.profiles.is_premium IS 'Whether the user has purchased premium access';
COMMENT ON COLUMN public.profiles.premium_purchased_at IS 'Timestamp when premium was purchased';
COMMENT ON COLUMN public.profiles.stripe_customer_id IS 'Stripe customer ID for future use';
