import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EventBus } from '@/game/EventBus';
import { GLOBE_RADIUS, latLonToVec3 } from '@/game/config';

const _targetPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _startPos = new THREE.Vector3();
const _startLookAt = new THREE.Vector3();

/**
 * Cinematic camera controller — listens for 'tour-fly-to' events
 * and smoothly flies the camera to a target lat/lon with easing.
 * Disables OrbitControls auto-rotation during flight.
 */
export function CameraController({ controlsRef }) {
  const { camera } = useThree();
  const fly = useRef({ active: false, t: 0, duration: 3 });

  useEffect(() => {
    const onFlyTo = ({ lat, lon, zoom = 2.5 }) => {
      const lookAtPoint = latLonToVec3(lat, lon, GLOBE_RADIUS * 1.01);
      _targetLookAt.set(lookAtPoint[0], lookAtPoint[1], lookAtPoint[2]);

      const camDist = GLOBE_RADIUS * zoom;
      const camPos = latLonToVec3(lat, lon, camDist);
      _targetPos.set(camPos[0], camPos[1], camPos[2]);

      _startPos.copy(camera.position);
      if (controlsRef.current) {
        _startLookAt.copy(controlsRef.current.target);
        controlsRef.current.autoRotate = false;
      } else {
        _startLookAt.set(0, 0, 0);
      }

      fly.current = { active: true, t: 0, duration: 3 };
    };

    const onTourEnded = () => {
      fly.current.active = false;
      if (controlsRef.current) {
        controlsRef.current.autoRotate = true;
      }
    };

    EventBus.on('tour-fly-to', onFlyTo);
    EventBus.on('tour-ended', onTourEnded);
    return () => {
      EventBus.off('tour-fly-to', onFlyTo);
      EventBus.off('tour-ended', onTourEnded);
    };
  }, [camera, controlsRef]);

  useFrame((state, delta) => {
    if (!fly.current.active) return;

    fly.current.t += delta / fly.current.duration;
    const t = Math.min(fly.current.t, 1);
    const eased = t * t * (3 - 2 * t); // smoothstep

    camera.position.lerpVectors(_startPos, _targetPos, eased);
    if (controlsRef.current) {
      controlsRef.current.target.lerpVectors(_startLookAt, _targetLookAt, eased);
      controlsRef.current.update();
    }

    if (t >= 1) {
      fly.current.active = false;
    }
  });

  return null;
}