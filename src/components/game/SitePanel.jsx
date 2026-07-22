import { useState, useMemo } from 'react';
import { CONFIDENCE_COLORS } from '@/game/config';
import { KnowledgeNetwork } from '@/components/game/KnowledgeNetwork';
import { getNeighbors, NODE_TYPES, EDGE_CATEGORY_COLORS } from '@/game/knowledge-graph';

const PERSPECTIVE_TABS = [
  { id: 'consensus',   label: 'Consensus',   icon: '📜' },
  { id: 'alternative', label: 'Alternative',  icon: '🔮' },
  { id: 'mythology',   label: 'Mythology',    icon: '🐉' },
  { id: 'conspiracy',  label: 'Conspiracy',   icon: '🕵️' },
];

/**
 * Right-side sliding panel showing multi-perspective site analysis.
 * Includes: tabbed perspectives, evidence meter, mysteries, connections.
 * View mode toggles between detailed view and contradiction (side-by-side) view.
 */
export function SitePanel({ site, viewMode, onViewModeChange, onNavigateNode, evidenceFilters, onClose }) {
  const [activeTab, setActiveTab] = useState('consensus');

  const perspective = site.perspectives[activeTab];
  const confidenceColor = CONFIDENCE_COLORS[perspective?.confidence] || '#f59e0b';

  return (
    <div className="absolute top-16 sm:top-20 right-3 bottom-32 sm:bottom-36 w-[calc(100%-1.5rem)] sm:w-96 pointer-events-auto animate-slide-in">
      <div className="h-full bg-[#0a0e1a]/90 backdrop-blur-xl rounded-xl border border-white/15 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-3 sm:p-4 border-b border-white/10 flex-shrink-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h2 className="text-white font-heading text-base sm:text-lg font-bold leading-tight">
                {site.name}
              </h2>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {site.region && <><span className="text-white/50 text-xs">{site.region}</span><span className="text-white/30 text-xs">·</span></>}
                <span className="text-white/50 text-xs">{site.yearLabel}</span>
                {site.category && <><span className="text-white/30 text-xs">·</span><span className="text-blue-400 text-xs">{site.category.replace(/-/g, ' ')}</span></>}
                {!site.category && site.type && <><span className="text-white/30 text-xs">·</span><span className="text-purple-400 text-xs">{NODE_TYPES[site.type]?.label || site.type}</span></>}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/40 hover:text-white transition p-1 flex-shrink-0"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Summary */}
          <p className="text-white/60 text-xs sm:text-sm mt-2 leading-relaxed">
            {site.summary}
          </p>

          {/* View mode toggle */}
          <div className="flex gap-1 mt-3 bg-white/5 rounded-lg p-1">
            {site.perspectives && (
              <button
                onClick={() => onViewModeChange('globe')}
                className={`flex-1 text-[10px] sm:text-xs py-1.5 rounded transition ${
                  viewMode === 'globe' ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/70'
                }`}
              >
                Detailed
              </button>
            )}
            {site.perspectives && (
              <button
                onClick={() => onViewModeChange('contradiction')}
                className={`flex-1 text-[10px] sm:text-xs py-1.5 rounded transition ${
                  viewMode === 'contradiction' ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/70'
                }`}
              >
                ⚖️ Compare
              </button>
            )}
            <button
              onClick={() => onViewModeChange('network')}
              className={`flex-1 text-[10px] sm:text-xs py-1.5 rounded transition ${
                viewMode === 'network' ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/70'
              }`}
            >
              🕸️ Network
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
          {viewMode === 'network' ? (
            <div className="space-y-3">
              <KnowledgeNetwork nodeId={site.id} onNavigate={onNavigateNode} evidenceFilters={evidenceFilters} />
            </div>
          ) : viewMode === 'contradiction' && site.perspectives ? (
            <ContradictionView site={site} />
          ) : site.perspectives ? (
            <>
              {/* Perspective tabs */}
              <div className="flex gap-1 flex-wrap">
                {PERSPECTIVE_TABS.map((tab) => {
                  const p = site.perspectives[tab.id];
                  if (!p) return null;
                  const color = CONFIDENCE_COLORS[p.confidence] || '#f59e0b';
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`text-[11px] sm:text-xs px-2.5 py-1.5 rounded-lg transition flex items-center gap-1 ${
                        activeTab === tab.id
                          ? 'bg-white/15 text-white'
                          : 'bg-white/5 text-white/50 hover:text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <span>{tab.icon}</span>
                      <span>{tab.label}</span>
                      <span
                        className="w-1.5 h-1.5 rounded-full ml-0.5"
                        style={{ backgroundColor: color }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active perspective content */}
              {perspective && (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white text-sm font-semibold">{perspective.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-wider text-white/40">Confidence</span>
                      <div className="flex items-center gap-1">
                        <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: perspective.confidence === 'high' ? '90%' : perspective.confidence === 'medium' ? '55%' : '25%',
                              backgroundColor: confidenceColor,
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-medium" style={{ color: confidenceColor }}>
                          {perspective.confidence}
                        </span>
                      </div>
                    </div>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                      {perspective.summary}
                    </p>
                  </div>

                  {/* Key points */}
                  {perspective.keyPoints && perspective.keyPoints.length > 0 && (
                    <div>
                      <h4 className="text-white/50 text-[10px] uppercase tracking-wider font-semibold mb-1.5">
                        Key Points
                      </h4>
                      <ul className="space-y-1.5">
                        {perspective.keyPoints.map((point, i) => (
                          <li key={i} className="flex gap-2 text-white/70 text-xs sm:text-sm leading-relaxed">
                            <span className="text-white/30 mt-0.5">▸</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Criticisms */}
                  {perspective.criticisms && (
                    <div className="bg-red-500/5 border border-red-500/15 rounded-lg p-2.5">
                      <h4 className="text-red-400/80 text-[10px] uppercase tracking-wider font-semibold mb-1">
                        ⚠️ Criticisms & Counter-Evidence
                      </h4>
                      <p className="text-white/60 text-xs leading-relaxed">{perspective.criticisms}</p>
                    </div>
                  )}

                  {/* Sources */}
                  {perspective.sources && perspective.sources.length > 0 && (
                    <div>
                      <h4 className="text-white/50 text-[10px] uppercase tracking-wider font-semibold mb-1.5">
                        Sources
                      </h4>
                      <ul className="space-y-1">
                        {perspective.sources.map((source, i) => (
                          <li key={i} className="text-white/50 text-xs leading-relaxed flex gap-1.5">
                            <span className="text-white/20">•</span>
                            <span className="italic">{source}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Evidence Meter */}
              <EvidenceMeter evidence={site.evidence} />

              {/* Mysteries */}
              {site.mysteries && site.mysteries.length > 0 && (
                <div>
                  <h4 className="text-amber-400/80 text-[10px] uppercase tracking-wider font-semibold mb-1.5">
                    ❓ Unresolved Mysteries
                  </h4>
                  <ul className="space-y-1.5">
                    {site.mysteries.map((m, i) => (
                      <li key={i} className="text-white/60 text-xs leading-relaxed flex gap-2">
                        <span className="text-amber-400/40">?</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Knowledge Graph Connections */}
              <KnowledgeGraphConnections nodeId={site.id} onNavigate={onNavigateNode} onViewNetwork={() => onViewModeChange('network')} />

              {/* Disclaimer */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 mt-4">
                <p className="text-white/40 text-[10px] leading-relaxed">
                  ℹ️ This information is presented for educational analysis and critical thinking.
                  Claims are attributed to their sources and communities. Contested interpretations
                  are clearly labeled and not presented as established fact.
                </p>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="bg-white/5 rounded-lg p-3">
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">{site.summary}</p>
              </div>
              <KnowledgeNetwork nodeId={site.id} onNavigate={onNavigateNode} evidenceFilters={evidenceFilters} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Knowledge graph connections — shows graph edges as clickable chips.
 */
function KnowledgeGraphConnections({ nodeId, onNavigate, onViewNetwork }) {
  const neighbors = useMemo(() => getNeighbors(nodeId), [nodeId]);
  if (!neighbors || neighbors.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <h4 className="text-blue-400/80 text-[10px] uppercase tracking-wider font-semibold">
          🕸️ Knowledge Network — {neighbors.length} links
        </h4>
        <button
          onClick={onViewNetwork}
          className="text-blue-400 text-[10px] hover:text-blue-300 transition"
        >
          View Graph →
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {neighbors.map((conn, i) => {
          const nType = NODE_TYPES[conn.node.type] || NODE_TYPES.site;
          const catColor = EDGE_CATEGORY_COLORS[conn.category];
          return (
            <button
              key={i}
              onClick={() => onNavigate?.(conn.node.id)}
              className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg px-2 py-1 transition group"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: catColor }} />
              <span className="text-white/70 text-[11px] group-hover:text-white">
                {nType.icon} {conn.node.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Evidence meter — visualizes the strength of available evidence.
 */
function EvidenceMeter({ evidence }) {
  const metrics = [
    { key: 'sourceCount',             label: 'Source Count',          value: Math.min(evidence.sourceCount * 12, 100), raw: `${evidence.sourceCount}` },
    { key: 'evidenceQuality',         label: 'Evidence Quality',      value: evidence.evidenceQuality, raw: `${evidence.evidenceQuality}%` },
    { key: 'expertAgreement',         label: 'Expert Agreement',       value: evidence.expertAgreement, raw: `${evidence.expertAgreement}%` },
    { key: 'datingReliability',       label: 'Dating Reliability',     value: evidence.datingReliability, raw: `${evidence.datingReliability}%` },
    { key: 'historicalDocumentation', label: 'Documentation',          value: evidence.historicalDocumentation, raw: `${evidence.historicalDocumentation}%` },
    { key: 'archaeologicalSupport',   label: 'Archaeological Support',  value: evidence.archaeologicalSupport, raw: `${evidence.archaeologicalSupport}%` },
  ];

  return (
    <div className="bg-white/5 rounded-lg p-3">
      <h4 className="text-white/50 text-[10px] uppercase tracking-wider font-semibold mb-2">
        📊 Evidence Graph
      </h4>
      <div className="space-y-1.5">
        {metrics.map((m) => {
          const color = m.value >= 70 ? CONFIDENCE_COLORS.high : m.value >= 40 ? CONFIDENCE_COLORS.medium : CONFIDENCE_COLORS.low;
          return (
            <div key={m.key} className="flex items-center gap-2">
              <span className="text-white/50 text-[10px] w-28 flex-shrink-0">{m.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${m.value}%`, backgroundColor: color }}
                />
              </div>
              <span className="text-white/60 text-[10px] font-mono w-10 text-right">{m.raw}</span>
            </div>
          );
        })}
      </div>
      <p className="text-white/30 text-[9px] mt-2 leading-tight">
        This graph assesses the strength of available evidence — not what is "true."
      </p>
    </div>
  );
}

