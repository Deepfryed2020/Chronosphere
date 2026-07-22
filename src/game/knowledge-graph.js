const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { HISTORICAL_SITES } from '@/game/data';
import { EXTRA_NODES, EDGES } from '@/game/graph-data';

// ═══════════════════════════════════════════════════════════════
// Node types — every entity in the world history graph
// ═══════════════════════════════════════════════════════════════
export const NODE_TYPES = {
  site:           { icon: '📍', color: '#3b82f6', label: 'Historical Site' },
  city:           { icon: '🏙️', color: '#06b6d4', label: 'City' },
  nation:         { icon: '🗺️', color: '#0ea5e9', label: 'Nation' },
  figure:         { icon: '👤', color: '#f59e0b', label: 'Historical Figure' },
  family:         { icon: '👪', color: '#fb923c', label: 'Family / Dynasty' },
  empire:         { icon: '🏰', color: '#dc2626', label: 'Empire' },
  civilization:    { icon: '🏛️', color: '#10b981', label: 'Civilization' },
  war:            { icon: '⚔️', color: '#ef4444', label: 'War' },
  event:          { icon: '📅', color: '#f87171', label: 'Historical Event' },
  company:        { icon: '🏢', color: '#8b5cf6', label: 'Company' },
  bank:           { icon: '🏦', color: '#a78bfa', label: 'Bank' },
  commodity:      { icon: '📦', color: '#eab308', label: 'Commodity' },
  currency:       { icon: '🪙', color: '#fbbf24', label: 'Currency' },
  trade:          { icon: '💰', color: '#eab308', label: 'Trade Route' },
  technology:     { icon: '⚙️', color: '#06b6d4', label: 'Technology' },
  concept:        { icon: '💡', color: '#8b5cf6', label: 'Concept / Theory' },
  religion:       { icon: '🕊️', color: '#a855f7', label: 'Religion / Belief' },
  organization:   { icon: '🗝️', color: '#ec4899', label: 'Organization' },
  artifact:       { icon: '🏺', color: '#f97316', label: 'Artifact' },
  infrastructure:  { icon: '🏗️', color: '#78716c', label: 'Infrastructure' },
};

// ═══════════════════════════════════════════════════════════════
// Evidence categories — every edge carries one of these
// ═══════════════════════════════════════════════════════════════
export const EVIDENCE_CATEGORIES = {
  established: { label: 'Established',     color: '#10b981', icon: '✓' },
  likely:      { label: 'Likely',          color: '#84cc16', icon: '○' },
  supported:   { label: 'Supported',       color: '#06b6d4', icon: '◇' },
  disputed:    { label: 'Disputed',        color: '#f59e0b', icon: '⚠' },
  speculative: { label: 'Speculative',     color: '#f97316', icon: '?' },
  legend:      { label: 'Legend',          color: '#a855f7', icon: '☆' },
  popular:     { label: 'Popular Culture', color: '#ef4444', icon: '★' },
};

export const EDGE_CATEGORY_COLORS = Object.fromEntries(
  Object.entries(EVIDENCE_CATEGORIES).map(([k, v]) => [k, v.color])
);

