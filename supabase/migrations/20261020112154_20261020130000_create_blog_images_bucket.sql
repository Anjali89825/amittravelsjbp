/*
# Create blog images storage bucket

1. New Storage Buckets
- `blog-images` — public bucket for blog post featured images uploaded from the admin panel.

2. Security
- Public read access (anyone can view blog images).
- Only admin users (verified via is_admin function) can upload, update, or delete images.

3. Important Notes
- Images are stored with a timestamp-based filename to avoid collisions.
- The bucket is public so blog images load without signed URLs on the public website.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_read_blog_images" ON storage.objects;
CREATE POLICY "public_read_blog_images" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "admins_insert_blog_images" ON storage.objects;
CREATE POLICY "admins_insert_blog_images" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'blog-images' AND public.is_admin());

DROP POLICY IF EXISTS "admins_update_blog_images" ON storage.objects;
CREATE POLICY "admins_update_blog_images" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'blog-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'blog-images' AND public.is_admin());

DROP POLICY IF EXISTS "admins_delete_blog_images" ON storage.objects;
CREATE POLICY "admins_delete_blog_images" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'blog-images' AND public.is_admin());
