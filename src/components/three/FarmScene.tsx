"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createWaterMaterial } from "./waterMaterial";
import { Aerator, AutoSpin, ReadySignal, Spray, ViewOffset, type SprayEmitter } from "./shared";
import type { SceneRenderArgs } from "./Lazy3D";

/* ── Farm layout (scene units) ── */
const COLS = 4;
const ROWS = 2;
const PW = 10; // pond width (x)
const PD = 7; // pond depth (z)
const BUND = 1.3;
const W = COLS * PW + (COLS + 1) * BUND;
const D = ROWS * PD + (ROWS + 1) * BUND;
const WATER_Y = 0.42;
const BUND_H = 0.78;
const CANAL_Z = D / 2 + 4;
const ROAD_Z = -(D / 2 + 4.6);
const SKY = "#cfe3ea";

/* ── deterministic pseudo-random helpers ── */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function pondCenter(c: number, r: number): [number, number] {
  return [-W / 2 + BUND + PW / 2 + c * (PW + BUND), -D / 2 + BUND + PD / 2 + r * (PD + BUND)];
}

/* ── Ground with fields, farm yard, canal banks and road ── */
function Ground({ shadows }: { shadows: boolean }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(320, 320, 160, 160);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const field1 = new THREE.Color("#7fa65a");
    const field2 = new THREE.Color("#a3b86b");
    const field3 = new THREE.Color("#5f8f4a");
    const yard = new THREE.Color("#cdb98d");
    const bank = new THREE.Color("#9c8760");
    const road = new THREE.Color("#ddcba3");
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const n = valueNoise(x * 0.06, z * 0.06);
      const n2 = valueNoise(x * 0.25 + 9, z * 0.25 - 3);
      c.copy(field1).lerp(field2, n).lerp(field3, n2 * 0.45);
      // farm yard around the ponds
      const dx = Math.max(0, Math.abs(x) - (W / 2 + 7));
      const dz = Math.max(0, Math.abs(z) - (D / 2 + 2.5));
      const yardMix = 1 - THREE.MathUtils.smoothstep(Math.hypot(dx, dz), 0, 5);
      c.lerp(yard, yardMix * 0.85);
      if (Math.abs(z - CANAL_Z) < 2.4) c.lerp(bank, 0.8);
      if (Math.abs(z - ROAD_Z) < 1.7) c.lerp(road, 0.9);
      // gentle undulation far away from the farm
      const far = THREE.MathUtils.smoothstep(Math.hypot(Math.max(0, Math.abs(x) - W / 2 - 14), Math.max(0, Math.abs(z) - D / 2 - 10)), 0, 30);
      pos.setY(i, (valueNoise(x * 0.04, z * 0.04) - 0.5) * 2.2 * far);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} receiveShadow={shadows}>
      <meshStandardMaterial vertexColors roughness={1} />
    </mesh>
  );
}

/* ── Pond embankments (bunds), merged into one mesh ── */
function Bunds({ shadows }: { shadows: boolean }) {
  const geo = useMemo(() => {
    const bund = (length: number, h = BUND_H, half = 0.95, top = 0.45) => {
      const shape = new THREE.Shape();
      shape.moveTo(-half, 0);
      shape.lineTo(half, 0);
      shape.lineTo(top, h);
      shape.lineTo(-top, h);
      shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false, steps: Math.ceil(length / 2) });
      g.translate(0, 0, -length / 2);
      return g;
    };
    const parts: THREE.BufferGeometry[] = [];
    for (let j = 0; j <= COLS; j++) {
      const g = bund(D + 0.6);
      g.translate(-W / 2 + BUND / 2 + j * (PW + BUND), 0, 0);
      parts.push(g);
    }
    for (let i = 0; i <= ROWS; i++) {
      const g = bund(W + 0.6);
      g.rotateY(Math.PI / 2);
      g.translate(0, 0, -D / 2 + BUND / 2 + i * (PD + BUND));
      parts.push(g);
    }
    // canal banks
    [CANAL_Z - 1.6, CANAL_Z + 1.6].forEach((z) => {
      const g = bund(320, 0.32, 0.5, 0.25);
      g.rotateY(Math.PI / 2);
      g.translate(0, 0, z);
      parts.push(g);
    });
    const merged = mergeGeometries(parts.map((p) => {
      p.deleteAttribute("uv");
      return p;
    }));
    const pos = merged.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const top = new THREE.Color("#d6c39a");
    const grass = new THREE.Color("#7c9c54");
    const soil = new THREE.Color("#8f7650");
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);
      const z = pos.getZ(i);
      if (y > BUND_H - 0.02) c.copy(top).lerp(soil, valueNoise(x * 0.8, z * 0.8) * 0.25);
      else c.copy(soil).lerp(grass, THREE.MathUtils.smoothstep(y, WATER_Y - 0.05, BUND_H) * (0.55 + valueNoise(x, z) * 0.45));
      colors.set([c.r, c.g, c.b], i * 3);
    }
    merged.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    merged.computeVertexNormals();
    return merged;
  }, []);
  return (
    <mesh geometry={geo} castShadow={shadows} receiveShadow={shadows}>
      <meshStandardMaterial vertexColors roughness={0.95} flatShading />
    </mesh>
  );
}

