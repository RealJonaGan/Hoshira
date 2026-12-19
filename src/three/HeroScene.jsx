/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float, PresentationControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import Sculpture from './Sculpture.jsx';
import StarMark from './StarMark.jsx';
import Pebbles from './Pebbles.jsx';
import { COLORS } from './palette.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/**
 * Turns the statue slowly and leans the whole scene a little
 * towards the mouse, so it feels alive without being busy.
 */
function TurningStage({ animate, children }) {
  const turntable = useRef();
  const tilt = useRef();

  useFrame((state, delta) => {
    if (!animate) return;
    turntable.current.rotation.y += delta * 0.18;
    tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, -state.pointer.y * 0.08, 0.04);
    tilt.current.rotation.z = THREE.MathUtils.lerp(tilt.current.rotation.z, -state.pointer.x * 0.05, 0.04);
  });

  return (
    <group ref={tilt}>
      <group ref={turntable}>{children}</group>
    </group>
  );
}

/**
 * On wide screens the canvas spans the whole hero, so the statue moves to the
 * right of the text. On phones it sits centred and a bit smaller.
 */
function ResponsiveLayout({ children }) {
  const { size, viewport } = useThree();
  const wide = size.width > 860;
  const x = wide ? viewport.width * 0.22 : 0;
  const scale = wide ? 0.72 : Math.min(1, viewport.aspect / 1.15);
  const y = wide ? 0.45 : 0;
  return (
    <group position={[x, y, 0]} scale={scale}>
      {children}
    </group>
  );
}

export default function HeroScene() {
  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion;

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      frameloop={animate ? 'always' : 'demand'}
      camera={{ position: [0, 2.4, 8.5], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 1.7, 0)}
    >
      <fog attach="fog" args={[COLORS.background, 9, 16]} />

      {/* Warm, soft daylight from the upper right, a little terracotta from behind */}
      <hemisphereLight args={['#fff6ea', COLORS.clayDark, 0.9]} />
      <directionalLight
        position={[4, 7, 4]}
        intensity={2.2}
        color="#ffe9d2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-3, 3, -3]} intensity={12} color={COLORS.terracotta} />

      <ResponsiveLayout>
      {/* Pale disc behind the statue, like a sun or a stage */}
      <mesh position={[0, 2.1, -2.5]}>
        <circleGeometry args={[2.5, 96]} />
        <meshBasicMaterial color="#e6d6c2" />
      </mesh>

      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.4}
        polar={[-0.15, 0.25]}
        azimuth={[-Math.PI, Math.PI]}
      >
        <TurningStage animate={animate}>
          <Sculpture />
        </TurningStage>
        <Pebbles animate={animate} />
        <Float speed={animate ? 1.6 : 0} rotationIntensity={animate ? 1.2 : 0} floatIntensity={animate ? 1 : 0}>
          <StarMark position={[1.9, 3.5, -0.2]} scale={0.32} />
        </Float>
      </PresentationControls>

      <Sparkles count={animate ? 60 : 0} scale={[7, 5, 4]} position={[0, 2.2, 0]} size={2.2} speed={0.25} color={COLORS.glow} opacity={0.8} />
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={8} blur={2.6} far={3} color={COLORS.umber} />
      </ResponsiveLayout>
    </Canvas>
  );
}
