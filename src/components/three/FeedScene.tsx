"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ReadySignal } from "./shared";
import type { SceneRenderArgs } from "./Lazy3D";

export interface BagVariant {
  brand: string;
  name: string;
  category: string;
  pellet: string;
  color: string;
  weight: string;
}

const W = 1.6;
const H = 2.3;
const DEPTH = 0.62;

function fontFamily(varName: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wovenBackground(ctx: CanvasRenderingContext2D, w: number, h: number, base: string) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.05;
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** Stylised prawn emblem drawn with simple shapes. */
function drawPrawnEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  const segs = 9;
  for (let i = 0; i < segs; i++) {
    const a = -Math.PI * 0.95 + (i / (segs - 1)) * Math.PI * 1.25;
    const rad = r * (0.95 - i * 0.03);
    const size = r * (0.34 - i * 0.025);
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * rad * 0.62, Math.sin(a) * rad * 0.62, size, size * 0.8, a + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // tail fan
  const ta = -Math.PI * 0.95 + Math.PI * 1.25 + 0.25;
  const tx = Math.cos(ta) * r * 0.55;
  const ty = Math.sin(ta) * r * 0.55;
  for (const off of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(tx + Math.cos(ta + off) * r * 0.16, ty + Math.sin(ta + off) * r * 0.16, r * 0.2, r * 0.07, ta + off, 0, Math.PI * 2);
    ctx.fill();
  }
  // antennae
  ctx.lineWidth = r * 0.03;
  ctx.lineCap = "round";
  const hx = Math.cos(-Math.PI * 0.95) * r * 0.6;
  const hy = Math.sin(-Math.PI * 0.95) * r * 0.6;
  for (const k of [0, 1]) {
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.bezierCurveTo(hx - r * 0.5, hy - r * (0.9 + k * 0.2), hx + r * 0.9, hy - r * (1.3 + k * 0.15), hx + r * (1.5 + k * 0.2), hy - r * (0.4 + k * 0.1));
    ctx.stroke();
  }
  ctx.restore();
}

function drawFront(canvas: HTMLCanvasElement, v: BagVariant) {
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;
  const display = fontFamily("--font-display-face", "system-ui, sans-serif");
  const body = fontFamily("--font-body", "system-ui, sans-serif");

  wovenBackground(ctx, w, h, "#f8f7f3");

  // coloured header with a wave edge
  const grad = ctx.createLinearGradient(0, 0, w, h * 0.42);
  grad.addColorStop(0, "#071a2c");
  grad.addColorStop(1, v.color);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h * 0.36);
  ctx.bezierCurveTo(w * 0.7, h * 0.44, w * 0.35, h * 0.3, 0, h * 0.39);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = `700 34px ${body}`;
  ctx.textAlign = "center";
  ctx.fillText("PREMIUM PRAWN FEED", w / 2, 92);
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 92px ${display}`;
  ctx.fillText(v.brand.toUpperCase(), w / 2, 200, w - 120);

  drawPrawnEmblem(ctx, w / 2 + 10, 390, 120, "rgba(255,255,255,0.92)");

  // product name
  ctx.fillStyle = "#071a2c";
  ctx.font = `800 104px ${display}`;
  const words = v.name.split(" ");
  const lines: string[] = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > w - 140 && line) {
      lines.push(line);
      line = word;
    } else line = test;
  });
  lines.push(line);
  lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, w / 2, 760 + i * 110, w - 100));

  const after = 760 + Math.min(lines.length, 2) * 110;
  ctx.fillStyle = v.color;
  ctx.font = `700 46px ${body}`;
  ctx.fillText(v.category.toUpperCase(), w / 2, after + 10);

  // pellet size badge
  ctx.font = `700 44px ${body}`;
  const label = `PELLET  ${v.pellet}`;
  const bw = ctx.measureText(label).width + 80;
  roundRect(ctx, w / 2 - bw / 2, after + 60, bw, 84, 42);
  ctx.fillStyle = v.color;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, w / 2, after + 117);

  // footer
  ctx.fillStyle = "#071a2c";
  ctx.fillRect(0, h - 170, w, 170);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 40px ${body}`;
  ctx.textAlign = "left";
  ctx.fillText("NET WT.", 80, h - 72);
  ctx.textAlign = "right";
  ctx.font = `800 64px ${display}`;
  ctx.fillText(v.weight, w - 80, h - 66);
  ctx.fillStyle = v.color;
  ctx.fillRect(0, h - 182, w, 12);
}

