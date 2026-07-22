import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EventBus } from '@/game/EventBus';
import { GLOBE_RADIUS, CATEGORY_COLORS, latLonToVec3 } from '@/game/config';
import { getAllNodes } from '@/game/knowledge-graph';
import { ENTITY_TYPE_CONFIG } from '@/game/entity-types';

/**
 * Renders ALL entity markers on the globe — not just archaeological sites.
 * Any node in the knowledge graph with lat/lon coordinates becomes a clickable
 * marker. Emits 'site-selected' (which opens the EntityPanel) on click.
 */
export function Hotspots() {
  const [activeLayers, setActiveLayers] = useState(new Set(['consensus', 'alternative', 'mysteries', 'myths', 'conspiracy', 'economic', 'trade-routes']));
  const [hoveredId, setHoveredId] = useState(null);
  const [graphVersion, setGraphVersion] = useState(0);

  useEffect(() => {
    const onLayersChanged = (layerSet) => setActiveLayers(layerSet);
    const onGraphLoaded = () => setGraphVersion(v => v + 1);
    EventBus.on('layers-changed', onLayersChanged);
    EventBus.on('graph-loaded', onGraphLoaded);
    return () => {
      EventBus.off('layers-changed', onLayersChanged);
      EventBus.off('graph-loaded', onGraphLoaded);
    };
  }, []);

  // Shared geometries (performance)
  const markerGeometry = useMemo(() => new THREE.SphereGeometry(0.06, 16, 16), []);
  const hitGeometry = useMemo(() => new THREE.SphereGeometry(0.14, 8, 8), []);
  const ringGeometry = useMemo(() => new THREE.RingGeometry(0.08, 0.12, 32), []);

  // All nodes with coordinates — re-computed when graph loads or layers change
  const allMarkers = useMemo(() => {
    const nodes = getAllNodes();
    return nodes
      .filter(n => n.lat != null && n.lon != null)
      .map(n => {
        const pos = latLonToVec3(n.lat, n.lon, GLOBE_RADIUS * 1.04);
        const typeKey = n.type || n.node_type || 'default';
        const typeConfig = ENTITY_TYPE_CONFIG[typeKey] || ENTITY_TYPE_CONFIG.default;
        const color = n.category ? (CATEGORY_COLORS[n.category] || typeConfig.color) : typeConfig.color;
        const isVisible =
          activeLayers.size === 0 ||
          activeLayers.has('consensus') ||
          activeLayers.has(n.category) ||
          activeLayers.has('alternative');
        return { node: n, pos, color, isVisible };
      });
  }, [graphVersion, activeLayers]);

  return (
    <group>
      {allMarkers.map(({ node, pos, color, isVisible }) => (
        <HotspotMarker
          key={node.id}
          node={node}
          position={pos}
          color={color}
          visible={isVisible}
          hovered={hoveredId === node.id}
          onHover={(h) => setHoveredId(h ? node.id : null)}
          markerGeometry={markerGeometry}
          hitGeometry={hitGeometry}
          ringGeometry={ringGeometry}
        />
      ))}
    </group>
  );
}

function HotspotMarker({ node, position, color, visible, hovered, onHover, markerGeometry, hitGeometry, ringGeometry }) {
  const meshRef = useRef(null);
  const ringRef = useRef(null);
  const pulseRef = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current || !visible) return;
    pulseRef.current += delta * 2;
    const pulse = Math.sin(pulseRef.current) * 0.15 + 1;
    meshRef.current.scale.setScalar(hovered ? pulse * 1.5 : pulse);
    if (ringRef.current) {
      const ringPulse = (Math.sin(pulseRef.current * 1.2) + 1) * 0.5;
      ringRef.current.scale.setScalar(1 + ringPulse * 0.8);
      if (ringRef.current.material) {
        ringRef.current.material.opacity = (1 - ringPulse) * 0.6;
      }
    }
  });

  if (!visible) return null;

  const lookAtPos = [position[0] * 2, position[1] * 2, position[2] * 2];

  return (
    <group position={position}>
      {/* Visible marker sphere (no event handlers — purely visual) */}
      <mesh ref={meshRef} geometry={markerGeometry}>
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>

      {/* Invisible larger hit area — the only mesh with event handlers */}
      <mesh
        geometry={hitGeometry}
        onClick={(e) => {
          e.stopPropagation();
          EventBus.emit('site-selected', node);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = 'default';
        }}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Pulsing ring */}
      <mesh ref={ringRef} geometry={ringGeometry} lookAt={lookAtPos}>
        <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>

      {/* Glow light */}
      <pointLight color={color} intensity={0.5} distance={0.6} />
    </group>
  );
}