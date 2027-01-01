CREATE TABLE public.experience_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  occasion text NOT NULL,
  preferred_date date,
  guests integer,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.experience_enquiries TO service_role;
ALTER TABLE public.experience_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX experience_enquiries_created_at_idx ON public.experience_enquiries (created_at DESC);