import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { GameScene } from '@/game/3d/scenes/GameScene';

/**
 * 3D globe history explorer Canvas.
 */
export default function Game({ onReady }) {
  // Initialize window.game API for testability
  if (typeof window !== 'undefined') {
    window.game = window.game || {
      ready: false,
      getPhase: () => 'playing',
      getSelectedSite: () => window.game._selectedSite || null,
      selectSite: (site) => { window.game._selectedSite = site; },
      _selectedSite: null,
    };
    window.game.ready = false;
  }

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 45, near: 0.1, far: 1000, position: [0, 0, 6] }}
      onCreated={(state) => {
        if (typeof onReady === 'function') {
          onReady(state);
        }
        if (window.game) {
          window.game.ready = true;
        }
      }}
    >
      <color attach="background" args={['#01030d']} />
      <GameScene />
      <Stars radius={120} depth={50} count={8000} factor={4} fade speed={0.5} />
    </Canvas>
  );
}