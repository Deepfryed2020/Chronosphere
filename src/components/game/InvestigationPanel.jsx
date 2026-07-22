import { useState } from 'react';
import { EntityTimeline } from '@/components/game/EntityTimeline';
import { NODE_TYPES, EDGE_CATEGORY_COLORS, INVESTIGATION_CATEGORIES } from '@/game/knowledge-graph';

/**
 * InvestigationPanel — renders a structured "Grey History" investigation
 * for events with official explanations, alternative narratives, evidence
 * analysis, incentive mapping, and unanswered questions.
 *
 * All claims are clearly labeled as either documented fact or disputed
 * interpretation. Nothing is presented as established truth.
 */
export function InvestigationPanel({ site, neighbors, onNavigate, onViewNetwork, entitySlug }) {
  const [activeSection, setActiveSection] = useState('official');

  const category = INVESTIGATION_CATEGORIES[site.investigation_category] || {};
  const narratives = (site.alternative_narratives || '').split('|||').filter(Boolean);
  const evidenceFor = (site.evidence_supporting || '').split('\n').filter(Boolean);
  const evidenceAgainst = (site.evidence_against || '').split('\n').filter(Boolean);
  const incentives = (site.incentive_analysis || '').split('\n').filter(Boolean);
  const questions = (site.key_questions || '').split('\n').filter(Boolean);

  const toggle = (s) => setActiveSection(activeSection === s ? null : s);

  return (
    <div className="space-y-3">
      {/* Investigation badge */}
      {site.investigation_category && (
        <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-lg p-2">
          <span className="text-sm">{category.icon || '🕵️'}</span>
          <span className="text-purple-300 text-xs font-medium">{category.label || 'Historical Investigation'}</span>
          {site.confidence_level && (
            <span className="text-[9px] text-white/40 ml-auto uppercase tracking-wider">
              {site.confidence_level.replace(/_/g, ' ')}
            </span>
          )}
        </div>
      )}

      {/* Official Explanation */}
      {site.official_explanation && (
        <Section title="📋 Official Explanation" color="#3b82f6" expanded={activeSection === 'official'} onToggle={() => toggle('official')}>
          <p className="text-white/70 text-xs leading-relaxed">{site.official_explanation}</p>
        </Section>
      )}

      {/* Alternative Narratives */}
      {narratives.length > 0 && (
        <Section title="🔮 Alternative Narratives" color="#a855f7" expanded={activeSection === 'alt'} onToggle={() => toggle('alt')}>
          <div className="space-y-2">
            {narratives.map((narr, i) => (
              <div key={i} className="bg-white/5 rounded-lg p-2.5 border-l-2" style={{ borderColor: '#a855f7' }}>
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Narrative {i + 1}</div>
                <p className="text-white/65 text-xs leading-relaxed">{narr.trim()}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Evidence For / Against */}
      {(evidenceFor.length > 0 || evidenceAgainst.length > 0) && (
        <Section title="⚖️ Evidence Analysis" color="#f59e0b" expanded={activeSection === 'evidence'} onToggle={() => toggle('evidence')}>
          <div className="space-y-2">
            {evidenceFor.length > 0 && (
              <div className="bg-green-500/5 border border-green-500/15 rounded-lg p-2.5">
                <h4 className="text-green-400/80 text-[10px] uppercase tracking-wider font-semibold mb-1.5">✓ Evidence Supporting</h4>
                <ul className="space-y-1">
                  {evidenceFor.map((e, i) => (
                    <li key={i} className="text-white/60 text-[11px] leading-relaxed flex gap-1.5">
                      <span className="text-green-400/40">▸</span><span>{e.trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {evidenceAgainst.length > 0 && (
              <div className="bg-red-500/5 border border-red-500/15 rounded-lg p-2.5">
                <h4 className="text-red-400/80 text-[10px] uppercase tracking-wider font-semibold mb-1.5">✗ Evidence Against</h4>
                <ul className="space-y-1">
                  {evidenceAgainst.map((e, i) => (
                    <li key={i} className="text-white/60 text-[11px] leading-relaxed flex gap-1.5">
                      <span className="text-red-400/40">▸</span><span>{e.trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Incentive Analysis */}
      {incentives.length > 0 && (
        <Section title="🎯 Incentive Analysis" color="#f59e0b" expanded={activeSection === 'incentives'} onToggle={() => toggle('incentives')}>
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-2.5">
            <p className="text-white/40 text-[10px] mb-2 italic">"Who would have benefited if this outcome occurred?"</p>
            <ul className="space-y-1.5">
              {incentives.map((inc, i) => (
                <li key={i} className="text-white/65 text-xs leading-relaxed flex gap-1.5">
                  <span className="text-amber-400/60">▸</span><span>{inc.trim()}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* Key Questions */}
      {questions.length > 0 && (
        <Section title="❓ Unanswered Questions" color="#a855f7" expanded={activeSection === 'questions'} onToggle={() => toggle('questions')}>
          <ul className="space-y-1.5">
            {questions.map((q, i) => (
              <li key={i} className="text-white/65 text-xs leading-relaxed flex gap-2">
                <span className="text-purple-400/50">?</span><span>{q.trim()}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Evidence Score */}
      {site.evidence_score != null && (
        <div className="bg-white/5 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <span className="text-white/50 text-[10px] uppercase tracking-wider font-semibold">Confidence</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full rounded-full" style={{
                width: `${site.evidence_score}%`,
                backgroundColor: site.evidence_score >= 70 ? '#10b981' : site.evidence_score >= 40 ? '#f59e0b' : '#ef4444',
              }} />
            </div>
            <span className="text-white/60 text-[10px] font-mono">{site.evidence_score}/100</span>
          </div>
        </div>
      )}

      {/* Timeline events */}
      <EntityTimeline slug={entitySlug} />

      {/* Knowledge graph connections */}
      {neighbors && neighbors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <h4 className="text-blue-400/80 text-[10px] uppercase tracking-wider font-semibold">
              🕸️ Network — {neighbors.length} links
            </h4>
            <button onClick={onViewNetwork} className="text-blue-400 text-[10px] hover:text-blue-300 transition">
              View Graph →
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {neighbors.map((conn, i) => {
              const nType = NODE_TYPES[conn.node.type] || {};
              const catColor = EDGE_CATEGORY_COLORS[conn.category] || '#6b7280';
              return (
                <button key={i} onClick={() => onNavigate?.(conn.node.id)}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg px-2 py-1 transition group">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: catColor }} />
                  <span className="text-white/70 text-[11px] group-hover:text-white">
                    {nType.icon || '📋'} {conn.node.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-2.5">
        <p className="text-white/40 text-[10px] leading-relaxed">
          ℹ️ This investigation presents documented facts alongside disputed claims, clearly labeled. Alternative narratives are analyzed for educational purposes — not asserted as fact. Readers are encouraged to weigh evidence independently.
        </p>
      </div>
    </div>
  );
}

function Section({ title, color, expanded, onToggle, children }) {
  return (
    <div className="bg-white/5 rounded-lg overflow-hidden">
      <button onClick={onToggle} className="w-full flex items-center justify-between p-2.5 hover:bg-white/5 transition">
        <span className="text-xs font-semibold" style={{ color }}>{title}</span>
        <span className="text-white/30 text-[10px]">{expanded ? '▼' : '▶'}</span>
      </button>
      {expanded && <div className="px-2.5 pb-2.5">{children}</div>}
    </div>
  );
}