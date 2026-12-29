/*
# Remove temporary pg_net extension

1. Purpose
- pg_net was enabled solely to probe the deployed portfolio-mcp edge function
  over HTTP during HASAN AI verification. The deployed endpoint URL could not
  be identified from the sandbox, so the extension is no longer needed.

2. Changes
- Drops extension `pg_net`. No tables, data, RLS, or grants are affected.
*/

DROP EXTENSION IF EXISTS pg_net;
