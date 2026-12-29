/*
# Restore SELECT grant on contact_messages for PostgREST INSERT

1. Problem
- PostgREST requires SELECT privilege on a table to process INSERT with `Prefer: return=representation`.
- The previous migration revoked SELECT, which broke form submissions (HTTP 401 on insert).

2. Changes
- Grant SELECT on contact_messages to anon and authenticated.
- This allows PostgREST to process inserts that return the inserted row.
- RLS still applies: there is NO SELECT policy on contact_messages, so SELECT queries return zero rows.
- INSERT remains the only operation with a policy. UPDATE and DELETE have no policy and no grant.

3. Security
- SELECT grant + no SELECT policy = PostgREST can run the internal read for insert-return, but public SELECT queries return empty.
- UPDATE and DELETE grants remain revoked. No UPDATE or DELETE policies exist. Those operations are fully blocked.
- This is the standard Supabase pattern for write-only tables.
*/

GRANT SELECT, INSERT ON contact_messages TO anon, authenticated;