/* ── Water: one plane for all ponds (bunds poke through), plus the supply canal ── */
function Water() {
  const pondMat = useMemo(
    () =>
      createWaterMaterial({
        deep: "#0b5258",
        shallow: "#3e9e8c",
        sky: SKY,
        cell: [PW + BUND, PD + BUND],
        origin: [-W / 2 + BUND / 2, -D / 2 + BUND / 2],
      }),
    [],
  );
  const canalMat = useMemo(() => createWaterMaterial({ deep: "#3f5f52", shallow: "#6b8f74", sky: SKY, waveScale: 1.6 }), []);
  useFrame(({ clock }) => {
    pondMat.uniforms.uTime.value = clock.elapsedTime;
    canalMat.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WATER_Y, 0]} material={pondMat}>
        <planeGeometry args={[W - 0.4, D - 0.4, 64, 24]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, CANAL_Z]} material={canalMat}>
        <planeGeometry args={[320, 3.0, 120, 2]} />
      </mesh>
    </>
  );
}

/* ── Sluice gates and inlet pipes on the canal side ── */
function Sluices({ shadows }: { shadows: boolean }) {
  return (
    <group>
      {Array.from({ length: COLS }).map((_, c) => {
        const [x] = pondCenter(c, ROWS - 1);
        return (
          <group key={c} position={[x - PW * 0.3, 0, D / 2 - BUND / 2]}>
            <mesh position={[0, BUND_H + 0.18, 0]} castShadow={shadows}>
              <boxGeometry args={[0.9, 0.4, 0.9]} />
              <meshStandardMaterial color="#b8bec4" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.5, 2.4]} rotation={[Math.PI / 2, 0, 0]} castShadow={shadows}>
              <cylinderGeometry args={[0.16, 0.16, 4.2, 12]} />
              <meshStandardMaterial color="#3a6f9a" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ── Feed store, office and stacked feed bags ── */
function Buildings({ shadows }: { shadows: boolean }) {
  const roofGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.65, 0);
    s.lineTo(2.65, 0);
    s.lineTo(0, 1.25);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 7.6, bevelEnabled: false });
    g.translate(0, 0, -3.8);
    g.rotateY(Math.PI / 2);
    return g;
  }, []);
  const smallRoof = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.8, 0);
    s.lineTo(1.8, 0);
    s.lineTo(0, 0.9);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 3.8, bevelEnabled: false });
    g.translate(0, 0, -1.9);
    g.rotateY(Math.PI / 2);
    return g;
  }, []);
  const bags = useMemo(() => {
    const m: THREE.Matrix4[] = [];
    const d = new THREE.Object3D();
    for (let l = 0; l < 5; l++)
      for (let a = 0; a < 4; a++)
        for (let b = 0; b < 3; b++) {
          d.position.set(a * 0.66 - 1, 0.32 + l * 0.2, b * 0.46 - 0.46);
          d.rotation.y = (l % 2) * 0.04;
          d.updateMatrix();
          m.push(d.matrix.clone());
        }
    return m;
  }, []);

  return (
    <group position={[W / 2 + 9.5, 0, -2]}>
      {/* feed store */}
      <mesh position={[0, 1.45, 0]} castShadow={shadows} receiveShadow={shadows}>
        <boxGeometry args={[7.2, 2.9, 5]} />
        <meshStandardMaterial color="#f1f0ea" roughness={0.9} />
      </mesh>
      <mesh geometry={roofGeo} position={[0, 2.9, 0]} castShadow={shadows}>
        <meshStandardMaterial color="#2d6da6" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[-0.8, 1.05, 2.52]}>
        <boxGeometry args={[2.2, 2.1, 0.05]} />
        <meshStandardMaterial color="#384957" roughness={0.7} />
      </mesh>
      <mesh position={[2.1, 1.8, 2.52]}>
        <boxGeometry args={[1.2, 0.7, 0.05]} />
        <meshStandardMaterial color="#9cc7dd" roughness={0.2} metalness={0.3} />
      </mesh>
      {/* office */}
      <group position={[-1.5, 0, -6.2]}>
        <mesh position={[0, 1.2, 0]} castShadow={shadows} receiveShadow={shadows}>
          <boxGeometry args={[3.4, 2.4, 3.6]} />
          <meshStandardMaterial color="#f6f3ec" roughness={0.9} />
        </mesh>
        <mesh geometry={smallRoof} position={[0, 2.4, 0]} castShadow={shadows}>
          <meshStandardMaterial color="#2b8a63" roughness={0.6} />
        </mesh>
      </group>
      {/* stacked feed bags on a pallet */}
      <group position={[-0.4, 0, 4.2]}>
        <mesh position={[0, 0.1, 0]} castShadow={shadows}>
          <boxGeometry args={[2.9, 0.18, 1.6]} />
          <meshStandardMaterial color="#a77b4f" roughness={1} />
        </mesh>
        <instancedMesh
          ref={(el) => {
            if (el) {
              bags.forEach((mtx, i) => el.setMatrixAt(i, mtx));
              el.instanceMatrix.needsUpdate = true;
            }
          }}
          args={[undefined, undefined, bags.length]}
          castShadow={shadows}
        >
          <boxGeometry args={[0.62, 0.19, 0.44]} />
          <meshStandardMaterial color="#f3f4f1" roughness={0.85} />
        </instancedMesh>
      </group>
    </group>
  );
}

