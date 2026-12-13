/*
# Add admin email to allowlist

1. Modified Tables
- `admin_users` — adds amittravelsjbp@gmail.com as an approved admin email.

2. Security
- No policy changes. Only the admin allowlist record is added.

3. Important Notes
- Idempotent: uses ON CONFLICT to avoid duplicates.
- Authentication still uses Supabase Auth; this only controls dashboard authorization.
*/

INSERT INTO admin_users (email)
VALUES ('amittravelsjbp@gmail.com')
ON CONFLICT (email) DO NOTHING;
