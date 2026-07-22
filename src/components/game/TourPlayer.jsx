const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect, useRef } from 'react';

import { EventBus } from '@/game/EventBus';
import { findNode } from '@/game/knowledge-graph';

const TOUR_TYPE_ICONS = {
  documentary: '🎬', explorer: '🧭', investigation: '🔍', educational: '📚', story: '📖',
};

/**
 * Guided Tour player — browse available tours, then play through
 * chapters with cinematic camera, narration, and entity selection.
 * Emits 'tour-fly-to' for the CameraController and 'site-selected'
 * for the EntityPanel on each chapter.
 */
export function TourPlayer({ onClose }) {
  const [phase, setPhase] = useState('browse'); // 'browse' | 'playing' | 'complete'
  const [tours, setTours] = useState([]);
  const [activeTour, setActiveTour] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const intervalRef = useRef(null);

  // Load tours from DB
  useEffect(() => {
    db.entities.GuidedTour.list('-created_date', 50)
      .then(setTours)
      .catch(() => setTours([]));
  }, []);

  // Start a tour
  const startTour = async (tour) => {
    const slug = tour.slug || tour.title.toLowerCase().replace(/\s+/g, '-');
    const chaps = await db.entities.TourChapter.filter({ tour_slug: slug });
    chaps.sort((a, b) => (a.chapter_number || 0) - (b.chapter_number || 0));
    setActiveTour(tour);
    setChapters(chaps);
    setChapterIndex(0);
    setPhase('playing');
    setIsPlaying(true);
    setProgress(0);
    EventBus.emit('tour-started', slug);
  };

  // Play current chapter — fly camera, select entity, track progress, auto-advance
  useEffect(() => {
    if (phase !== 'playing' || !isPlaying || !chapters[chapterIndex]) return;

    setProgress(0);
    const chapter = chapters[chapterIndex];

    // Fly camera to chapter target
    if (chapter.camera_lat != null) {
      EventBus.emit('tour-fly-to', {
        lat: chapter.camera_lat,
        lon: chapter.camera_lon,
        zoom: chapter.camera_zoom || 2.5,
      });
    }

    // Select entity if specified
    if (chapter.entity_slug) {
      const node = findNode(chapter.entity_slug);
      if (node) {
        EventBus.emit('site-selected', node);
      }
    }

    // Progress tracking + auto-advance
    const duration = (chapter.duration || 15) * 1000;
    const startTime = Date.now();

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setProgress(Math.min((Date.now() - startTime) / duration, 1));
    }, 100);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setProgress(0);
      if (chapterIndex < chapters.length - 1) {
        setChapterIndex(i => i + 1);
      } else {
        setPhase('complete');
        setIsPlaying(false);
        EventBus.emit('tour-ended');
      }
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase, isPlaying, chapterIndex, chapters]);

  // Controls
  const handlePlayPause = () => setIsPlaying(p => !p);
  const handleSkip = () => {
    setProgress(0);
    if (chapterIndex < chapters.length - 1) {
      setChapterIndex(i => i + 1);
    } else {
      setPhase('complete');
      setIsPlaying(false);
      EventBus.emit('tour-ended');
    }
  };
  const handlePrev = () => {
    setProgress(0);
    if (chapterIndex > 0) setChapterIndex(i => i - 1);
  };
  const handleExit = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase('browse');
    setIsPlaying(false);
    setActiveTour(null);
    setChapters([]);
    setChapterIndex(0);
    setProgress(0);
    EventBus.emit('tour-ended');
    onClose?.();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
      EventBus.emit('tour-ended');
    };
  }, []);

  // ── Browse ──
  if (phase === 'browse') {
    return <TourBrowser tours={tours} onSelect={startTour} onClose={onClose} />;
  }

  // ── Complete ──
  if (phase === 'complete') {
    return (
      <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/85 backdrop-blur-sm pointer-events-auto">
        <div className="text-center max-w-md px-6">
          <div className="text-5xl mb-4">{activeTour?.cover_emoji || '🎬'}</div>
          <h2 className="text-white text-xl font-bold mb-2">Journey Complete</h2>
          <p className="text-white/60 text-sm mb-6">{activeTour?.title}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => { setChapterIndex(0); setPhase('playing'); setIsPlaying(true); setProgress(0); }}
              className="bg-white/10 hover:bg-white/20 text-white text-sm rounded-full px-4 py-2 transition"
            >
              ↺ Replay
            </button>
            <button
              onClick={handleExit}
              className="bg-white/10 hover:bg-white/20 text-white text-sm rounded-full px-4 py-2 transition"
            >
              Browse Tours
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Playing ──
  const chapter = chapters[chapterIndex];
  if (!chapter) return null;

  return (
    <>
      {/* Tour header bar */}
      <div className="absolute top-0 left-0 right-0 z-40 pointer-events-auto bg-gradient-to-b from-black/70 to-transparent pt-3 pb-8 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{activeTour?.cover_emoji || '🎬'}</span>
            <div>
              <div className="text-white text-sm font-semibold">{activeTour?.title}</div>
              <div className="text-white/40 text-[10px]">Narrated by {activeTour?.narrator || 'Ashen Quill'}</div>
            </div>
          </div>
          <button onClick={handleExit} className="text-white/50 hover:text-white text-xs bg-white/10 rounded-full px-3 py-1.5 transition">
            ✕ Exit
          </button>
        </div>
      </div>

      {/* Narration at bottom */}
      <div className="absolute bottom-32 sm:bottom-36 left-0 right-0 z-40 px-4 pointer-events-auto">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-t from-black/90 via-black/75 to-black/50 rounded-2xl border border-white/10 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white/30 text-[10px] uppercase tracking-wider">
                Chapter {chapterIndex + 1} of {chapters.length}
              </span>
              <span className="text-white/20">·</span>
              <span className="text-white/50 text-xs font-medium">{chapter.title}</span>
            </div>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed italic">
              "{chapter.narration}"
            </p>

            <div className="mt-2 text-white/30 text-[10px] italic">
              — {activeTour?.narrator || 'Ashen Quill'}
            </div>

            {/* Progress bar */}
            <div className="mt-4 h-0.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-white/40 transition-all duration-100" style={{ width: `${progress * 100}%` }} />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-3">
              <button onClick={handlePrev} disabled={chapterIndex === 0} className="text-white/60 hover:text-white disabled:opacity-30 transition text-lg">⏮</button>
              <button onClick={handlePlayPause} className="bg-white/15 hover:bg-white/25 text-white rounded-full w-10 h-10 flex items-center justify-center transition">
                {isPlaying ? '⏸' : '▶'}
              </button>
              <button onClick={handleSkip} className="text-white/60 hover:text-white transition text-lg">⏭</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Tour Browser ──
function TourBrowser({ tours, onSelect, onClose }) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/85 backdrop-blur-sm pointer-events-auto p-4">
      <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white text-lg sm:text-xl font-bold flex items-center gap-2">
              🎬 Guided Tours
            </h2>
            <p className="text-white/40 text-xs mt-0.5">Narrated journeys through history</p>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-sm bg-white/10 rounded-full px-3 py-1.5 transition">
            ✕ Close
          </button>
        </div>

        {tours.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-white/20 border-t-white/60 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-white/40 text-sm">Loading tours...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tours.map((tour) => (
              <button
                key={tour.id}
                onClick={() => onSelect(tour)}
                className="text-left bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 p-4 transition group"
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl flex-shrink-0">{tour.cover_emoji || '🎬'}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white text-sm font-bold truncate">{tour.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed mt-1 line-clamp-2">{tour.description}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {tour.tour_type && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/60">
                          {TOUR_TYPE_ICONS[tour.tour_type] || '🎬'} {tour.tour_type}
                        </span>
                      )}
                      {tour.estimated_duration && (
                        <span className="text-[9px] text-white/40">⏱ {tour.estimated_duration}</span>
                      )}
                      {tour.chapter_count != null && tour.chapter_count > 0 && (
                        <span className="text-[9px] text-white/40">📖 {tour.chapter_count} chapters</span>
                      )}
                    </div>
                  </div>
                  <div className="text-white/30 group-hover:text-white/60 transition flex-shrink-0">▶</div>
                </div>
              </button>
            ))}
          </div>
        )}

        <p className="text-white/30 text-[10px] text-center mt-4">
          Each tour features cinematic camera movement, narration, and interactive exploration.
        </p>
      </div>
    </div>
  );
}