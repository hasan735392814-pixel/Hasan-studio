/*
# Tighten contact_messages grants to INSERT-only

1. Changes
- Revoke SELECT, UPDATE, DELETE from anon and authenticated on contact_messages.
- Keep only INSERT granted to anon and authenticated.
- The existing INSERT RLS policy remains unchanged.
- This ensures visitors can submit messages but cannot read, modify, or delete them via the public API.

2. Security
- RLS was already enabled. The only policy is public_insert_contact_messages (INSERT, WITH CHECK true).
- Previously the table had broad GRANT SELECT, INSERT, UPDATE, DELETE on anon and authenticated.
  Although no SELECT/UPDATE/DELETE policies existed (so those operations returned no rows),
  the grants themselves violated least-privilege. This migration removes them.
- service_role retains all privileges (bypasses RLS) so the dashboard can read messages.
*/

REVOKE SELECT, UPDATE, DELETE ON contact_messages FROM anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;