/* ── Feed truck driving along the farm road ── */
function Truck({ shadows }: { shadows: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * 0.035) % 1;
    ref.current.position.x = -90 + t * 180;
  });
  return (
    <group ref={ref} position={[0, 0, ROAD_Z + 0.3]}>
      <mesh position={[1.9, 0.95, 0]} castShadow={shadows}>
        <boxGeometry args={[1.4, 1.4, 1.8]} />
        <meshStandardMaterial color="#1b5f9a" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[2.45, 1.2, 0]}>
        <boxGeometry args={[0.32, 0.6, 1.6]} />
        <meshStandardMaterial color="#a9cfe2" roughness={0.1} metalness={0.4} />
      </mesh>
      <mesh position={[-0.4, 1.15, 0]} castShadow={shadows}>
        <boxGeometry args={[3.2, 1.8, 1.9]} />
        <meshStandardMaterial color="#f4f6f7" roughness={0.6} />
      </mesh>
      <mesh position={[-0.4, 1.15, 0.96]}>
        <boxGeometry args={[2.6, 0.5, 0.02]} />
        <meshStandardMaterial color="#2aa167" roughness={0.6} />
      </mesh>
      {[-1.4, 0.4, 1.9].map((x) =>
        [-0.85, 0.85].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.32, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.25, 14]} />
            <meshStandardMaterial color="#1e2328" roughness={0.9} />
          </mesh>
        )),
      )}
    </group>
  );
}