// ═══════════════════════════════════════════════════════════════
// Relationship types — typed edges with direction-aware labels
// ═══════════════════════════════════════════════════════════════
export const RELATIONSHIP_TYPES = {
  built_by:         { label: 'built by',            reverseLabel: 'built',           category: 'established' },
  located_in:       { label: 'located in',          reverseLabel: 'contains',        category: 'established' },
  related_to:       { label: 'related to',          reverseLabel: 'related to',      category: 'established' },
  influenced_by:    { label: 'influenced by',       reverseLabel: 'influenced',      category: 'established' },
  evolved_from:     { label: 'evolved from',        reverseLabel: 'influenced',      category: 'established' },
  traded_with:      { label: 'traded',              reverseLabel: 'traded with',     category: 'established' },
  conquered_by:     { label: 'conquered by',        reverseLabel: 'conquered',       category: 'established' },
  participated_in:  { label: 'participated in',     reverseLabel: 'involved',         category: 'established' },
  discovered_by:    { label: 'discovered by',       reverseLabel: 'discovered',      category: 'established' },
  created:          { label: 'created',             reverseLabel: 'created by',      category: 'established' },
  destroyed:        { label: 'destroyed',           reverseLabel: 'destroyed by',    category: 'established' },
  suppressed:       { label: 'suppressed',          reverseLabel: 'suppressed by',    category: 'established' },
  sanctioned_by:   { label: 'sanctioned by',       reverseLabel: 'sanctioned',       category: 'established' },
  headquartered_in: { label: 'based in',            reverseLabel: 'base of',          category: 'established' },
  visited:          { label: 'visited',              reverseLabel: 'visited by',      category: 'established' },
  affected_by:      { label: 'affected by',         reverseLabel: 'affected',         category: 'established' },
  founded:          { label: 'founded',             reverseLabel: 'founded by',      category: 'established' },
  controlled:       { label: 'controlled',          reverseLabel: 'controlled by',    category: 'established' },
  colonized:        { label: 'colonized',           reverseLabel: 'colonized by',     category: 'established' },
  produced_in:      { label: 'produced in',          reverseLabel: 'produces',          category: 'established' },
  transported_via:  { label: 'transported via',     reverseLabel: 'transports',       category: 'established' },
  enabled:          { label: 'enabled',             reverseLabel: 'enabled by',      category: 'established' },
  enabled_by:       { label: 'enabled by',          reverseLabel: 'enabled',          category: 'established' },
  relied_on:        { label: 'relied on',           reverseLabel: 'sustained',        category: 'established' },
  theorized_by:     { label: 'theorized about by',  reverseLabel: 'theorized about', category: 'speculative' },
  claimed_connection: { label: 'claimed link to',  reverseLabel: 'claimed by',      category: 'popular' },
  searched_for:     { label: 'searched for',       reverseLabel: 'searched by',     category: 'speculative' },
  popularized_by:   { label: 'popularized by',     reverseLabel: 'popularized',     category: 'popular' },
};

// ═══════════════════════════════════════════════════════════════
// Investigation categories — for "Grey History" investigation nodes
// ═══════════════════════════════════════════════════════════════
export const INVESTIGATION_CATEGORIES = {
  'ancient-origins':         { label: 'Ancient Origins',         icon: '🏛️', color: '#a855f7' },
  'financial-power':         { label: 'Financial Power',         icon: '🏦', color: '#eab308' },
  'intelligence-operations': { label: 'Intelligence Operations', icon: '🕵️', color: '#1e40af' },
  'political-power':         { label: 'Political Power',         icon: '⚖️', color: '#dc2626' },
  'military-empire':         { label: 'Military & Empire',        icon: '⚔️', color: '#ef4444' },
  'corporate-control':       { label: 'Corporate Control',       icon: '🏢', color: '#8b5cf6' },
  'secret-programs':         { label: 'Secret Programs',         icon: '🔒', color: '#7c3aed' },
  'information-control':     { label: 'Information Control',     icon: '📡', color: '#06b6d4' },
  'emerging-tech':           { label: 'Emerging Technology',     icon: '🤖', color: '#10b981' },
};