function drawBack(canvas: HTMLCanvasElement, v: BagVariant) {
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;
  const display = fontFamily("--font-display-face", "system-ui, sans-serif");
  const body = fontFamily("--font-body", "system-ui, sans-serif");
  wovenBackground(ctx, w, h, "#f8f7f3");
  ctx.fillStyle = v.color;
  ctx.fillRect(0, 0, w, 220);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = `800 84px ${display}`;
  ctx.fillText(v.brand.toUpperCase(), w / 2, 150, w - 120);
  drawPrawnEmblem(ctx, w / 2, 560, 170, v.color);
  ctx.fillStyle = "#071a2c";
  ctx.font = `700 52px ${body}`;
  ctx.fillText("QUALITY PRAWN FEED", w / 2, 920);
  ctx.font = `500 40px ${body}`;
  ctx.fillStyle = "#4a6072";
  ctx.fillText("Store in a cool, dry place.", w / 2, 1010);
  ctx.fillText("Keep away from direct sunlight.", w / 2, 1066);
  ctx.fillStyle = "#071a2c";
  ctx.fillRect(0, h - 120, w, 120);
}

function useBagTextures(variant: BagVariant) {
  const tex = useMemo(() => {
    const make = () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 1472;
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return { c, t };
    };
    return { front: make(), back: make() };
  }, []);

  useEffect(() => {
    const draw = () => {
      drawFront(tex.front.c, variant);
      drawBack(tex.back.c, variant);
      tex.front.t.needsUpdate = true;
      tex.back.t.needsUpdate = true;
    };
    draw();
    // redraw once web fonts are ready so the label uses the site typography
    document.fonts?.ready.then(draw).catch(() => {});
  }, [tex, variant]);

  return tex;
}

function FeedBag({ variant, reducedMotion }: { variant: BagVariant; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef({ start: -10, from: 0 });
  const tex = useBagTextures(variant);

  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(W, H, DEPTH, 40, 48, 8);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const nx = x / (W / 2);
      const ny = y / (H / 2);
      const puff = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(nx), 3))) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(ny), 8)));
      const wrinkle = Math.sin(y * 9 + x * 3) * 0.008 + Math.sin(x * 13) * 0.004;
      p.setZ(i, z * (0.18 + 0.82 * puff) + Math.sign(z) * wrinkle * puff);
      p.setX(i, x * (1 - 0.06 * Math.pow(Math.abs(ny), 6)));
      p.setY(i, y * (1 - 0.015 * Math.pow(Math.abs(nx), 2)));
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const materials = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({ color: variant.color, roughness: 0.55, sheen: 0.4 });
    const front = new THREE.MeshPhysicalMaterial({ map: tex.front.t, roughness: 0.5, sheen: 0.3, sheenColor: new THREE.Color("#ffffff") });
    const back = new THREE.MeshPhysicalMaterial({ map: tex.back.t, roughness: 0.5, sheen: 0.3 });
    return [side, side, side, side, front, back];
  }, [tex, variant.color]);

  useEffect(() => {
    spin.current = { start: performance.now() / 1000, from: 0 };
  }, [variant.name]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const now = performance.now() / 1000;
    const p = Math.min(1, (now - spin.current.start) / 1.1);
    const ease = 1 - Math.pow(1 - p, 3);
    const sway = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.35;
    g.rotation.y = -0.35 + sway + (p < 1 ? ease * Math.PI * 2 : 0);
  });

  return (
    <group ref={group} position={[0, -0.12, 0]}>
      <mesh geometry={geo} material={materials} castShadow />
      {[H / 2 - 0.02, -H / 2 + 0.02].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[W * 0.96, 0.09, 0.13]} />
          <meshStandardMaterial color="#e9e6dc" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

const PELLET_COLORS = ["#7a4a22", "#8a5a2c", "#6b3f1c", "#94653a"].map((c) => new THREE.Color(c));

function FallingPellets({ count = 120 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 3.2,
        z: 0.5 + Math.random() * 1.3,
        v: 0.5 + Math.random() * 0.6,
        p: Math.random() * 5,
        rx: Math.random() * 4,
        rz: Math.random() * 4,
      })),
    [count],
  );
  const d = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      const y = 3.2 - ((t * s.v + s.p) % 4.6);
      d.position.set(s.x, y, s.z);
      d.rotation.set(t * s.rx, 0, t * s.rz);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={(el) => {
        ref.current = el;
        if (el) {
          for (let i = 0; i < count; i++) el.setColorAt(i, PELLET_COLORS[i % PELLET_COLORS.length]);
          if (el.instanceColor) el.instanceColor.needsUpdate = true;
        }
      }}
      args={[undefined, undefined, count]}
      frustumCulled={false}
      castShadow
    >
      <cylinderGeometry args={[0.035, 0.035, 0.085, 8]} />
      <meshStandardMaterial roughness={0.85} />
    </instancedMesh>
  );
}

