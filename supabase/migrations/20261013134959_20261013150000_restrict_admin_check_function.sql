/*
# Restrict the admin authorization function

1. Modified Functions
- `public.is_admin()` is callable only by authenticated sessions.

2. Security
- Removes anonymous and default public execution rights from the admin authorization function.
- Keeps execution available to signed-in users so database policies can verify CRM access.

3. Important Notes
- No data is changed.
- The admin allowlist and existing row-level policies remain unchanged.
*/

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
