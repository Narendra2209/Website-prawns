import * as THREE from "three";

interface WaterOptions {
  deep?: string;
  shallow?: string;
  sky?: string;
  /** Size of a pond cell, used to give neighbouring ponds slightly different tints */
  cell?: [number, number];
  origin?: [number, number];
  waveScale?: number;
  opacity?: number;
}

/**
 * Lightweight animated water: analytic wave normals, fresnel sky reflection,
 * sun glints and per-pond tint variation. Supports scene fog.
 */
export function createWaterMaterial({
  deep = "#0d5960",
  shallow = "#3a9f93",
  sky = "#d6ecf1",
  cell = [1000, 1000],
  origin = [0, 0],
  waveScale = 1,
  opacity = 1,
}: WaterOptions = {}) {
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(deep) },
      uShallow: { value: new THREE.Color(shallow) },
      uSky: { value: new THREE.Color(sky) },
      uSun: { value: new THREE.Vector3(0.5, 0.8, 0.35).normalize() },
      uCell: { value: new THREE.Vector2(cell[0], cell[1]) },
      uOrigin: { value: new THREE.Vector2(origin[0], origin[1]) },
      uWaveScale: { value: waveScale },
      uOpacity: { value: opacity },
    },
  ]);

  return new THREE.ShaderMaterial({
    uniforms,
    fog: true,
    transparent: opacity < 1,
    depthWrite: opacity >= 1,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorld;
      #include <fog_pars_vertex>
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        world.y += sin(world.x * 0.9 + uTime * 1.2) * 0.012 + cos(world.z * 1.1 + uTime * 0.9) * 0.012;
        vWorld = world.xyz;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform vec3 uSun;
      uniform vec2 uCell;
      uniform vec2 uOrigin;
      uniform float uWaveScale;
      uniform float uOpacity;
      varying vec3 vWorld;
      #include <fog_pars_fragment>

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

      float wave(vec2 p) {
        p *= uWaveScale;
        return sin(p.x * 1.7 + uTime * 1.3) * 0.5
             + sin(p.y * 2.3 - uTime * 1.1) * 0.5
             + sin((p.x + p.y) * 3.1 + uTime * 1.7) * 0.25
             + sin((p.x - p.y) * 5.3 - uTime * 2.1) * 0.12
             + sin((p.x * 0.7 - p.y * 1.3) * 9.0 + uTime * 2.9) * 0.05;
      }

      void main() {
        vec2 p = vWorld.xz;
        float e = 0.04;
        float h = wave(p);
        vec3 n = normalize(vec3(
          -(wave(p + vec2(e, 0.0)) - h) / e * 0.045,
          1.0,
          -(wave(p + vec2(0.0, e)) - h) / e * 0.045
        ));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(n, V), 0.0), 4.0);

        vec2 cellId = floor((p - uOrigin) / uCell);
        float tint = hash(cellId);
        vec3 base = mix(uDeep, uShallow, 0.25 + 0.5 * tint + h * 0.04);

        vec3 col = mix(base, uSky, clamp(fres * 0.85 + 0.08, 0.0, 1.0));
        vec3 H = normalize(uSun + V);
        float spec = pow(max(dot(n, H), 0.0), 180.0);
        col += vec3(1.0, 0.98, 0.92) * spec * 1.2;

        gl_FragColor = vec4(col, uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
}

/** Soft radial white texture used for foam patches. */
export function createFoamTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.45, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // speckle for a frothy look
  for (let i = 0; i < 220; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * size * 0.42;
    ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.4})`;
    ctx.beginPath();
    ctx.arc(size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r, 1 + Math.random() * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
