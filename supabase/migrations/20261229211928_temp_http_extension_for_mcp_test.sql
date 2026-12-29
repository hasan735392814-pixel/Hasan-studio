/*
# Temporary pg_net extension for live MCP endpoint verification

1. Purpose
- Enable `pg_net` (async HTTP client) solely so this session can issue real
  HTTP requests to the deployed `portfolio-mcp` edge function and verify
  initialize / tools/list / all six tools/call methods over actual HTTP.

2. Changes
- Creates extension `pg_net` in schema `extensions`.
- No tables, no RLS changes, no data changes.

3. Security
- No grants or policies affected. Extension will be dropped after tests.
*/

CREATE EXTENSION IF NOT EXISTS pg_net;
