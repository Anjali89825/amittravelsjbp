/*
# Add protected admin access and job listings

1. New Tables
- `admin_users` stores the email addresses allowed to enter and manage the CRM.
- `jobs` stores job listings with title, company, location, type, salary, description, requirements, application link, and publication state.

2. Security
- Enables RLS on both new tables.
- Only the configured admin allowlist can read or change CRM data.
- Public visitors can read published jobs only.
- Public visitors cannot read admin allowlist records or unpublished jobs.
- Existing CRM write policies are narrowed from any authenticated account to approved admins.

3. Important Notes
- Authentication still uses Supabase email/password sessions.
- The admin allowlist is separate from authentication, so a normal signed-in user cannot access CRM features.
- The requested admin email is added to the allowlist; its password is never stored in application code or this migration.
*/

CREATE TABLE IF NOT EXISTS admin_users (
  email text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE lower(email) = lower((auth.jwt() ->> 'email'))
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

DROP POLICY IF EXISTS "admins_read_admin_users" ON admin_users;
CREATE POLICY "admins_read_admin_users" ON admin_users FOR SELECT
  TO authenticated USING (public.is_admin());

INSERT INTO admin_users (email)
VALUES ('anjaliworkstation@gmail.com')
ON CONFLICT (email) DO NOTHING;

CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company_name text NOT NULL DEFAULT 'Amit Travels',
  location text NOT NULL,
  job_type text NOT NULL,
  salary text,
  description text NOT NULL,
  requirements text,
  application_link text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_published_jobs" ON jobs;
CREATE POLICY "public_read_published_jobs" ON jobs FOR SELECT
  TO anon, authenticated USING (published = true OR public.is_admin());

DROP POLICY IF EXISTS "admins_insert_jobs" ON jobs;
CREATE POLICY "admins_insert_jobs" ON jobs FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admins_update_jobs" ON jobs;
CREATE POLICY "admins_update_jobs" ON jobs FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admins_delete_jobs" ON jobs;
CREATE POLICY "admins_delete_jobs" ON jobs FOR DELETE
  TO authenticated USING (public.is_admin());

CREATE INDEX IF NOT EXISTS idx_jobs_published ON jobs(published);
CREATE INDEX IF NOT EXISTS idx_jobs_created ON jobs(created_at DESC);

DROP POLICY IF EXISTS "auth_select_leads" ON leads;
CREATE POLICY "auth_select_leads" ON leads FOR SELECT
  TO authenticated USING (public.is_admin());
DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads" ON leads FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads" ON leads FOR DELETE
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "auth_insert_fleet" ON fleet;
CREATE POLICY "auth_insert_fleet" ON fleet FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_update_fleet" ON fleet;
CREATE POLICY "auth_update_fleet" ON fleet FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_fleet" ON fleet;
CREATE POLICY "auth_delete_fleet" ON fleet FOR DELETE
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "auth_insert_destinations" ON destinations;
CREATE POLICY "auth_insert_destinations" ON destinations FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_update_destinations" ON destinations;
CREATE POLICY "auth_update_destinations" ON destinations FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_destinations" ON destinations;
CREATE POLICY "auth_delete_destinations" ON destinations FOR DELETE
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "auth_insert_packages" ON packages;
CREATE POLICY "auth_insert_packages" ON packages FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_update_packages" ON packages;
CREATE POLICY "auth_update_packages" ON packages FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_packages" ON packages;
CREATE POLICY "auth_delete_packages" ON packages FOR DELETE
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "auth_insert_blog" ON blog_posts;
CREATE POLICY "auth_insert_blog" ON blog_posts FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_update_blog" ON blog_posts;
CREATE POLICY "auth_update_blog" ON blog_posts FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_blog" ON blog_posts;
CREATE POLICY "auth_delete_blog" ON blog_posts FOR DELETE
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "auth_insert_reviews" ON reviews;
CREATE POLICY "auth_insert_reviews" ON reviews FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_update_reviews" ON reviews;
CREATE POLICY "auth_update_reviews" ON reviews FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "auth_delete_reviews" ON reviews;
CREATE POLICY "auth_delete_reviews" ON reviews FOR DELETE
  TO authenticated USING (public.is_admin());
