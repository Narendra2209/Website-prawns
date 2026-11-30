"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A procedurally modelled prawn (no external model files):
 * carapace, rostrum, eyes, 6 articulated abdominal segments, telson + uropods (tail fan),
 * swimmerets, walking legs and long antennae. Fully animated.
 */

const SEGMENTS = [
  { len: 0.42, h: 0.35, w: 0.31, curl: 0.05 },
  { len: 0.4, h: 0.33, w: 0.29, curl: 0.08 },
  { len: 0.38, h: 0.3, w: 0.26, curl: 0.1 },
  { len: 0.36, h: 0.26, w: 0.22, curl: 0.12 },
  { len: 0.34, h: 0.21, w: 0.18, curl: 0.14 },
  { len: 0.44, h: 0.16, w: 0.13, curl: 0.17 },
];

const PALE = new THREE.Color("#f6dccb");
const DORSAL = new THREE.Color("#e9a184");
const CORAL = new THREE.Color("#d4543a");

function paintBody(geo: THREE.BufferGeometry, rearDarken = 0.25) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const dorsal = THREE.MathUtils.smoothstep(y, -0.1, 0.95);
    const rear = THREE.MathUtils.smoothstep(-x, 0.55, 1.0) * rearDarken;
    c.copy(PALE).lerp(DORSAL, dorsal * 0.75 + rear);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

function paintTip(geo: THREE.BufferGeometry, length: number) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp(-pos.getX(i) / length, 0, 1);
    c.copy(DORSAL).lerp(CORAL, Math.pow(t, 1.3));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

function tube(points: [number, number, number][], radius: number, segments = 40, radial = 6) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, segments, radius, radial, false);
}

type PrawnProps = ThreeElements["group"] & {
  detail?: "high" | "low";
  speed?: number;
  /** Animation phase offset, so several prawns don't move in sync */
  phase?: number;
};