/* ── Coconut palms & bushes (instanced) ── */
function Vegetation({ shadows, count }: { shadows: boolean; count: number }) {
  const { trunk, crown, matrices, bushMatrices, bushColors } = useMemo(() => {
    const rnd = mulberry32(7);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.25, 2.4, 0),
      new THREE.Vector3(0.8, 4.8, 0),
      new THREE.Vector3(1.4, 6.8, 0),
    ]);
    const trunk = new THREE.TubeGeometry(curve, 14, 0.15, 6);
    const tp = trunk.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      // taper towards the top
      const y = tp.getY(i);
      const k = 1 - (y / 6.8) * 0.35;
      const t = THREE.MathUtils.clamp(y / 6.8, 0, 1);
      const p = curve.getPoint(t);
      tp.setX(i, p.x + (tp.getX(i) - p.x) * k);
      tp.setZ(i, p.z + (tp.getZ(i) - p.z) * k);
    }
    trunk.computeVertexNormals();

    const frond = new THREE.PlaneGeometry(2.7, 0.64, 14, 2);
    frond.rotateX(-Math.PI / 2);
    frond.translate(1.35, 0, 0);
    const fp = frond.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const x = fp.getX(i);
      const z = fp.getZ(i);
      const t = x / 2.7;
      const w = t < 0.12 ? (t / 0.12) * 0.5 + 0.1 : Math.pow(Math.max(0, 1 - (t - 0.12) / 0.88), 0.75);
      const nz = z * w;
      fp.setZ(i, nz);
      fp.setY(i, 0.6 * t - 1.6 * t * t - Math.abs(nz) * 0.55);
    }
    const green = new THREE.Color("#3d7d39");
    const tip = new THREE.Color("#86ad4c");
    const fronds: THREE.BufferGeometry[] = [];
    const n = 11;
    for (let k = 0; k < n; k++) {
      const g = frond.clone();
      g.rotateZ(0.1 + rnd() * 0.35);
      g.rotateY((k / n) * Math.PI * 2 + rnd() * 0.3);
      const col = new Float32Array(g.attributes.position.count * 3);
      const c = new THREE.Color();
      for (let i = 0; i < g.attributes.position.count; i++) {
        const r = Math.hypot(g.attributes.position.getX(i), g.attributes.position.getZ(i)) / 2.7;
        c.copy(green).lerp(tip, r * 0.8);
        col.set([c.r, c.g, c.b], i * 3);
      }
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      fronds.push(g);
    }
    for (let k = 0; k < 4; k++) {
      const s = new THREE.SphereGeometry(0.16, 8, 6);
      const a = (k / 4) * Math.PI * 2;
      s.translate(Math.cos(a) * 0.2, -0.18, Math.sin(a) * 0.2);
      const col = new Float32Array(s.attributes.position.count * 3);
      for (let i = 0; i < s.attributes.position.count; i++) col.set([0.42, 0.31, 0.12], i * 3);
      s.setAttribute("color", new THREE.BufferAttribute(col, 3));
      s.deleteAttribute("uv");
      fronds.push(s);
    }
    fronds.forEach((f) => f.attributes.uv && f.deleteAttribute("uv"));
    const crown = mergeGeometries(fronds);
    crown.translate(1.4, 6.8, 0);

    const matrices: THREE.Matrix4[] = [];
    const d = new THREE.Object3D();
    const place = (x: number, z: number) => {
      d.position.set(x, 0, z);
      d.rotation.set(0, rnd() * Math.PI * 2, 0);
      d.scale.setScalar(0.75 + rnd() * 0.45);
      d.updateMatrix();
      matrices.push(d.matrix.clone());
    };
    // rows along the canal and the road, clusters near the yard
    for (let x = -70; x <= 70; x += 5.5) {
      if (matrices.length >= count) break;
      place(x + (rnd() - 0.5) * 2.5, CANAL_Z + 3.2 + rnd() * 2.5);
      if (rnd() > 0.35) place(x + (rnd() - 0.5) * 3, ROAD_Z - 3 - rnd() * 4);
    }
    for (let i = 0; i < 10 && matrices.length < count + 10; i++) {
      place(-W / 2 - 6 - rnd() * 10, (rnd() - 0.5) * 30);
      place(W / 2 + 16 + rnd() * 10, (rnd() - 0.5) * 30);
    }

    const bushMatrices: THREE.Matrix4[] = [];
    const bushColors: THREE.Color[] = [];
    const bc = [new THREE.Color("#4f7f3c"), new THREE.Color("#6b9446"), new THREE.Color("#3f6d35")];
    for (let i = 0; i < 70; i++) {
      const side = rnd() > 0.5 ? 1 : -1;
      const x = (rnd() - 0.5) * 140;
      const z = side > 0 ? CANAL_Z + 3 + rnd() * 18 : ROAD_Z - 2.5 - rnd() * 18;
      d.position.set(x, 0.2, z);
      d.rotation.set(rnd(), rnd(), rnd());
      d.scale.setScalar(0.5 + rnd() * 1.1);
      d.updateMatrix();
      bushMatrices.push(d.matrix.clone());
      bushColors.push(bc[Math.floor(rnd() * bc.length)]);
    }
    return { trunk, crown, matrices, bushMatrices, bushColors };
  }, [count]);

  return (
    <group>
      <instancedMesh
        args={[undefined, undefined, matrices.length]}
        castShadow={shadows}
        ref={(el) => {
          if (!el) return;
          matrices.forEach((m, i) => el.setMatrixAt(i, m));
          el.instanceMatrix.needsUpdate = true;
        }}
        geometry={trunk}
      >
        <meshStandardMaterial color="#8a6f4e" roughness={1} />
      </instancedMesh>
      <instancedMesh
        args={[undefined, undefined, matrices.length]}
        castShadow={shadows}
        ref={(el) => {
          if (!el) return;
          matrices.forEach((m, i) => el.setMatrixAt(i, m));
          el.instanceMatrix.needsUpdate = true;
        }}
        geometry={crown}
      >
        <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.85} />
      </instancedMesh>
      <instancedMesh
        args={[undefined, undefined, bushMatrices.length]}
        castShadow={shadows}
        ref={(el) => {
          if (!el) return;
          bushMatrices.forEach((m, i) => {
            el.setMatrixAt(i, m);
            el.setColorAt(i, bushColors[i]);
          });
          el.instanceMatrix.needsUpdate = true;
          if (el.instanceColor) el.instanceColor.needsUpdate = true;
        }}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={1} flatShading />
      </instancedMesh>
    </group>
  );
}

