import { useState } from 'react';
import { LAYER_GROUPS } from '@/game/data';
import { EVIDENCE_CATEGORIES } from '@/game/knowledge-graph';

/**
 * Left sidebar with grouped knowledge layers + evidence category filters.
 */
export function LayerPanel({ activeLayers, onToggle, evidenceFilters, onToggleEvidence }) {
  const [expandedGroups, setExpandedGroups] = useState(new Set(['academic', 'economic']));
  const [showEvidence, setShowEvidence] = useState(false);

  const toggleGroup = (groupId) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  return (
    <div className="absolute left-3 top-20 sm:top-24 pointer-events-auto max-h-[calc(100vh-140px)] overflow-y-auto">
      <div className="bg-black/40 backdrop-blur-md rounded-xl p-2 sm:p-3 border border-white/10 w-[170px] sm:w-[210px]">
        {/* Knowledge Layers */}
        <div className="text-white/40 text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold mb-2 px-1">
          Knowledge Layers
        </div>
        <div className="space-y-0.5">
          {LAYER_GROUPS.map((group) => {
            const isExpanded = expandedGroups.has(group.id);
            return (
              <div key={group.id}>
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center gap-1.5 px-1.5 py-1 hover:bg-white/5 rounded transition"
                >
                  <span className="text-white/40 text-[9px] w-2">{isExpanded ? '▼' : '▶'}</span>
                  <span className="text-xs">{group.icon}</span>
                  <span className="text-white/70 text-[11px] sm:text-xs font-medium flex-1 text-left">{group.label}</span>
                </button>
                {isExpanded && (
                  <div className="ml-4 mt-0.5 space-y-0.5">
                    {group.layers.map((layer) => {
                      const active = activeLayers.has(layer.id);
                      return (
                        <button
                          key={layer.id}
                          onClick={() => onToggle(layer.id)}
                          className={`w-full flex items-center gap-1.5 px-1.5 py-1 rounded transition ${active ? 'bg-white/8' : 'hover:bg-white/5'}`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active ? 'opacity-100' : 'opacity-30'}`}
                            style={{ backgroundColor: layer.color, boxShadow: active ? `0 0 6px ${layer.color}` : 'none' }}
                          />
                          <span className={`text-[10px] sm:text-[11px] truncate ${active ? 'text-white' : 'text-white/50'}`}>
                            {layer.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Evidence Filters */}
        <div className="mt-3 pt-2 border-t border-white/10">
          <button
            onClick={() => setShowEvidence(!showEvidence)}
            className="w-full flex items-center gap-1.5 px-1 py-1 hover:bg-white/5 rounded transition"
          >
            <span className="text-white/40 text-[9px] w-2">{showEvidence ? '▼' : '▶'}</span>
            <span className="text-xs">🔍</span>
            <span className="text-white/70 text-[11px] sm:text-xs font-medium">Evidence Filters</span>
          </button>
          {showEvidence && (
            <div className="ml-4 mt-1 space-y-0.5">
              {Object.entries(EVIDENCE_CATEGORIES).map(([key, cat]) => {
                const active = !evidenceFilters || evidenceFilters.has(key);
                return (
                  <button
                    key={key}
                    onClick={() => onToggleEvidence?.(key)}
                    className={`w-full flex items-center gap-1.5 px-1.5 py-1 rounded transition ${active ? 'bg-white/8' : 'hover:bg-white/5'}`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active ? 'opacity-100' : 'opacity-30'}`}
                      style={{ backgroundColor: cat.color, boxShadow: active ? `0 0 6px ${cat.color}` : 'none' }}
                    />
                    <span className={`text-[10px] sm:text-[11px] ${active ? 'text-white' : 'text-white/50'}`}>
                      {cat.icon} {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}