// ═══════════════════════════════════════════════════════════════
// Trade routes — visualized as arcs on the 3D globe
// ═══════════════════════════════════════════════════════════════
export let TRADE_ROUTES = [
  { id: 'silk-road', name: 'Silk Road', color: '#eab308',
    waypoints: [{ lat: 34.3, lon: 108.9 }, { lat: 39.7, lon: 66.9 }, { lat: 33.3, lon: 44.4 }, { lat: 33.5, lon: 36.3 }, { lat: 41.0, lon: 28.9 }] },
  { id: 'spice-trade', name: 'Spice Route', color: '#f97316',
    waypoints: [{ lat: 11.3, lon: 75.9 }, { lat: 12.8, lon: 45.0 }, { lat: 31.2, lon: 29.9 }, { lat: 41.9, lon: 12.5 }] },
  { id: 'trans-saharan-trade', name: 'Trans-Saharan Trade', color: '#10b981',
    waypoints: [{ lat: 16.8, lon: -3.0 }, { lat: 22.0, lon: 5.0 }, { lat: 36.8, lon: 10.2 }, { lat: 31.2, lon: 29.9 }] },
  { id: 'indian-ocean-trade', name: 'Indian Ocean Trade', color: '#06b6d4',
    waypoints: [{ lat: -4.0, lon: 39.7 }, { lat: 11.3, lon: 75.9 }, { lat: 2.2, lon: 102.3 }, { lat: 24.9, lon: 118.6 }] },
  { id: 'amber-road', name: 'Amber Road', color: '#fbbf24',
    waypoints: [{ lat: 54.3, lon: 18.6 }, { lat: 50.1, lon: 14.4 }, { lat: 48.2, lon: 16.4 }, { lat: 41.9, lon: 12.5 }] },
  { id: 'incense-route', name: 'Incense Route', color: '#c084fc',
    waypoints: [{ lat: 15.3, lon: 44.2 }, { lat: 30.3, lon: 35.4 }, { lat: 31.5, lon: 34.5 }, { lat: 31.2, lon: 29.9 }] },
  { id: 'tea-horse-road', name: 'Tea Horse Road', color: '#84cc16',
    waypoints: [{ lat: 25.0, lon: 100.2 }, { lat: 29.6, lon: 91.1 }, { lat: 27.5, lon: 89.6 }, { lat: 22.6, lon: 88.4 }] },
  { id: 'viking-routes', name: 'Viking Trade Routes', color: '#60a5fa',
    waypoints: [{ lat: 59.9, lon: 10.8 }, { lat: 58.5, lon: 31.3 }, { lat: 41.0, lon: 28.9 }, { lat: 33.3, lon: 44.4 }] },
  { id: 'hanseatic-league', name: 'Hanseatic League', color: '#93c5fd',
    waypoints: [{ lat: 58.5, lon: 31.3 }, { lat: 53.9, lon: 10.7 }, { lat: 51.2, lon: 3.2 }, { lat: 51.5, lon: -0.1 }] },
  { id: 'colonial-shipping', name: 'Colonial Shipping', color: '#10b981',
    waypoints: [{ lat: 51.5, lon: -0.1 }, { lat: -33.9, lon: 18.4 }, { lat: 19.1, lon: 72.9 }, { lat: 1.3, lon: 103.8 }, { lat: 22.3, lon: 114.2 }] },
];

// ═══════════════════════════════════════════════════════════════
// Mutable graph cache — starts with hardcoded data, can be
// replaced by entity data loaded from the Base44 database.
// ═══════════════════════════════════════════════════════════════
const _initialNodes = [
  ...HISTORICAL_SITES.map((s) => ({ ...s, type: 'site' })),
  ...EXTRA_NODES,
];
const _initialEdges = [...EDGES];

let _allNodes = _initialNodes;
let _nodeMap = new Map(_allNodes.map((n) => [n.id, n]));
let _allEdges = _initialEdges;

