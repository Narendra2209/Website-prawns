"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Prawn } from "./Prawn";
import { AutoSpin, ReadySignal } from "./shared";
import type { SceneRenderArgs } from "./Lazy3D";

function Bubbles({ count = 40 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 7,
        z: (Math.random() - 0.5) * 3 - 0.5,
        s: 0.02 + Math.random() * 0.06,
        v: 0.25 + Math.random() * 0.5,
        p: Math.random() * 6,
      })),
    [count],
  );
  const d = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const t = clock.elapsedTime;
    seeds.forEach((b, i) => {
      const y = ((t * b.v + b.p) % 6) - 3;
      d.position.set(b.x + Math.sin(t * 2 + b.p) * 0.08, y, b.z);
      d.scale.setScalar(b.s * (0.8 + (y + 3) / 12));
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 10]} />
      <meshPhysicalMaterial color="#dff8fc" roughness={0.05} transparent opacity={0.35} clearcoat={1} />
    </instancedMesh>
  );
}

/** Smoothly animates the prawn's size when the growth stage changes. */
function GrowingPrawn({ size }: { size: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = THREE.MathUtils.damp(g.scale.x, size, 4, dt);
    g.scale.setScalar(s);
  });
  return (
    <group ref={ref} scale={size}>
      <Prawn position={[0.85, 0.1, 0]} rotation={[0.08, 0, 0]} />
    </group>
  );
}

export interface PrawnSceneProps extends SceneRenderArgs {
  /** Relative size, 0.4 – 1 (used for growth stages) */
  size?: number;
}

export default function PrawnScene({ active, reducedMotion, coarsePointer, onReady, size = 0.82 }: PrawnSceneProps) {
  const prawn = (
    <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group rotation={[0, -0.55, 0]}>
        <GrowingPrawn size={size} />
      </group>
    </Float>
  );
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0.6, 7.2], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D prawn model"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 5]} intensity={2.4} color="#fff3e8" />
      <directionalLight position={[-5, 1, -3]} intensity={2} color="#58d3e3" />
      <pointLight position={[0, -2.5, 2]} intensity={6} color="#34a86a" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 3]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.6} position={[-5, 0, -1]} rotation-y={Math.PI / 2} scale={[5, 3, 1]} color="#4cc9da" />
        <Lightformer form="ring" intensity={1.4} position={[4, 1, -3]} scale={2.5} color="#ffd9c7" />
        <Lightformer form="rect" intensity={0.8} position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} color="#1bb3c9" />
      </Environment>
      {coarsePointer ? (
        <AutoSpin speed={reducedMotion ? 0 : 0.25}>{prawn}</AutoSpin>
      ) : (
        <>
          {prawn}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.9}
            minPolarAngle={0.9}
            maxPolarAngle={2.2}
          />
        </>
      )}
      <Bubbles count={coarsePointer ? 22 : 40} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