/**
 * Contradiction view — side-by-side comparison of all perspectives.
 */
function ContradictionView({ site }) {
  const columns = PERSPECTIVE_TABS
    .filter((tab) => site.perspectives[tab.id])
    .map((tab) => ({ ...tab, data: site.perspectives[tab.id] }));

  return (
    <div className="space-y-3">
      <div className="text-center">
        <h3 className="text-white text-sm font-semibold">⚖️ Contradiction Engine</h3>
        <p className="text-white/40 text-[10px] mt-0.5">Compare all viewpoints side-by-side</p>
      </div>

      {columns.map((col) => {
        const color = CONFIDENCE_COLORS[col.data.confidence] || '#f59e0b';
        return (
          <div key={col.id} className="bg-white/5 rounded-lg p-3 border-l-2" style={{ borderColor: color }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-xs font-semibold">
                {col.icon} {col.label}
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${color}20`, color }}>
                {col.data.confidence} confidence
              </span>
            </div>
            <p className="text-white/60 text-[11px] leading-relaxed mb-2">{col.data.summary}</p>

            {col.data.keyPoints && col.data.keyPoints.length > 0 && (
              <div className="mb-2">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Key Claims</div>
                <ul className="space-y-0.5">
                  {col.data.keyPoints.slice(0, 3).map((p, i) => (
                    <li key={i} className="text-white/55 text-[10px] leading-relaxed flex gap-1">
                      <span className="text-white/25">▸</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {col.data.criticisms && (
              <div className="text-red-400/60 text-[10px] leading-relaxed bg-red-500/5 rounded p-1.5 mt-1">
                <span className="font-semibold">⚠ Counter:</span> {col.data.criticisms.slice(0, 200)}{col.data.criticisms.length > 200 ? '…' : ''}
              </div>
            )}

            {col.data.sources && col.data.sources.length > 0 && (
              <div className="text-white/30 text-[9px] mt-1.5 italic">
                Sources: {col.data.sources.slice(0, 2).join('; ')}{col.data.sources.length > 2 ? '…' : ''}
              </div>
            )}
          </div>
        );
      })}

      <div className="bg-blue-500/5 border border-blue-500/15 rounded-lg p-2.5">
        <p className="text-white/40 text-[10px] leading-relaxed text-center">
          💡 Rather than deciding what is "true," this comparison helps you assess
          the strength of each perspective's evidence and reasoning.
        </p>
      </div>
    </div>
  );
}