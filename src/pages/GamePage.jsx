import { useState, useEffect, useCallback, useMemo } from 'react';
import { GameContainer } from '@/components/game/GameContainer';
import { EventBus } from '@/game/EventBus';
import { Timeline } from '@/components/game/Timeline';
import { LayerPanel } from '@/components/game/LayerPanel';
import { EntityPanel } from '@/components/game/EntityPanel';
import { TourPlayer } from '@/components/game/TourPlayer';
import { HISTORICAL_SITES, TIMELINE_ERAS } from '@/game/data';
import { getAllNodes, findNode, EVIDENCE_CATEGORIES, loadGraphFromDB } from '@/game/knowledge-graph';

export default function GamePage() {
  const [selectedSite, setSelectedSite] = useState(null);
  const [activeLayers, setActiveLayers] = useState(
    new Set(['consensus', 'alternative', 'mysteries', 'myths', 'conspiracy', 'economic', 'trade-routes', 'ancient-origins', 'financial-power', 'intelligence-operations', 'political-power', 'military-empire', 'corporate-control', 'secret-programs', 'information-control', 'emerging-tech'])
  );
  const [timelineIndex, setTimelineIndex] = useState(5); // iron-age default
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('globe'); // 'globe' | 'contradiction' | 'network'
  const [evidenceFilters, setEvidenceFilters] = useState(new Set(Object.keys(EVIDENCE_CATEGORIES)));
  const [graphLoaded, setGraphLoaded] = useState(false);
  const [showTours, setShowTours] = useState(false);

  // Listen for site selection from 3D scene
  useEffect(() => {
    const onSiteSelected = (site) => {
      setSelectedSite(site);
      setViewMode('globe');
    };
    EventBus.on('site-selected', onSiteSelected);
    return () => {
      EventBus.off('site-selected', onSiteSelected);
    };
  }, []);

  // Propagate layer changes to 3D scene
  useEffect(() => {
    EventBus.emit('layers-changed', activeLayers);
  }, [activeLayers]);

  // Load knowledge graph from database (falls back to hardcoded data)
  useEffect(() => {
    loadGraphFromDB()
      .then((result) => {
        setGraphLoaded(true);
        EventBus.emit('graph-loaded', result);
      })
      .catch(() => setGraphLoaded(true));
  }, []);

  // Toggle a layer
  const toggleLayer = useCallback((layerId) => {
    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layerId)) {
        next.delete(layerId);
      } else {
        next.add(layerId);
      }
      return next;
    });
  }, []);

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return getAllNodes().filter(
      (n) =>
        n.name.toLowerCase().includes(q) ||
        (n.region || '').toLowerCase().includes(q) ||
        (n.summary || '').toLowerCase().includes(q)
    ).slice(0, 10);
  }, [searchQuery]);

  // Select a site from search
  const selectSite = useCallback((site) => {
    setSelectedSite(site);
    setSearchQuery('');
    setViewMode('globe');
  }, []);

  const navigateToNode = useCallback((nodeId) => {
    const node = findNode(nodeId);
    if (node) {
      setSelectedSite(node);
      setViewMode('globe');
    }
  }, []);

  const toggleEvidence = useCallback((cat) => {
    setEvidenceFilters((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }, []);

  return (
    <main className="game-page relative h-screen w-screen overflow-hidden bg-[#01030d]">
      <div className="game-frame absolute inset-0">
        {!graphLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#01030d] z-50">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-white/20 border-t-blue-400 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white/60 text-sm">Loading knowledge graph...</p>
            </div>
          </div>
        )}
        <GameContainer />

        {/* ── Overlay Layer ────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-3 sm:p-4 pointer-events-auto bg-gradient-to-b from-black/60 to-transparent">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-xl sm:text-2xl">🌍</div>
              <div>
                <h1 className="text-white font-heading text-sm sm:text-lg font-bold tracking-wide">
                  World History Explorer
                </h1>
                <p className="text-white/50 text-[10px] sm:text-xs hidden sm:block">
                  Explore humanity's history through multiple perspectives
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowTours(true)}
              className="bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm rounded-full px-3 sm:px-4 py-2 border border-white/20 hover:bg-white/15 transition whitespace-nowrap flex items-center gap-1.5"
            >
              🎬 <span className="hidden sm:inline">Tours</span>
            </button>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm rounded-full px-4 py-2 w-40 sm:w-64 border border-white/20 outline-none focus:border-blue-400 focus:bg-white/15 transition placeholder:text-white/40"
              />
              {searchResults.length > 0 && (
                <div className="absolute top-full mt-2 right-0 w-64 sm:w-80 bg-[#0a0e1a]/95 backdrop-blur-xl rounded-lg border border-white/15 overflow-hidden shadow-2xl max-h-80 overflow-y-auto">
                  {searchResults.map((site) => (
                    <button
                      key={site.id}
                      onClick={() => selectSite(site)}
                      className="w-full text-left px-4 py-3 hover:bg-white/10 transition border-b border-white/5 last:border-0"
                    >
                      <div className="text-white text-sm font-medium">{site.name}</div>
                      <div className="text-white/50 text-xs">{site.region} · {site.yearLabel}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Layer Panel (left sidebar) */}
          <LayerPanel
            activeLayers={activeLayers}
            onToggle={toggleLayer}
            evidenceFilters={evidenceFilters}
            onToggleEvidence={toggleEvidence}
          />

          {/* Era indicator (right side) */}
          <div className="absolute top-20 right-4 pointer-events-none">
            <div className="bg-white/5 backdrop-blur-md rounded-lg px-3 py-2 border border-white/10">
              <div className="text-white/40 text-[10px] uppercase tracking-wider">Current Era</div>
              <div className="text-white text-sm font-medium">
                {TIMELINE_ERAS[timelineIndex]?.label}
              </div>
            </div>
          </div>

          {/* Site Panel (right side, slides in) */}
          {selectedSite && (
            <EntityPanel
              site={selectedSite}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onNavigateNode={navigateToNode}
              evidenceFilters={evidenceFilters}
              onClose={() => {
                setSelectedSite(null);
                setViewMode('globe');
              }}
            />
          )}

          {/* Tour Player */}
          {showTours && (
            <TourPlayer onClose={() => setShowTours(false)} />
          )}

          {/* Timeline (bottom) */}
          <Timeline
            eras={TIMELINE_ERAS}
            currentIndex={timelineIndex}
            onChange={setTimelineIndex}
          />

          {/* Disclaimer footer */}
          {!selectedSite && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-none text-center">
              <p className="text-white/30 text-[10px] sm:text-xs max-w-md mx-auto">
                Click any glowing marker to explore multi-perspective historical analysis.
                Contested claims are presented as claims, not as established fact.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}