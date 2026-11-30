"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createFoamTexture } from "./waterMaterial";

/** Calls onReady once the first frame has rendered. */
export function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!done.current) {
      done.current = true;
      requestAnimationFrame(() => onReady());
    }
  });
  return null;
}

/** Shifts the rendered image sideways (e.g. to leave room for hero text) without moving the camera. */
export function ViewOffset({ shift }: { shift: number }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  useEffect(() => {
    const s = size.width / size.height > 1.15 ? shift : 0;
    if (s === 0) camera.clearViewOffset();
    else camera.setViewOffset(size.width, size.height, -size.width * s, 0, size.width, size.height);
    camera.updateProjectionMatrix();
    return () => {
      camera.clearViewOffset();
    };
  }, [camera, size, shift]);
  return null;
}

/** Slowly turns its children — used instead of drag controls on touch devices. */
export function AutoSpin({ speed = 0.05, children }: { speed?: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * speed;
  });
  return <group ref={ref}>{children}</group>;
}

let foamTex: THREE.Texture | null = null;
export function getFoamTexture() {
  if (!foamTex) foamTex = createFoamTexture();
  return foamTex;
}

/* ───────────── Paddlewheel aerator ───────────── */

function useAeratorGeometry() {
  return useMemo(() => {
    const floats = mergeGeometries(
      [-1.15, 0, 1.15].map((x) => {
        const g = new THREE.CapsuleGeometry(0.15, 0.85, 4, 12);
        g.rotateX(Math.PI / 2);
        g.translate(x, 0.02, 0);
        return g;
      }),
    );
    const frameParts = [
      new THREE.BoxGeometry(2.4, 0.05, 0.08).translate(0, 0.2, -0.32),
      new THREE.BoxGeometry(2.4, 0.05, 0.08).translate(0, 0.2, 0.32),
      new THREE.CylinderGeometry(0.03, 0.03, 2.3, 8).rotateZ(Math.PI / 2).translate(0, 0.06, 0),
      new THREE.BoxGeometry(0.36, 0.28, 0.34).translate(0, 0.36, 0),
      new THREE.CylinderGeometry(0.13, 0.13, 0.3, 14).rotateZ(Math.PI / 2).translate(0.3, 0.36, 0),
    ];
    const frame = mergeGeometries(frameParts);

    const paddles: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(0.08, 0.08, 0.42, 12).rotateZ(Math.PI / 2)];
    const n = 8;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      const p = new THREE.BoxGeometry(0.4, 0.22, 0.035);
      p.translate(0, 0.24, 0);
      p.rotateX(a);
      paddles.push(p);
    }
    const wheel = mergeGeometries(paddles);
    return { floats, frame, wheel };
  }, []);
}

const floatMat = new THREE.MeshStandardMaterial({ color: "#1d6fb5", roughness: 0.45 });
const frameMat = new THREE.MeshStandardMaterial({ color: "#5b6773", roughness: 0.5, metalness: 0.4 });
const wheelMat = new THREE.MeshStandardMaterial({ color: "#e9eef2", roughness: 0.5 });

export function Aerator({
  speed = 1,
  phase = 0,
  ...props
}: { speed?: number; phase?: number } & ThreeElements["group"]) {
  const geo = useAeratorGeometry();
  const wheels = useRef<(THREE.Group | null)[]>([]);
  const foam = useRef<THREE.Mesh>(null);
  const foamMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: getFoamTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.8,
        fog: true,
      }),
    [],
  );

  useFrame(({ clock }, dt) => {
    wheels.current.forEach((w) => {
      if (w) w.rotation.x -= dt * 7 * speed;
    });
    if (foam.current) {
      const t = clock.elapsedTime + phase;
      foamMat.opacity = 0.72 + Math.sin(t * 6) * 0.1;
      foam.current.scale.set(2.7 + Math.sin(t * 3.1) * 0.08, 2.6 + Math.sin(t * 4.3) * 0.12, 1);
    }
  });

  return (
    <group {...props}>
      <mesh geometry={geo.floats} material={floatMat} castShadow />
      <mesh geometry={geo.frame} material={frameMat} castShadow />
      {[-0.58, 0.58].map((x, i) => (
        <group
          key={x}
          position={[x, 0.06, 0]}
          ref={(el) => {
            wheels.current[i] = el;
          }}
        >
          <mesh geometry={geo.wheel} material={wheelMat} castShadow />
        </group>
      ))}
      <mesh ref={foam} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0.55]} material={foamMat} renderOrder={2}>
        <planeGeometry args={[1, 1]} />
      </mesh>
    </group>
  );
}

/* ───────────── Spray particles for a set of aerators ───────────── */

export interface SprayEmitter {
  position: THREE.Vector3;
  /** Direction water is thrown (unit vector, on the water plane) */
  dir: THREE.Vector3;
}

export function Spray({ emitters, perEmitter = 14 }: { emitters: SprayEmitter[]; perEmitter?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = emitters.length * perEmitter;
  const seeds = useMemo(
    () => Array.from({ length: count }, () => ({ phase: Math.random(), lateral: Math.random() - 0.5, speed: 0.7 + Math.random() * 0.5 })),
    [count],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const side = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const time = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const e = emitters[Math.floor(i / perEmitter)];
      const s = seeds[i];
      const t = (time * s.speed + s.phase) % 1;
      side.set(-e.dir.z, 0, e.dir.x);
      dummy.position
        .copy(e.position)
        .addScaledVector(e.dir, 0.25 + t * 1.3)
        .addScaledVector(side, s.lateral * 0.9);
      dummy.position.y += Math.sin(t * Math.PI) * 0.5;
      const sc = 0.03 + (1 - t) * 0.05;
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#ffffff" roughness={0.2} transparent opacity={0.85} />
    </instancedMesh>
  );
}
