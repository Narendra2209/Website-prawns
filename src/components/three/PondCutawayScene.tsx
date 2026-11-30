"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { createWaterMaterial } from "./waterMaterial";
import { Aerator, ReadySignal, Spray } from "./shared";
import { Prawn } from "./Prawn";
import type { SceneRenderArgs } from "./Lazy3D";

const WATER_TOP = 0.3;
const BANK_TOP = 0.6;
const FLOOR = -1.6;
const HALF_DEPTH = 3;

/** Soil block with the pond basin cut into it; colour bands show soil layers on the cut face. */
function SoilBlock() {
  const { geo, mat } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-6, -3);
    s.lineTo(6, -3);
    s.lineTo(6, BANK_TOP);
    s.lineTo(4.6, BANK_TOP);
    s.lineTo(3.4, FLOOR);
    s.lineTo(-3.4, FLOOR);
    s.lineTo(-4.6, BANK_TOP);
    s.lineTo(-6, BANK_TOP);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: HALF_DEPTH * 2, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
    g.translate(0, 0, -HALF_DEPTH);

    const m = new THREE.MeshStandardMaterial({ roughness: 0.95 });
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vY;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvY = position.y;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vY;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          vec3 c = vec3(0.40, 0.29, 0.19);
          c = mix(c, vec3(0.52, 0.39, 0.25), step(-2.1, vY));
          c = mix(c, vec3(0.62, 0.48, 0.32), step(-0.9, vY));
          c = mix(c, vec3(0.70, 0.58, 0.40), step(${(FLOOR + 0.01).toFixed(2)}, vY) * step(vY, ${(FLOOR + 0.12).toFixed(2)}));
          c = mix(c, vec3(0.47, 0.62, 0.32), step(${(BANK_TOP - 0.06).toFixed(2)}, vY));
          diffuseColor.rgb = pow(c, vec3(2.2));`,
        );
    };
    return { geo: g, mat: m };
  }, []);

  return (
    <group>
      <mesh geometry={geo} material={mat} />
      {/* back bank closing the pond */}
      <mesh position={[0, (FLOOR + BANK_TOP) / 2, -HALF_DEPTH + 0.4]}>
        <boxGeometry args={[9.4, BANK_TOP - FLOOR, 0.8]} />
        <meshStandardMaterial color="#9c7a52" roughness={1} />
      </mesh>
    </group>
  );
}

function PondWater() {
  const top = useMemo(() => createWaterMaterial({ deep: "#0d5d63", shallow: "#45a99a", sky: "#e2f1f5", opacity: 0.82 }), []);
  const volume = useMemo(() => {
    const xAt = (y: number) => 3.4 + ((y - FLOOR) / (BANK_TOP - FLOOR)) * 1.2;
    const s = new THREE.Shape();
    s.moveTo(-xAt(FLOOR) + 0.02, FLOOR + 0.02);
    s.lineTo(xAt(FLOOR) - 0.02, FLOOR + 0.02);
    s.lineTo(xAt(WATER_TOP) - 0.02, WATER_TOP);
    s.lineTo(-xAt(WATER_TOP) + 0.02, WATER_TOP);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: HALF_DEPTH * 2 - 0.8, bevelEnabled: false });
    g.translate(0, 0, -HALF_DEPTH + 0.8);
    return { g, w: xAt(WATER_TOP) * 2 };
  }, []);
  useFrame(({ clock }) => {
    top.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <group>
      <mesh geometry={volume.g} renderOrder={1}>
        <meshPhysicalMaterial color="#2a9d97" transparent opacity={0.28} roughness={0.1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WATER_TOP, 0.4]} material={top} renderOrder={2}>
        <planeGeometry args={[volume.w - 0.05, HALF_DEPTH * 2 - 0.8, 48, 24]} />
      </mesh>
    </group>
  );
}

function FeedTray() {
  return (
    <group position={[2.45, -1.15, 1.2]}>
      <mesh>
        <boxGeometry args={[0.9, 0.04, 0.9]} />
        <meshStandardMaterial color="#26527c" roughness={0.6} />
      </mesh>
      {[
        [0, 0.08, 0.45, 0.9, 0.12, 0.03],
        [0, 0.08, -0.45, 0.9, 0.12, 0.03],
        [0.45, 0.08, 0, 0.03, 0.12, 0.9],
        [-0.45, 0.08, 0, 0.03, 0.12, 0.9],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color="#26527c" roughness={0.6} />
        </mesh>
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh key={i} position={[((i * 37) % 7) / 10 - 0.3, 0.05, ((i * 53) % 7) / 10 - 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.07, 6]} />
          <meshStandardMaterial color="#7a4a22" />
        </mesh>
      ))}
      {/* rope up to a pole on the bank */}
      <mesh position={[0.55, 0.85, 0]} rotation={[0, 0, -0.62]}>
        <cylinderGeometry args={[0.012, 0.012, 2.1, 5]} />
        <meshStandardMaterial color="#e9e2d0" />
      </mesh>
      <mesh position={[1.95, 1.85, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.3, 8]} />
        <meshStandardMaterial color="#8a6f4e" />
      </mesh>
    </group>
  );
}

function WaterProbe() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = WATER_TOP + Math.sin(clock.elapsedTime * 1.6) * 0.025;
  });
  return (
    <group>
      <group ref={ref} position={[0.9, WATER_TOP, 1.7]}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#f2b632" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.2, 8]} />
          <meshStandardMaterial color="#d5dbe0" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, -1.22, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.18, 12]} />
          <meshStandardMaterial color="#1bb3c9" emissive="#1bb3c9" emissiveIntensity={0.6} />
        </mesh>
      </group>
      {/* data logger on the bank */}
      <group position={[-5.2, BANK_TOP, 1.8]}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1, 8]} />
          <meshStandardMaterial color="#9aa5ad" />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[0.5, 0.36, 0.14]} />
          <meshStandardMaterial color="#e8edf0" />
        </mesh>
        <mesh position={[0, 1.07, 0.075]}>
          <planeGeometry args={[0.36, 0.2]} />
          <meshStandardMaterial color="#34a86a" emissive="#34a86a" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function InletAndOutlet() {
  const stream = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (stream.current) {
      const m = stream.current.material as THREE.MeshStandardMaterial;
      m.opacity = 0.55 + Math.sin(clock.elapsedTime * 10) * 0.08;
    }
  });
  return (
    <group>
      {/* inlet pipe */}
      <mesh position={[-5.6, 0.95, -1.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 2.6, 16]} />
        <meshStandardMaterial color="#2d6da6" roughness={0.4} />
      </mesh>
      <mesh ref={stream} position={[-4.25, 0.62, -1.2]}>
        <cylinderGeometry args={[0.1, 0.16, 0.66, 12, 1, true]} />
        <meshStandardMaterial color="#d6f3f7" transparent opacity={0.6} />
      </mesh>
      {/* harvest gate / outlet */}
      <group position={[5.3, BANK_TOP, -1.4]}>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[0.9, 0.7, 1]} />
          <meshStandardMaterial color="#b9bfc5" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.78, 0]}>
          <boxGeometry args={[1, 0.08, 1.1]} />
          <meshStandardMaterial color="#8d969e" roughness={0.6} />
        </mesh>
        <mesh position={[0.95, -0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.9, 14]} />
          <meshStandardMaterial color="#6d7780" />
        </mesh>
        {/* harvest net bag */}
        <mesh position={[1.55, -0.55, 0]} rotation={[0, 0, Math.PI / 2 + 0.4]}>
          <coneGeometry args={[0.35, 1.1, 12, 1, true]} />
          <meshStandardMaterial color="#3e8f5b" wireframe />
        </mesh>
      </group>
    </group>
  );
}

function SwimmingPrawns({ count }: { count: number }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const paths = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        rx: 1.8 + (i % 3) * 0.6,
        rz: 0.9 + (i % 2) * 0.6,
        y: -1.25 + (i % 4) * 0.28,
        w: 0.22 + (i % 3) * 0.05,
        p: (i / count) * Math.PI * 2,
        dir: i % 2 === 0 ? 1 : -1,
      })),
    [count],
  );
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    paths.forEach((p, i) => {
      const g = refs.current[i];
      if (!g) return;
      const a = t * p.w * p.dir + p.p;
      g.position.set(Math.cos(a) * p.rx, p.y + Math.sin(a * 2) * 0.08, Math.sin(a) * p.rz + 0.4);
      const tx = -Math.sin(a) * p.rx * p.dir;
      const tz = Math.cos(a) * p.rz * p.dir;
      g.rotation.y = Math.atan2(-tz, tx);
    });
  });
  return (
    <>
      {paths.map((p, i) => (
        <group
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <Prawn detail="low" scale={0.2} phase={p.p * 3} speed={1.4} />
        </group>
      ))}
    </>
  );
}

export interface Hotspot {
  id: string;
  number: number;
  title: string;
  position: [number, number, number];
}


export interface PondCutawaySceneProps extends SceneRenderArgs {
  hotspots: Hotspot[];
  onSelect: (id: string) => void;
}

export default function PondCutawayScene({ active, reducedMotion, coarsePointer, onReady, hotspots, onSelect }: PondCutawaySceneProps) {
  const emitters = useMemo(
    () => [
      { position: new THREE.Vector3(-2.1, WATER_TOP + 0.05, 0.2), dir: new THREE.Vector3(0, 0, 1) },
      { position: new THREE.Vector3(-0.9, WATER_TOP + 0.05, 0.2), dir: new THREE.Vector3(0, 0, 1) },
    ],
    [],
  );
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: [6.5, 4.2, 11], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D cross-section of a prawn pond"
    >
      <hemisphereLight args={["#eaf7fb", "#8a7a5a", 1.3]} />
      <directionalLight position={[6, 10, 8]} intensity={2.1} color="#fff3e2" />
      <directionalLight position={[-6, 3, -4]} intensity={0.6} color="#9fe3ee" />
      <group position={[0, 0.4, 0]}>
        <SoilBlock />
        <PondWater />
        <Aerator position={[-1.5, WATER_TOP, -0.35]} scale={0.95} />
        <Spray emitters={emitters} perEmitter={coarsePointer ? 8 : 14} />
        <FeedTray />
        <WaterProbe />
        <InletAndOutlet />
        <SwimmingPrawns count={coarsePointer ? 4 : 7} />
        {hotspots.map((h) => (
          <Html key={h.id} position={h.position} center zIndexRange={[20, 0]}>
            <button
              type="button"
              onClick={() => onSelect(h.id)}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-ocean-700 shadow-[0_8px_24px_-6px_rgba(7,26,44,0.5)] ring-4 ring-aqua-400/40 transition hover:scale-110 hover:bg-aqua-500 hover:text-white focus-visible:scale-110"
              aria-label={`${h.number}. ${h.title}`}
            >
              <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-aqua-400/50" />
              {h.number}
              <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-navy-900 px-2.5 py-1 text-xs font-semibold text-white shadow-lg group-hover:block group-focus-visible:block">
                {h.title}
              </span>
            </button>
          </Html>
        ))}
      </group>
      <ContactShadows position={[0, -2.65, 0]} scale={20} far={4} blur={2.5} opacity={0.35} color="#071a2c" />
      {!coarsePointer && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.5}
          minPolarAngle={0.75}
          maxPolarAngle={1.45}
          minAzimuthAngle={-0.9}
          maxAzimuthAngle={1.1}
          target={[0, -0.4, 0]}
        />
      )}
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
