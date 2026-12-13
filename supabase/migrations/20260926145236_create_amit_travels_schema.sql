/*
# Create Amit Travels database schema

1. New Tables
- `leads` — booking inquiries from website/chatbot. Public can INSERT (no auth), admin can SELECT/UPDATE/DELETE.
- `fleet` — vehicle catalog (Swift Dzire, Ertiga, Innova Crysta, Tempo Traveller, Urbania). Public can SELECT, admin can CRUD.
- `destinations` — spiritual & outstation destinations from Jabalpur. Public SELECT, admin CRUD.
- `packages` — tour packages. Public SELECT, admin CRUD.
- `blog_posts` — blog articles. Public SELECT, admin CRUD.
- `reviews` — customer reviews. Public SELECT, admin CRUD.

2. Security
- RLS enabled on ALL tables.
- leads: anon+authenticated INSERT (public booking form), authenticated-only SELECT/UPDATE/DELETE (admin).
- All catalog tables: anon+authenticated SELECT (public display), authenticated-only INSERT/UPDATE/DELETE (admin management).

3. Notes
- No user_id columns — admin access is controlled by authenticated role (admin signs in via Supabase auth).
- leads table has a `source` column tracking where the lead came from (website, whatsapp, google, organic, social, direct).
- leads has a `status` column for CRM pipeline tracking (new, contacted, quoted, confirmed, completed, cancelled).
*/

-- LEADS TABLE
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  pickup text,
  destination text,
  travel_date date,
  passengers int,
  vehicle_type text,
  trip_type text,
  notes text,
  source text NOT NULL DEFAULT 'website',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_leads" ON leads;
CREATE POLICY "auth_select_leads" ON leads FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads" ON leads FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads" ON leads FOR DELETE
  TO authenticated USING (true);

-- FLEET TABLE
CREATE TABLE IF NOT EXISTS fleet (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  seats text NOT NULL,
  image_url text,
  features text[] DEFAULT '{}',
  available boolean DEFAULT true,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fleet ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_fleet" ON fleet;
CREATE POLICY "anon_select_fleet" ON fleet FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_fleet" ON fleet;
CREATE POLICY "auth_insert_fleet" ON fleet FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_fleet" ON fleet;
CREATE POLICY "auth_update_fleet" ON fleet FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_fleet" ON fleet;
CREATE POLICY "auth_delete_fleet" ON fleet FOR DELETE
  TO authenticated USING (true);

-- DESTINATIONS TABLE
CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL DEFAULT 'outstation',
  image_url text,
  description text,
  travel_info text,
  vehicles text[] DEFAULT '{}',
  seo_title text,
  seo_description text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_destinations" ON destinations;
CREATE POLICY "anon_select_destinations" ON destinations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_destinations" ON destinations;
CREATE POLICY "auth_insert_destinations" ON destinations FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_destinations" ON destinations;
CREATE POLICY "auth_update_destinations" ON destinations FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_destinations" ON destinations;
CREATE POLICY "auth_delete_destinations" ON destinations FOR DELETE
  TO authenticated USING (true);

-- PACKAGES TABLE
CREATE TABLE IF NOT EXISTS packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  destination text NOT NULL,
  image_url text,
  description text,
  vehicle_options text[] DEFAULT '{}',
  published boolean DEFAULT true,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE packages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_packages" ON packages;
CREATE POLICY "anon_select_packages" ON packages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_packages" ON packages;
CREATE POLICY "auth_insert_packages" ON packages FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_packages" ON packages;
CREATE POLICY "auth_update_packages" ON packages FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_packages" ON packages;
CREATE POLICY "auth_delete_packages" ON packages FOR DELETE
  TO authenticated USING (true);

-- BLOG_POSTS TABLE
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text,
  category text,
  featured_image text,
  seo_title text,
  meta_description text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_blog" ON blog_posts;
CREATE POLICY "anon_select_blog" ON blog_posts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_blog" ON blog_posts;
CREATE POLICY "auth_insert_blog" ON blog_posts FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_blog" ON blog_posts;
CREATE POLICY "auth_update_blog" ON blog_posts FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_blog" ON blog_posts;
CREATE POLICY "auth_delete_blog" ON blog_posts FOR DELETE
  TO authenticated USING (true);

-- REVIEWS TABLE
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL,
  rating int NOT NULL DEFAULT 5,
  content text NOT NULL,
  featured boolean DEFAULT false,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reviews" ON reviews;
CREATE POLICY "anon_select_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_reviews" ON reviews;
CREATE POLICY "auth_insert_reviews" ON reviews FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_reviews" ON reviews;
CREATE POLICY "auth_update_reviews" ON reviews FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_reviews" ON reviews;
CREATE POLICY "auth_delete_reviews" ON reviews FOR DELETE
  TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fleet_sort ON fleet(sort_order);
CREATE INDEX IF NOT EXISTS idx_destinations_type ON destinations(type);
CREATE INDEX IF NOT EXISTS idx_packages_published ON packages(published);
CREATE INDEX IF NOT EXISTS idx_blog_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_reviews_featured ON reviews(featured);
