/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { Float } from '@react-three/drei';
import { COLORS } from './palette.js';

// Position, scale and colour of each floating stone around the statue.
const PEBBLES = [
  { position: [-2.4, 2.6, -0.6], scale: [0.26, 0.18, 0.22], color: COLORS.clayDark },
  { position: [2.3, 3.1, -1.0], scale: [0.18, 0.13, 0.16], color: COLORS.clay },
  { position: [2.6, 1.1, 0.4], scale: [0.32, 0.2, 0.28], color: COLORS.plinth },
  { position: [-2.0, 0.7, 0.8], scale: [0.2, 0.14, 0.18], color: COLORS.sand },
  { position: [-1.2, 3.6, -1.4], scale: [0.12, 0.09, 0.1], color: COLORS.terracotta },
  { position: [1.4, 3.8, 0.6], scale: [0.1, 0.08, 0.1], color: COLORS.clayDark },
];

/** Smooth, slightly flattened stones that drift slowly. */
export default function Pebbles({ animate = true }) {
  return PEBBLES.map((pebble, index) => (
    <Float
      key={index}
      speed={animate ? 1 + index * 0.15 : 0}
      rotationIntensity={animate ? 0.8 : 0}
      floatIntensity={animate ? 0.9 : 0}
    >
      <mesh position={pebble.position} scale={pebble.scale} castShadow>
        <icosahedronGeometry args={[1, 3]} />
        <meshStandardMaterial color={pebble.color} roughness={0.85} />
      </mesh>
    </Float>
  ));
}
