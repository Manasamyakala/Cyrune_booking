-- Grant PostgREST service_role access to website_leads
GRANT ALL ON TABLE public.website_leads TO service_role;
REVOKE ALL ON TABLE public.website_leads FROM anon, authenticated;
