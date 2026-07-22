const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { createClientFromRequest } from "npm:@base44/sdk";

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { query } = await req.json();

    if (!query || query.trim().length < 2) {
      return Response.json({ results: [], count: 0 });
    }

    // Fetch all nodes (up to 500) and filter in-memory for semantic search
    const nodes = await db.asServiceRole.entities.HistoricalNode.list("-created_date", 500);

    const q = query.toLowerCase();
    const results = nodes
      .filter(
        (n) =>
          n.name?.toLowerCase().includes(q) ||
          n.summary?.toLowerCase().includes(q) ||
          n.region?.toLowerCase().includes(q) ||
          n.tags?.toLowerCase().includes(q) ||
          n.aliases?.toLowerCase().includes(q) ||
          n.description?.toLowerCase().includes(q)
      )
      .slice(0, 20)
      .map((n) => ({
        id: n.slug || n.id,
        name: n.name,
        type: n.node_type,
        summary: n.summary,
        region: n.region,
        yearLabel: n.year_label,
        era: n.era,
      }));

    return Response.json({ results, count: results.length });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});