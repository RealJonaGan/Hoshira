/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import StarMark from './StarMark.jsx';
import { COLORS } from './palette.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

function SpinningStar({ animate }) {
  const star = useRef();
  useFrame((state, delta) => {
    if (!animate) return;
    star.current.rotation.y += delta * 0.6;
    star.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.25;
  });
  return <StarMark ref={star} color={COLORS.sand} />;
}

/** Small turning Hoshira star used on the contact page. */
export default function StarScene() {
  const animate = !useReducedMotion();
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 40 }} frameloop={animate ? 'always' : 'demand'} gl={{ alpha: true }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color="#ffe9d2" />
      <pointLight position={[-3, -2, 2]} intensity={6} color={COLORS.terracotta} />
      <SpinningStar animate={animate} />
    </Canvas>
  );
}
