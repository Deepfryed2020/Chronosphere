const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect } from 'react';

const EVENT_ICONS = {
  founding: '🏛️', construction: '🏗️', coronation: '👑', migration: '🚶',
  treaty: '📜', discovery: '🔍', collapse: '💥', excavation: '⛏️',
  battle: '⚔️', reform: '📋', invention: '⚙️', death: '⚰️', birth: '👶', other: '📌',
};

const IMPORTANCE_COLORS = {
  critical: '#ef4444', major: '#f59e0b', minor: '#3b82f6', background: '#6b7280',
};

/**
 * Loads and displays TimelineEvent records from the database for a given entity slug.
 * Events are sorted chronologically by sort_year.
 */
export function EntityTimeline({ slug }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) { setLoading(false); return; }
    setLoading(true);
    db.entities.timelineevent.filter({ entity_slug: slug })
      .then((result) => {
        setEvents(result.sort((a, b) => (a.sort_year || 0) - (b.sort_year || 0)));
        setLoading(false);
      })
      .catch(() => {
        setEvents([]);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="text-white/40 text-xs flex items-center gap-2">
        <div className="w-3 h-3 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
        Loading timeline...
      </div>
    );
  }
  if (events.length === 0) return null;

  return (
    <div>
      <h4 className="text-white/50 text-[10px] uppercase tracking-wider font-semibold mb-2">
        📅 Timeline — {events.length} {events.length === 1 ? 'event' : 'events'}
      </h4>
      <div className="space-y-0">
        {events.map((event, i) => {
          const icon = EVENT_ICONS[event.event_type] || '📌';
          const color = IMPORTANCE_COLORS[event.importance] || '#6b7280';
          return (
            <div key={i} className="flex gap-2.5 group">
              {/* Timeline line + dot */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="w-2.5 h-2.5 rounded-full mt-1 ring-2 ring-white/10"
                  style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}40` }}
                />
                {i < events.length - 1 && <div className="w-px flex-1 bg-white/10 min-h-[20px]" />}
              </div>
              {/* Event content */}
              <div className="flex-1 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs">{icon}</span>
                  <span className="text-white text-xs font-medium">{event.title}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-white/40 text-[10px] font-mono">{event.date_label}</span>
                  {event.location && <span className="text-white/30 text-[10px]">📍 {event.location}</span>}
                </div>
                {event.description && (
                  <p className="text-white/60 text-[11px] leading-relaxed mt-1">{event.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}