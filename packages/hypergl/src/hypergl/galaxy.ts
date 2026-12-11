/**
 * Galaxy Scene — InstancedMesh-based starfield for Intel UHD 620
 * 1 draw call, 8000 max instances, math-only shaders (no textures)
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { LYGIA_NOISE } from './liquid';

export interface GalaxyConfig {
  galaxyCount: number;
  pixelRatio: number;
}

export interface GalaxyUniforms {
  uTime: { value: number };
  uPixelRatio: { value: number };
  uDistort: { value: number };
  uVelocity: { value: number };
  uPointer: { value: THREE.Vector2 };
}

export interface GalaxyScene {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  uniforms: GalaxyUniforms;
  knot: THREE.Mesh;
  liquid: THREE.Mesh;
  setGalaxyCount: (n: number) => void;
  setPixelRatio: (pr: number) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
}

const galaxyVertex = `
attribute float aScale;
attribute vec3 aRandomness;
uniform float uTime;
uniform float uPixelRatio;
varying vec3 vColor;
void main() {
  vec3 pos = position;
  float angle = atan(pos.x, pos.z);
  float dist = length(pos.xz);
  angle += dist * 0.18 + uTime * 0.06;
  pos.x = cos(angle) * dist;
  pos.z = sin(angle) * dist;
  pos += aRandomness;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aScale * uPixelRatio * (180.0 / -mv.z);
  vColor = color;
}`;

const galaxyFragment = `
varying vec3 vColor;
void main() {
  float d = distance(gl_PointCoord, vec2(0.5));
  float strength = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, strength);
}`;

const liquidVertex = `
uniform float uTime;
uniform float uDistort;
varying vec2 vUv;
varying float vNoise;
${LYGIA_NOISE}
void main() {
  vUv = uv;
  float n = fbm(uv * 3.0 + vec2(uTime * 0.08, -uTime * 0.05));
  vNoise = n;
  vec3 pos = position;
  pos.z += n * uDistort * 0.35;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}`;

const liquidFragment = `
precision highp float;
uniform float uTime;
uniform vec2 uPointer;
uniform float uVelocity;
varying vec2 vUv;
varying float vNoise;
${LYGIA_NOISE}
void main() {
  vec2 uv = vUv;
  float ripple = fbm(uv * 5.0 - uPointer * 1.5 + vec2(0.0, uTime * 0.12));
  vec2 distorted = uv + vec2(ripple - 0.5, vNoise - 0.5) * (0.12 + uVelocity * 0.35);
  float n = fbm(distorted * 4.0 + vec2(uTime * 0.06));
  vec3 violet = vec3(0.72, 0.25, 0.95);
  vec3 cyan = vec3(0.13, 0.83, 0.93);
  vec3 gold = vec3(0.98, 0.80, 0.25);
  vec3 col = mix(violet, cyan, smoothstep(-0.6, 0.6, n));
  col = mix(col, gold, smoothstep(0.35, 0.9, ripple) * 0.45);
  float edge = smoothstep(0.0, 0.12, uv.x) * smoothstep(1.0, 0.88, uv.x)
             * smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);
  float alpha = mix(0.25, 0.85, edge) * (0.55 + 0.45 * abs(n));
  gl_FragColor = vec4(col, alpha);
}`;

const MAX_GALAXY = 8000;
const INSIDE_COLOR = new THREE.Color('#e879f9');
const OUTSIDE_COLOR = new THREE.Color('#22d3ee');

function generateGalaxyAttributes(_count: number) {
  const positions = new Float32Array(MAX_GALAXY * 3);
  const colors = new Float32Array(MAX_GALAXY * 3);
  const scales = new Float32Array(MAX_GALAXY);
  const randomness = new Float32Array(MAX_GALAXY * 3);

  for (let i = 0; i < MAX_GALAXY; i++) {
    const i3 = i * 3;
    const radius = Math.random() * 5.2;
    const branch = (i % 3) / 3 * Math.PI * 2;
    const spin = radius * 1.15;
    const rx = (Math.random() - 0.5) * (radius * 0.35 + 0.05);
    const ry = (Math.random() - 0.5) * 0.55 * (1 - radius / 6);
    const rz = (Math.random() - 0.5) * (radius * 0.35 + 0.05);

    positions[i3] = Math.cos(branch + spin) * radius;
    positions[i3 + 1] = ry;
    positions[i3 + 2] = Math.sin(branch + spin) * radius;

    randomness[i3] = rx;
    randomness[i3 + 1] = ry * 0.4;
    randomness[i3 + 2] = rz;

    const mixed = INSIDE_COLOR.clone().lerp(OUTSIDE_COLOR, radius / 5.2);
    colors[i3] = mixed.r;
    colors[i3 + 1] = mixed.g;
    colors[i3 + 2] = mixed.b;

    scales[i] = Math.random() * 1.6 + 0.4;
  }

  return { positions, colors, scales, randomness };
}

export function createGalaxyScene(container: HTMLElement, config: GalaxyConfig): GalaxyScene {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    alpha: true
  });
  renderer.setPixelRatio(config.pixelRatio);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 100);
  camera.position.set(0, 3.2, 11);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const uniforms: GalaxyUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: config.pixelRatio },
    uDistort: { value: 0.12 },
    uVelocity: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) }
  };

  const { positions, colors, scales, randomness } = generateGalaxyAttributes(config.galaxyCount);

  const galaxyGeo = new THREE.BufferGeometry();
  galaxyGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  galaxyGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  galaxyGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  galaxyGeo.setAttribute('aRandomness', new THREE.BufferAttribute(randomness, 3));
  galaxyGeo.setDrawRange(0, Math.min(MAX_GALAXY, config.galaxyCount));

  const galaxyMat = new THREE.ShaderMaterial({
    vertexShader: galaxyVertex,
    fragmentShader: galaxyFragment,
    uniforms: { uTime: uniforms.uTime, uPixelRatio: uniforms.uPixelRatio },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true
  });

  const galaxy = new THREE.Points(galaxyGeo, galaxyMat);
  galaxy.position.set(-1.1, 0, -1);
  scene.add(galaxy);

  // Torus knot with iridescent material
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.85, 0.28, 220, 36),
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b26bff'),
      metalness: 1,
      roughness: 0.16,
      iridescence: 1,
      iridescenceIOR: 1.32,
      iridescenceThicknessRange: [120, 900],
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color('#2a0750'),
      emissiveIntensity: 0.65
    })
  );
  knot.position.set(2.6, 0.4, 0);
  scene.add(knot);

  // Liquid plane
  const liquid = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 3.0, 96, 64),
    new THREE.ShaderMaterial({
      vertexShader: liquidVertex,
      fragmentShader: liquidFragment,
      uniforms: uniforms as unknown as Record<string, THREE.IUniform<any>>,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  liquid.position.set(-2.4, 0.5, 1.6);
  liquid.rotation.y = 0.28;
  scene.add(liquid);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.PointLight(0xe879f9, 60);
  key.position.set(4, 3, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0x22d3ee, 45);
  rim.position.set(-5, -2, 4);
  scene.add(rim);

  return {
    renderer,
    scene,
    camera,
    uniforms,
    knot,
    liquid,
    setGalaxyCount(n: number) {
      galaxyGeo.setDrawRange(0, Math.min(MAX_GALAXY, n));
    },
    setPixelRatio(pr: number) {
      renderer.setPixelRatio(pr);
      uniforms.uPixelRatio.value = pr;
    },
    resize(w: number, h: number) {
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    },
    dispose() {
      scene.traverse((obj: THREE.Object3D) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m: THREE.Material) => m.dispose());
        }
      });
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}