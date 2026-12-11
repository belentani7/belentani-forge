import { createScene } from './hypergl/galaxy.js';
import { createLiquidPointer } from './hypergl/liquid.js';
import { introMotion, idleCameraDrift } from './hypergl/motion.js';
import { mountParticles } from './hypergl/particles.js';
import { createPost } from './hypergl/post.js';
import { TIERS, detectTier, tierDpr, nextTier, FrameMonitor } from './hypergl/tiers.js';

const stage = document.getElementById('stage');
const panel = document.getElementById('panel');
const status = document.getElementById('status');
const toggleBtn = document.getElementById('tier-toggle');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const detected = detectTier();
let tier = detected.tier;
const integrated = detected.integrated;

function report(extra = '') {
  const cfg = TIERS[tier];
  const dpr = tierDpr(tier, integrated).toFixed(2);
  status.textContent = `Tier ${tier} · DPR ${dpr} · bloom ${cfg.bloom} · ${detected.renderer}${extra}`;
}

let view = null;
let post = null;
let particles = null;
let pointer = null;
let raf = 0;
let running = true;
let last = performance.now();
let elapsed = 0;

async function applyTier(next, reason) {
  if (!view) return;
  tier = next;
  const cfg = TIERS[tier];
  const dpr = tierDpr(tier, integrated);
  view.setPixelRatio(dpr);
  view.setGalaxyCount(cfg.galaxy);
  if (post) { post.dispose(); post = null; }
  post = createPost(view.renderer, view.scene, view.camera, cfg);
  if (post) post.resize(stage.clientWidth, stage.clientHeight);
  if (particles) { particles.destroy(); particles = null; }
  try {
    particles = await mountParticles(cfg.particles);
  } catch (err) {
    console.error('tsparticles:', err);
    status.textContent = `Tier ${tier} activo. tsparticles no cargó: ${err.message}`;
    return;
  }
  report(reason ? ` · ${reason}` : '');
}

const monitor = new FrameMonitor({
  onDowngrade: () => {
    const next = nextTier(tier, -1);
    if (next !== tier) void applyTier(next, 'bajada automática por frame time');
  },
  onUpgrade: () => {
    const next = nextTier(tier, 1);
    if (next !== tier) void applyTier(next, 'subida automática por frame time');
  }
});

toggleBtn.addEventListener('click', () => {
  const next = tier === 'alta' ? 'baja' : nextTier(tier, 1);
  void applyTier(next, 'manual');
});

document.addEventListener('visibilitychange', () => {
  running = !document.hidden;
  last = performance.now();
  if (running) loop();
});

window.addEventListener('beforeunload', () => {
  cancelAnimationFrame(raf);
  if (pointer) pointer.dispose();
  if (post) post.dispose();
  if (particles) particles.destroy();
  if (view) view.dispose();
});

function loop(now = performance.now()) {
  if (!running) return;
  raf = requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const frameMs = dt * 1000;
  elapsed += dt;
  view.uniforms.uTime.value = elapsed;
  if (pointer) pointer.tick(dt);
  view.knot.rotation.y += dt * 0.25;
  view.knot.rotation.x += dt * 0.08;
  if (!reduced) idleCameraDrift(view.camera, elapsed);
  if (post) post.setChromatic(view.uniforms.uVelocity.value);
  if (post) post.composer.render();
  else view.renderer.render(view.scene, view.camera);
  monitor.track(frameMs);
}

async function init() {
  status.textContent = 'Iniciando WebGL…';
  const dpr = tierDpr(tier, integrated);
  view = createScene(stage, { galaxyCount: TIERS[tier].galaxy, pixelRatio: dpr });
  const cfg = TIERS[tier];
  post = createPost(view.renderer, view.scene, view.camera, cfg);
  pointer = createLiquidPointer(stage, view.uniforms, reduced ? 0.25 : 1);
  introMotion({ camera: view.camera, knot: view.knot, panel }, reduced);
  try {
    particles = await mountParticles(cfg.particles);
  } catch (err) {
    console.error('tsparticles:', err);
    status.textContent = `WebGL activo. tsparticles no cargó: ${err.message}`;
  }
  const ro = new ResizeObserver(() => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    view.resize(w, h);
    if (post) post.resize(w, h);
  });
  ro.observe(stage);
  report();
  loop();
}

init().catch((err) => {
  console.error('HYPERGL init:', err);
  status.textContent = `Error de inicialización: ${err.message}`;
});