function PelletPile({ count = 320 }: { count?: number }) {
  const matrices = useMemo(() => {
    const d = new THREE.Object3D();
    const out: THREE.Matrix4[] = [];
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(Math.random()) * 0.95;
      const a = Math.random() * Math.PI * 2;
      d.position.set(Math.cos(a) * r * 1.3, -1.32 + (1 - r / 0.95) * 0.34 + Math.random() * 0.03, Math.sin(a) * r * 0.6);
      d.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      d.updateMatrix();
      out.push(d.matrix.clone());
    }
    return out;
  }, [count]);
  return (
    <group position={[0.95, 0, 1.05]}>
      <instancedMesh
        ref={(el) => {
          if (!el) return;
          matrices.forEach((m, i) => {
            el.setMatrixAt(i, m);
            el.setColorAt(i, PELLET_COLORS[i % PELLET_COLORS.length]);
          });
          el.instanceMatrix.needsUpdate = true;
          if (el.instanceColor) el.instanceColor.needsUpdate = true;
        }}
        args={[undefined, undefined, count]}
        castShadow
      >
        <cylinderGeometry args={[0.035, 0.035, 0.085, 8]} />
        <meshStandardMaterial roughness={0.85} />
      </instancedMesh>
    </group>
  );
}

export interface FeedSceneProps extends SceneRenderArgs {
  variant: BagVariant;
  /** Colour of the contact shadow (use a lighter tone on dark sections) */
  shadowColor?: string;
}

export default function FeedScene({ active, reducedMotion, coarsePointer, onReady, variant, shadowColor = "#071a2c" }: FeedSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0.5, 6.6], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      aria-label={`3D view of ${variant.name} prawn feed bag`}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#fff6ec" />
      <directionalLight position={[-4, 2, -2]} intensity={1.2} color="#7fd9e6" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 4, 4]} scale={[8, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[4, 4, 1]} color="#bdf0f6" />
      </Environment>
      <FeedBag variant={variant} reducedMotion={reducedMotion} />
      {!reducedMotion && <FallingPellets count={coarsePointer ? 60 : 110} />}
      <PelletPile count={coarsePointer ? 200 : 320} />
      <ContactShadows position={[0, -1.36, 0]} scale={7} far={3} blur={2.4} opacity={0.4} color={shadowColor} />
      {!coarsePointer && (
        <OrbitControls enableZoom={false} enablePan={false} enableDamping minPolarAngle={1.05} maxPolarAngle={1.75} />
      )}
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
