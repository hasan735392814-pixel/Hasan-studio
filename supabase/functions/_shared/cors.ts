// MCP clients send protocol headers (MCP-Protocol-Version, mcp-session-id,
// mcp-wire-codec, Last-Event-ID) on every request; browsers preflight those,
// so they must be allow-listed or fetch fails before any request is sent.
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Authorization, X-Client-Info, Apikey, MCP-Protocol-Version, MCP-Session-Id, mcp-wire-codec, Last-Event-ID',
};
