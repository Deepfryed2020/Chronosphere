/**
 * Universal entity type configuration.
 * Maps every node_type to an icon, label, and color for consistent rendering
 * across the EntityPanel, KnowledgeNetwork, search results, and 3D scene.
 */
export const ENTITY_TYPE_CONFIG = {
  site:           { icon: '🏛️', label: 'Archaeological Site', color: '#f59e0b' },
  city:           { icon: '🏙️', label: 'City',               color: '#3b82f6' },
  nation:         { icon: '🗺️', label: 'Nation',             color: '#22c55e' },
  figure:         { icon: '👤', label: 'Historical Figure',  color: '#a855f7' },
  family:         { icon: '👑', label: 'Family / Dynasty',   color: '#ec4899' },
  empire:         { icon: '🦅', label: 'Empire',             color: '#f59e0b' },
  civilization:   { icon: '🌐', label: 'Civilization',       color: '#06b6d4' },
  war:            { icon: '⚔️', label: 'War / Conflict',    color: '#ef4444' },
  event:          { icon: '📅', label: 'Historical Event',   color: '#8b5cf6' },
  company:        { icon: '🏢', label: 'Company',            color: '#10b981' },
  bank:           { icon: '🏦', label: 'Bank',               color: '#0ea5e9' },
  commodity:      { icon: '💎', label: 'Commodity',          color: '#fbbf24' },
  currency:       { icon: '💰', label: 'Currency',           color: '#84cc16' },
  trade:          { icon: '🛤️', label: 'Trade Route',        color: '#f97316' },
  technology:     { icon: '⚙️', label: 'Technology',         color: '#6366f1' },
  concept:        { icon: '💭', label: 'Concept',            color: '#8b5cf6' },
  religion:       { icon: '🕊️', label: 'Religion',           color: '#f43f5e' },
  organization:   { icon: '🏗️', label: 'Organization',       color: '#14b8a6' },
  artifact:       { icon: '🏺', label: 'Artifact',           color: '#d946ef' },
  infrastructure: { icon: '🚧', label: 'Infrastructure',      color: '#64748b' },
  default:        { icon: '📋', label: 'Entity',             color: '#94a3b8' },
};

/** Confidence level metadata for DB-backed entities */
export const CONFIDENCE_LEVELS = {
  primary_source:  { label: 'Primary Source',    color: '#10b981', score: 95 },
  peer_reviewed:   { label: 'Peer Reviewed',     color: '#10b981', score: 90 },
  academic:        { label: 'Academic',          color: '#3b82f6', score: 80 },
  consensus:       { label: 'Consensus',         color: '#3b82f6', score: 70 },
  debated:         { label: 'Debated',           color: '#f59e0b', score: 50 },
  speculative:     { label: 'Speculative',       color: '#f59e0b', score: 30 },
  legend:          { label: 'Legend',            color: '#a855f7', score: 15 },
  mythology:       { label: 'Mythology',         color: '#a855f7', score: 10 },
  popular:         { label: 'Popular Culture',   color: '#ec4899', score: 25 },
};