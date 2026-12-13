/*
# Extend blog post metadata

1. Modified Tables
- `blog_posts.tags` stores searchable blog tags as a text array.
- `blog_posts.keywords` stores SEO keywords as text.

2. Security
- Existing blog row security remains unchanged: public visitors can read posts, while CRM changes require an approved admin.

3. Important Notes
- Both fields are optional so existing posts remain valid.
- Existing blog content and publication states are preserved.
*/

ALTER TABLE blog_posts
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}';

ALTER TABLE blog_posts
  ADD COLUMN IF NOT EXISTS keywords text;