export function Prawn({ detail = "high", speed = 1, phase = 0, ...props }: PrawnProps) {
  const high = detail === "high";
  const joints = useRef<(THREE.Group | null)[]>([]);
  const pleopods = useRef<(THREE.Group | null)[]>([]);
  const antennae = useRef<(THREE.Group | null)[]>([]);
  const legs = useRef<(THREE.Group | null)[]>([]);

  const res = useMemo(() => {
    const ws = high ? 36 : 16;
    const hs = high ? 24 : 10;
    const carapace = paintBody(new THREE.SphereGeometry(1, ws, hs), 0.1);
    const segment = paintBody(new THREE.SphereGeometry(1, ws, hs));

    const uropod = new THREE.SphereGeometry(1, 20, 10);
    uropod.scale(0.42, 0.028, 0.13);
    uropod.translate(-0.42, 0, 0);
    paintTip(uropod, 0.84);

    const telson = new THREE.ConeGeometry(0.065, 0.62, 12);
    telson.rotateZ(Math.PI / 2);
    telson.translate(-0.31, 0, 0);
    telson.scale(1, 0.55, 1);
    paintTip(telson, 0.62);

    const rostrum = new THREE.ConeGeometry(0.042, 0.72, 8);
    rostrum.rotateZ(-Math.PI / 2);
    rostrum.translate(0.36, 0, 0);

    const pleopod = new THREE.SphereGeometry(1, 10, 8);
    pleopod.scale(0.045, 0.15, 0.07);
    pleopod.translate(0, -0.17, 0);

    const antenna = (s: number) =>
      tube(
        [
          [0, 0, 0],
          [0.6, 0.2, 0.2 * s],
          [0.75, 0.55, 0.45 * s],
          [0.0, 0.92, 0.72 * s],
          [-1.5, 0.98, 0.88 * s],
          [-3.0, 0.72, 0.9 * s],
          [-4.1, 0.35, 0.78 * s],
        ],
        0.011,
        high ? 120 : 48,
        5,
      );
    const antennule = (s: number) =>
      tube(
        [
          [0, 0, 0],
          [0.32, 0.08, 0.08 * s],
          [0.58, 0.04, 0.14 * s],
        ],
        0.014,
        16,
        5,
      );
    const leg = (s: number, reach: number) =>
      tube(
        [
          [0, 0, 0],
          [0.06 * reach, -0.26, 0.2 * s],
          [0.16 * reach, -0.52, 0.27 * s],
          [0.3 * reach, -0.7, 0.24 * s],
        ],
        0.016,
        20,
        5,
      );

    const shell = high
      ? new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          roughness: 0.3,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          sheen: 0.6,
          sheenColor: new THREE.Color("#ffd3c0"),
          sheenRoughness: 0.45,
        })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0 });
    const accent = high
      ? new THREE.MeshPhysicalMaterial({ color: "#dc6a4c", roughness: 0.35, clearcoat: 0.8 })
      : new THREE.MeshStandardMaterial({ color: "#dc6a4c", roughness: 0.4 });
    const eye = new THREE.MeshPhysicalMaterial({ color: "#0b0b0d", roughness: 0.1, clearcoat: 1 });

    return {
      carapace,
      segment,
      uropod,
      telson,
      rostrum,
      pleopod,
      antennae: [antenna(1), antenna(-1)],
      antennules: [antennule(1), antennule(-1)],
      legs: [0, 1, 2, 3, 4].flatMap((i) => [leg(1, 1.4 - i * 0.25), leg(-1, 1.4 - i * 0.25)]),
      eyeGeo: new THREE.SphereGeometry(0.075, 16, 12),
      stalkGeo: new THREE.CylinderGeometry(0.025, 0.03, 0.12, 8),
      shell,
      accent,
      eye,
    };
  }, [high]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase;
    joints.current.forEach((j, i) => {
      if (j) j.rotation.z = SEGMENTS[i].curl + Math.sin(t * 2.1 - i * 0.55) * 0.075;
    });
    pleopods.current.forEach((p, i) => {
      if (p) p.rotation.z = Math.sin(t * 9 - Math.floor(i / 2) * 0.9) * 0.5;
    });
    antennae.current.forEach((a, i) => {
      if (!a) return;
      a.rotation.y = Math.sin(t * 0.8 + i * 1.7) * 0.07;
      a.rotation.z = Math.sin(t * 1.1 + i) * 0.05;
    });
    legs.current.forEach((l, i) => {
      if (l) l.rotation.z = Math.sin(t * 3 - Math.floor(i / 2) * 0.7) * 0.12;
    });
  });

  // Build the articulated abdomen as nested groups so each joint bends the rest of the tail.
  const buildChain = (i: number): React.ReactNode => {
    if (i >= SEGMENTS.length) {
      return (
        <group>
          <mesh geometry={res.telson} material={res.shell} castShadow />
          {[
            [0.12, 0.38],
            [0.1, 0.7],
            [-0.12, -0.38],
            [-0.1, -0.7],
          ].map(([z, ry], k) => (
            <mesh
              key={k}
              geometry={res.uropod}
              material={res.shell}
              position={[0.02, -0.01, z]}
              rotation={[0, ry, 0]}
              castShadow
            />
          ))}
        </group>
      );
    }
    const s = SEGMENTS[i];
    return (
      <group
        ref={(el) => {
          joints.current[i] = el;
        }}
        rotation={[0, 0, s.curl]}
      >
        <mesh
          geometry={res.segment}
          material={res.shell}
          position={[-s.len * 0.5, 0, 0]}
          scale={[s.len * 0.64, s.h, s.w]}
          castShadow
        />
        {high &&
          i < 5 &&
          [1, -1].map((side) => (
            <group
              key={side}
              position={[-s.len * 0.5, -s.h * 0.72, 0.085 * side]}
              rotation={[0.28 * side, 0, 0]}
            >
              <group
                ref={(el) => {
                  pleopods.current[i * 2 + (side > 0 ? 0 : 1)] = el;
                }}
              >
                <mesh geometry={res.pleopod} material={res.accent} />
              </group>
            </group>
          ))}
        <group position={[-s.len, 0, 0]}>{buildChain(i + 1)}</group>
      </group>
    );
  };

  return (
    <group {...props}>
      {/* Head & thorax */}
      <mesh geometry={res.carapace} material={res.shell} position={[0.38, 0.03, 0]} scale={[0.8, 0.38, 0.34]} castShadow />
      <mesh geometry={res.rostrum} material={res.accent} position={[1.02, 0.2, 0]} rotation={[0, 0, 0.22]} castShadow />
      {[1, -1].map((side) => (
        <group key={side} position={[1.02, 0.13, 0.15 * side]} rotation={[0.5 * side, 0, -0.4]}>
          <mesh geometry={res.stalkGeo} material={res.shell} position={[0, 0.04, 0]} />
          <mesh geometry={res.eyeGeo} material={res.eye} position={[0, 0.11, 0]} />
        </group>
      ))}

      {/* Antennae */}
      {res.antennae.map((geo, i) => (
        <group
          key={`ant-${i}`}
          position={[1.08, 0.04, i === 0 ? 0.1 : -0.1]}
          ref={(el) => {
            antennae.current[i] = el;
          }}
        >
          <mesh geometry={geo} material={res.accent} />
        </group>
      ))}
      {high &&
        res.antennules.map((geo, i) => (
          <mesh key={`aul-${i}`} geometry={geo} material={res.accent} position={[1.12, 0.0, i === 0 ? 0.05 : -0.05]} />
        ))}

      {/* Walking legs */}
      {high &&
        res.legs.map((geo, i) => {
          const pair = Math.floor(i / 2);
          const side = i % 2 === 0 ? 1 : -1;
          return (
            <group
              key={`leg-${i}`}
              position={[0.78 - pair * 0.2, -0.2, 0.11 * side]}
              ref={(el) => {
                legs.current[i] = el;
              }}
            >
              <mesh geometry={geo} material={res.accent} />
            </group>
          );
        })}

      {/* Abdomen + tail fan */}
      <group position={[-0.24, 0.04, 0]}>{buildChain(0)}</group>
    </group>
  );
}