/* ── Aerators in every pond + their spray ── */
function Aerators({ spray }: { spray: number }) {
  const aerators = useMemo(() => {
    const list: { pos: [number, number, number]; rot: number; phase: number }[] = [];
    for (let c = 0; c < COLS; c++)
      for (let r = 0; r < ROWS; r++) {
        const [x, z] = pondCenter(c, r);
        list.push({ pos: [x - PW * 0.24, WATER_Y, z - 1.2], rot: 0, phase: c + r });
        list.push({ pos: [x + PW * 0.24, WATER_Y, z + 1.2], rot: Math.PI, phase: c * 2 + r });
      }
    return list;
  }, []);
  const emitters = useMemo<SprayEmitter[]>(() => {
    const out: SprayEmitter[] = [];
    aerators.forEach((a) => {
      const dir = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), a.rot);
      [-0.58, 0.58].forEach((ox) => {
        const off = new THREE.Vector3(ox, 0.05, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), a.rot);
        out.push({ position: new THREE.Vector3(...a.pos).add(off), dir });
      });
    });
    return out;
  }, [aerators]);

  return (
    <>
      {aerators.map((a, i) => (
        <Aerator key={i} position={a.pos} rotation={[0, a.rot, 0]} phase={a.phase} speed={0.9 + (i % 3) * 0.08} />
      ))}
      {spray > 0 && <Spray emitters={emitters} perEmitter={spray} />}
    </>
  );
}

export interface FarmSceneProps extends SceneRenderArgs {
  /** Fraction of the width to shift the farm to the right (leaves room for text) */
  shift?: number;
  cameraPosition?: [number, number, number];
}

export default function FarmScene({
  active,
  reducedMotion,
  coarsePointer,
  onReady,
  shift = 0.2,
  cameraPosition = [34, 38, 52],
}: FarmSceneProps) {
  const shadows = !coarsePointer;
  const content = (
    <>
      <Ground shadows={shadows} />
      <Bunds shadows={shadows} />
      <Water />
      <Sluices shadows={shadows} />
      <Aerators spray={coarsePointer ? 6 : 12} />
      <Buildings shadows={shadows} />
      <Truck shadows={shadows} />
      <Vegetation shadows={shadows} count={coarsePointer ? 26 : 44} />
    </>
  );

  return (
    <Canvas
      dpr={[1, coarsePointer ? 1.5 : 1.75]}
      shadows={shadows ? "percentage" : false}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: cameraPosition, fov: 30, near: 1, far: 400 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-label="Interactive 3D model of prawn farming ponds with paddlewheel aerators"
    >
      <color attach="background" args={[SKY]} />
      <fog attach="fog" args={[SKY, 70, 175]} />
      <hemisphereLight args={["#e6f4f8", "#6f8a52", 1.15]} />
      <directionalLight
        position={[35, 45, 22]}
        intensity={2.3}
        color="#fff1dc"
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-near={1}
        shadow-camera-far={140}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <ViewOffset shift={shift} />
      {coarsePointer ? (
        <AutoSpin speed={reducedMotion ? 0 : 0.035}>{content}</AutoSpin>
      ) : (
        <>
          {content}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.35}
            minPolarAngle={0.55}
            maxPolarAngle={1.2}
            target={[0, 0, 0]}
          />
        </>
      )}
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