// ═══════════════════════════════════════════════════════════════
// Async load — replaces the cache with entity data from the
// Base44 database. Falls back to hardcoded data on failure.
// ═══════════════════════════════════════════════════════════════
export async function loadGraphFromDB() {
  try {
    const { base44 } = await import('@/api/base44Client');
    const [nodes, connections, routes] = await Promise.all([
      db.entities.historicalnode.list('-created_date', 500),
      db.entities.connection.list('-created_date', 500),
      db.entities.traderoute.list('-created_date', 100),
    ]);

    if (nodes.length > 0) {
      _allNodes = nodes.map((n) => ({
        ...n,
        id: n.slug || n.name.toLowerCase().replace(/\s+/g, '-'),
        type: n.node_type,
        yearLabel: n.year_label,
        startDate: n.start_date,
        endDate: n.end_date,
        evidenceScore: n.evidence_score,
        confidenceLevel: n.confidence_level,
        sourceReferences: n.source_references,
        officialExplanation: n.official_explanation,
        alternativeNarratives: n.alternative_narratives,
        evidenceSupporting: n.evidence_supporting,
        evidenceAgainst: n.evidence_against,
        incentiveAnalysis: n.incentive_analysis,
        keyQuestions: n.key_questions,
        investigationCategory: n.investigation_category,
      }));
      _nodeMap = new Map(_allNodes.map((n) => [n.id, n]));
    }

    if (connections.length > 0) {
      _allEdges = connections.map((c) => ({
        from: c.from_node_id,
        to: c.to_node_id,
        type: c.connection_type,
        category: c.category,
        description: c.description,
        confidence: c.confidence,
        startDate: c.start_date,
        endDate: c.end_date,
        sources: c.sources,
        notes: c.notes,
      }));
    }

    if (routes && routes.length > 0) {
      TRADE_ROUTES = routes.map((r) => ({
        id: r.slug || r.name.toLowerCase().replace(/\s+/g, '-'),
        name: r.name,
        color: r.color || '#eab308',
        waypoints: typeof r.waypoints === 'string' ? JSON.parse(r.waypoints) : r.waypoints || [],
      }));
    }

    return { nodeCount: _allNodes.length, edgeCount: _allEdges.length, routeCount: TRADE_ROUTES.length, fromDB: true };
  } catch (e) {
    console.warn('[knowledge-graph] DB load failed, using hardcoded data:', e);
    return { nodeCount: _allNodes.length, edgeCount: _allEdges.length, fallback: true };
  }
}

// ═══════════════════════════════════════════════════════════════
// Synchronous helpers — work off the mutable cache
// ═══════════════════════════════════════════════════════════════
export function getAllNodes() {
  return _allNodes;
}

export function findNode(id) {
  return _nodeMap.get(id);
}

export function getEdgesForNode(nodeId) {
  return _allEdges.filter((e) => e.from === nodeId || e.to === nodeId);
}

export function getNeighbors(nodeId, evidenceFilters = null) {
  const edges = getEdgesForNode(nodeId);
  return edges
    .map((edge) => {
      const isFrom = edge.from === nodeId;
      const otherId = isFrom ? edge.to : edge.from;
      const otherNode = _nodeMap.get(otherId);
      const relType = RELATIONSHIP_TYPES[edge.type];
      if (!relType || !otherNode) return null;

      const category = edge.category || relType.category;
      if (evidenceFilters && !evidenceFilters.has(category)) return null;

      return {
        node: otherNode,
        edge,
        label: isFrom ? relType.label : relType.reverseLabel,
        category,
      };
    })
    .filter(Boolean);
}

// Traverse the graph following specific relationship types
export function getFlow(nodeId, relTypes, maxDepth = 3) {
  const visited = new Set([nodeId]);
  const result = [];
  const queue = [{ id: nodeId, depth: 0 }];

  while (queue.length > 0) {
    const { id, depth } = queue.shift();
    if (depth >= maxDepth) continue;

    const edges = getEdgesForNode(id);
    for (const edge of edges) {
      if (!relTypes.includes(edge.type)) continue;
      const otherId = edge.from === id ? edge.to : edge.from;
      if (!visited.has(otherId)) {
        visited.add(otherId);
        const node = _nodeMap.get(otherId);
        if (node) {
          result.push({ node, depth: depth + 1, edge });
          queue.push({ id: otherId, depth: depth + 1 });
        }
      }
    }
  }
  return result;
}

export const ECONOMIC_REL_TYPES = [
  'traded_with', 'controlled', 'funded', 'founded', 'produced_in',
  'transported_via', 'relied_on', 'colonized', 'created',
];

export const INFLUENCE_REL_TYPES = [
  'influenced_by', 'enabled', 'enabled_by', 'evolved_from',
  'related_to', 'created',
];