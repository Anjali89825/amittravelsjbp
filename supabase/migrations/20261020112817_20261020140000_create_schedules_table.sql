/*
# Create trip schedules table

1. New Tables
- `schedules` — tracks scheduled trips/bookings with pickup time, vehicle, driver, and status.

2. Columns
- id (uuid PK)
- customer_name (text, required)
- customer_phone (text, required)
- pickup_location (text, required)
- destination (text, required)
- trip_date (date, required)
- pickup_time (time, required)
- return_date (date, optional — for round trips)
- passengers (int, optional)
- vehicle_type (text, optional)
- driver_name (text, optional)
- driver_phone (text, optional)
- trip_type (text — one-way, round-trip, multi-day)
- status (text — scheduled, in-progress, completed, cancelled)
- fare_amount (text, optional)
- notes (text, optional)
- created_at, updated_at (timestamps)

3. Security
- RLS enabled.
- Only admin users can view, create, edit, or delete schedules.
- No public access — schedules are internal operational data.

4. Important Notes
- Schedules are separate from leads but can be created from confirmed leads.
- The status field tracks the trip through its lifecycle.
*/

CREATE TABLE IF NOT EXISTS schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  pickup_location text NOT NULL,
  destination text NOT NULL,
  trip_date date NOT NULL,
  pickup_time time NOT NULL DEFAULT '09:00',
  return_date date,
  passengers int,
  vehicle_type text,
  driver_name text,
  driver_phone text,
  trip_type text NOT NULL DEFAULT 'one-way',
  status text NOT NULL DEFAULT 'scheduled',
  fare_amount text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admins_select_schedules" ON schedules;
CREATE POLICY "admins_select_schedules" ON schedules FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admins_insert_schedules" ON schedules;
CREATE POLICY "admins_insert_schedules" ON schedules FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admins_update_schedules" ON schedules;
CREATE POLICY "admins_update_schedules" ON schedules FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admins_delete_schedules" ON schedules;
CREATE POLICY "admins_delete_schedules" ON schedules FOR DELETE
  TO authenticated USING (public.is_admin());

CREATE INDEX IF NOT EXISTS idx_schedules_trip_date ON schedules(trip_date);
CREATE INDEX IF NOT EXISTS idx_schedules_status ON schedules(status);
