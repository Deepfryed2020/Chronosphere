import { useMemo } from 'react';
import {
  getNeighbors,
  findNode,
  NODE_TYPES,
  EVIDENCE_CATEGORIES,
} from '@/game/knowledge-graph';

/**
 * SVG-based radial knowledge network graph with evidence category filtering.
 * Shows the selected node at center with connected neighbors arranged in a circle.
 * Lines are colored by evidence category. Click any neighbor to navigate.
 */
export function KnowledgeNetwork({ nodeId, onNavigate, evidenceFilters }) {
  const node = findNode(nodeId);
  const allNeighbors = useMemo(() => getNeighbors(nodeId), [nodeId]);
  const neighbors = useMemo(
    () => evidenceFilters ? allNeighbors.filter((n) => evidenceFilters.has(n.category)) : allNeighbors,
    [allNeighbors, evidenceFilters]
  );

  if (!node) return null;

  const CX = 180, CY = 180, RADIUS = 115;
  const nodeType = NODE_TYPES[node.type] || NODE_TYPES.site;
  const MAX = 10;
  const display = neighbors.slice(0, MAX);
  const hiddenCount = allNeighbors.length - neighbors.length;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="text-white/50 text-[10px] uppercase tracking-wider mb-2">
        🕸️ Knowledge Network — {neighbors.length} connections
        {hiddenCount > 0 && <span className="text-amber-400/60"> ({hiddenCount} filtered)</span>}
      </div>

      <svg viewBox="0 0 360 380" className="w-full max-w-sm">
        {/* Edges */}
        {display.map((conn, i) => {
          const angle = (2 * Math.PI * i) / Math.max(display.length, 1) - Math.PI / 2;
          const x = CX + RADIUS * Math.cos(angle);
          const y = CY + RADIUS * Math.sin(angle);
          const cat = EVIDENCE_CATEGORIES[conn.category];
          const dash = conn.category === 'established' ? 'none' : conn.category === 'speculative' || conn.category === 'disputed' ? '5 3' : '2 2';

          return (
            <g key={`e${i}`}>
              <line x1={CX} y1={CY} x2={x} y2={y} stroke={cat.color} strokeWidth={1.5} opacity={0.5} strokeDasharray={dash} />
              <text
                x={(CX + x) / 2 + (y - CY) * 0.1} y={(CY + y) / 2 - (x - CX) * 0.1}
                fill={cat.color} fontSize={6.5} textAnchor="middle" opacity={0.8}
                style={{ pointerEvents: 'none' }}
              >
                {conn.label}
              </text>
            </g>
          );
        })}

        {/* Center node */}
        <circle cx={CX} cy={CY} r={22} fill={nodeType.color} opacity={0.2} />
        <circle cx={CX} cy={CY} r={16} fill={nodeType.color} />
        <text x={CX} y={CY - 1} fill="white" fontSize={9} textAnchor="middle" fontWeight="bold" style={{ pointerEvents: 'none' }}>
          {nodeType.icon}
        </text>
        <text x={CX} y={CY + 36} fill="white" fontSize={10} textAnchor="middle" fontWeight="600" style={{ pointerEvents: 'none' }}>
          {node.name.length > 22 ? node.name.slice(0, 20) + '…' : node.name}
        </text>

        {/* Neighbor nodes */}
        {display.map((conn, i) => {
          const angle = (2 * Math.PI * i) / Math.max(display.length, 1) - Math.PI / 2;
          const x = CX + RADIUS * Math.cos(angle);
          const y = CY + RADIUS * Math.sin(angle);
          const nNode = conn.node;
          const nType = NODE_TYPES[nNode.type] || NODE_TYPES.site;

          return (
            <g key={`n${i}`} onClick={() => onNavigate?.(nNode.id)} style={{ cursor: 'pointer' }}>
              <circle cx={x} cy={y} r={16} fill={nType.color} opacity={0.15} />
              <circle cx={x} cy={y} r={12} fill={nType.color} opacity={0.9} />
              <text x={x} y={y + 2} fill="white" fontSize={7} textAnchor="middle" style={{ pointerEvents: 'none' }}>
                {nType.icon}
              </text>
              <text x={x} y={y + 25} fill="white" fontSize={7.5} textAnchor="middle" opacity={0.85} style={{ pointerEvents: 'none' }}>
                {nNode.name.length > 14 ? nNode.name.slice(0, 12) + '…' : nNode.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-2 mt-1 text-[10px]">
        {Object.entries(EVIDENCE_CATEGORIES).map(([key, cat]) => {
          const active = !evidenceFilters || evidenceFilters.has(key);
          return (
            <span key={key} className={`flex items-center gap-1 ${active ? 'opacity-100' : 'opacity-30'}`} style={{ color: cat.color }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
              {cat.label}
            </span>
          );
        })}
      </div>

      {neighbors.length > MAX && (
        <p className="text-white/40 text-[10px] mt-1">+{neighbors.length - MAX} more connections</p>
      )}
    </div>
  );
}