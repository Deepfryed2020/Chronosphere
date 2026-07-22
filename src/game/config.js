const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

// ── Art direction ──────────────────────────────────────────────
export const ART_STYLE = 'photorealistic satellite imagery, NASA Blue Marble style, vibrant natural colors';
export const GAME_PERSPECTIVE = 'orbit';

// ── Globe ─────────────────────────────────────────────────────
export const GLOBE_RADIUS = 2;
export const EARTH_TEXTURE_URL = 'https://media.db.com/images/public/6a5e1347bcc905b76db71601/e4ce7df94_gameimage_6f26ce44.png';

// ── Category colors (hotspot markers) ────────────────────────
export const CATEGORY_COLORS = {
  'archaeological-mystery': '#f59e0b', // amber
  'ancient-civilization': '#3b82f6',   // blue
  'mythological': '#a855f7',            // purple
  'conspiracy': '#ef4444',              // red
  'economic': '#10b981',                // emerald
};

// ── Lat/Lon → 3D position on sphere ──────────────────────────
export function latLonToVec3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

// ── Evidence confidence colors ──────────────────────────────
export const CONFIDENCE_COLORS = {
  high: '#10b981',
  medium: '#f59e0b',
  low: '#ef4444',
};