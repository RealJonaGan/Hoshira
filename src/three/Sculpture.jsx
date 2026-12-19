/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useMemo } from 'react';
import * as THREE from 'three';
import { COLORS } from './palette.js';

/**
 * Profile of the figure: [radius, height] from the base up to the top of the head.
 * It is turned around the vertical axis (like clay on a wheel) and then
 * gently squeezed and tilted, so it reads as a hand-made bust.
 */
const PROFILE = [
  [0.0, 0.0], [0.84, 0.0], [0.88, 0.12], [0.86, 0.42], [0.76, 0.66], [0.56, 0.84],
  [0.36, 0.96], [0.27, 1.08], [0.28, 1.24], [0.4, 1.4], [0.47, 1.62], [0.44, 1.86],
  [0.32, 2.02], [0.14, 2.1], [0.0, 2.11],
];

function useBustGeometry() {
  return useMemo(() => {
    const curve = new THREE.SplineCurve(PROFILE.map(([x, y]) => new THREE.Vector2(x, y)));
    // Few segments on purpose: the soft facets show the shape turning.
    const geometry = new THREE.LatheGeometry(curve.getPoints(36), 22);

    const position = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);
      if (vertex.y < 1.05) vertex.z *= 0.58; // shoulders: flat front to back
      else vertex.z *= 0.88;                 // head: only slightly oval
      if (vertex.y > 1.2) vertex.z += (vertex.y - 1.2) * 0.14; // head leans a little forward
      position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

export default function Sculpture(props) {
  const bust = useBustGeometry();

  return (
    <group {...props}>
      {/* Figure */}
      <mesh geometry={bust} position={[0, 0.6, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={COLORS.clay} roughness={0.92} flatShading />
      </mesh>

      {/* Plinth */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.6, 1.9]} />
        <meshStandardMaterial color={COLORS.plinth} roughness={1} />
      </mesh>

      {/* Two thin orbit rings, like lines drawn around the piece */}
      <mesh position={[0, 1.9, 0]} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.006, 8, 160]} />
        <meshBasicMaterial color={COLORS.terracotta} />
      </mesh>
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 1.8, -0.35, 0]}>
        <torusGeometry args={[1.9, 0.004, 8, 160]} />
        <meshBasicMaterial color={COLORS.sand} />
      </mesh>
    </group>
  );
}
