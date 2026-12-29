/*
# Create contact_messages table

1. New Tables
- `contact_messages`: messages submitted from the public contact form on the website.
  - `id` (uuid, primary key)
  - `name` (text, required, max 120 characters)
  - `email` (text, required, max 254 characters)
  - `topic` (text, required, max 60 characters): general inquiry, licensing, collaboration, etc.
  - `product_slug` (text, optional): the application the inquiry relates to
  - `message` (text, required, max 5000 characters)
  - `locale` (text, required): 'en' or 'ar', the language the visitor used
  - `created_at` (timestamptz, defaults to now)

2. Security
- Row level security is enabled on `contact_messages`.
- Visitors (anon) and signed-in users may only INSERT new messages. Length and format limits are enforced by the database.
- No role may read, update or delete messages through the public API. Messages are read by the site owner in the Supabase dashboard.

3. Important Notes
- Table is intentionally write-only for the public site.
- Each insert is validated by CHECK constraints, so malformed submissions are rejected even if the browser check is bypassed.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254 AND email LIKE '%_@_%.__%'),
  topic text NOT NULL CHECK (char_length(trim(topic)) BETWEEN 1 AND 60),
  product_slug text CHECK (product_slug IS NULL OR char_length(product_slug) <= 80),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 1 AND 5000),
  locale text NOT NULL CHECK (locale IN ('en', 'ar')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "public_insert_contact_messages" ON contact_messages;
CREATE POLICY "public_insert_contact_messages" ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
