import { Suspense, useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EventBus } from '@/game/EventBus';
import { Globe } from '@/game/3d/objects/Globe';
import { Hotspots } from '@/game/3d/objects/Hotspots';
import { TradeRoutes } from '@/game/3d/objects/TradeRoutes';
import { CameraController } from '@/game/3d/objects/CameraController';

export function GameScene() {
  const scene = useThree((state) => state.scene);
  const controlsRef = useRef(null);

  useEffect(() => {
    EventBus.emit('current-scene-ready', scene);
  }, [scene]);

  // Auto-rotate when idle
  useEffect(() => {
    let idleTimer = null;
    let isAutoRotating = true;

    const onInteract = () => {
      isAutoRotating = false;
      if (controlsRef.current) controlsRef.current.autoRotate = false;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isAutoRotating = true;
        if (controlsRef.current) controlsRef.current.autoRotate = true;
      }, 8000);
    };

    window.addEventListener('pointerdown', onInteract);
    window.addEventListener('wheel', onInteract);

    // Initial auto-rotate
    if (controlsRef.current) controlsRef.current.autoRotate = true;

    return () => {
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('wheel', onInteract);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#fff5e0" />
      <directionalLight position={[-5, -2, -5]} intensity={0.3} color="#3b82f6" />

      {/* Sun glow */}
      <pointLight position={[10, 5, 10]} intensity={0.8} color="#fff5e0" distance={50} />

      <Suspense fallback={null}>
        <Globe />
        <Hotspots />
      </Suspense>
      <TradeRoutes />
      <CameraController controlsRef={controlsRef} />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        minDistance={3}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.3}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
      />
    </>
  );
}