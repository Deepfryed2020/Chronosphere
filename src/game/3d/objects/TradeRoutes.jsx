import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EventBus } from '@/game/EventBus';
import { GLOBE_RADIUS, latLonToVec3 } from '@/game/config';
import { TRADE_ROUTES } from '@/game/knowledge-graph';

/**
 * Renders trade route arcs on the globe surface when the 'trade-routes' layer is active.
 * Each route is a series of quadratic bezier arcs between waypoints, with a
 * traveling pulse sphere to visualize the flow of goods.
 */
export function TradeRoutes() {
  const [visible, setVisible] = useState(true);
  const [, setTick] = useState(0);

  useEffect(() => {
    const onLayersChanged = (layers) => {
      setVisible(layers.has('trade-routes'));
    };
    EventBus.on('layers-changed', onLayersChanged);
    return () => EventBus.off('layers-changed', onLayersChanged);
  }, []);

  // Re-render when entity-backed data loads
  useEffect(() => {
    const onGraphLoaded = () => setTick((t) => t + 1);
    EventBus.on('graph-loaded', onGraphLoaded);
    return () => EventBus.off('graph-loaded', onGraphLoaded);
  }, []);

  if (!visible) return null;

  return (
    <group>
      {TRADE_ROUTES.map((route) => (
        <RouteArc key={route.id} route={route} />
      ))}
    </group>
  );
}

function RouteArc({ route }) {
  const sphereRef = useRef(null);
  const pulseRef = useRef(0);

  const { lineObjects, curves } = useMemo(() => {
    const lines = [];
    const curveList = [];

    for (let i = 0; i < route.waypoints.length - 1; i++) {
      const a = latLonToVec3(route.waypoints[i].lat, route.waypoints[i].lon, GLOBE_RADIUS * 1.01);
      const b = latLonToVec3(route.waypoints[i + 1].lat, route.waypoints[i + 1].lon, GLOBE_RADIUS * 1.01);

      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      const midLen = Math.sqrt(mid[0] ** 2 + mid[1] ** 2 + mid[2] ** 2);
      const dist = Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
      const height = GLOBE_RADIUS + dist * 0.35;
      const ctrl = [(mid[0] / midLen) * height, (mid[1] / midLen) * height, (mid[2] / midLen) * height];

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...a),
        new THREE.Vector3(...ctrl),
        new THREE.Vector3(...b)
      );
      curveList.push(curve);

      const points = curve.getPoints(50);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: route.color,
        transparent: true,
        opacity: 0.5,
        toneMapped: false,
      });
      lines.push(new THREE.Line(geometry, material));
    }

    return { lineObjects: lines, curves: curveList };
  }, [route]);

  useFrame((_state, delta) => {
    if (curves.length === 0) return;
    pulseRef.current = (pulseRef.current + delta * 0.2) % curves.length;
    if (sphereRef.current) {
      const arcIdx = Math.floor(pulseRef.current);
      const t = pulseRef.current - arcIdx;
      const pos = curves[arcIdx].getPoint(t);
      sphereRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      {lineObjects.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshBasicMaterial color={route.color} toneMapped={false} />
      </mesh>
    </group>
  );
}