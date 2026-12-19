/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useMemo } from 'react';
import * as THREE from 'three';
import { COLORS } from './palette.js';

/** The four-pointed Hoshira star, extruded into a small 3D object. */
export default function StarMark({ color = COLORS.sand, ...props }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const r = 1;   // tip length
    const k = 0.12; // how much the sides curve in
    shape.moveTo(0, r);
    shape.quadraticCurveTo(k, k, r, 0);
    shape.quadraticCurveTo(k, -k, 0, -r);
    shape.quadraticCurveTo(-k, -k, -r, 0);
    shape.quadraticCurveTo(-k, k, 0, r);

    const extruded = new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 3,
      curveSegments: 24,
    });
    extruded.center();
    return extruded;
  }, []);

  return (
    <mesh geometry={geometry} castShadow {...props}>
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.35} />
    </mesh>
  );
}
