/**
 * React wrapper for @belentani/hypergl
 * Usage: <HyperglCanvas tier="media" onReady={...} />
 */

import { useEffect, useRef, useState, useCallback } from 'react';

import {
  createGalaxyScene,
  type GalaxyScene,
  createPostProcessing,
  type PostProcessing,
  TIERS,
  type TierName,
  detectTier,
  tierDpr,
  nextTier,
  FrameMonitor,
  mountParticles,
  type ParticlesInstance,
  createLiquidPointer,
  type LiquidPointer,
  introMotion,
  idleCameraDrift
} from '../hypergl';

export interface HyperglCanvasProps {
  /** Initial quality tier (auto-detected if not provided) */
  tier?: TierName;
  /** Callback when engine is ready */
  onReady?: (scene: GalaxyScene) => void;
  /** Callback on tier change */
  onTierChange?: (tier: TierName, reason: string) => void;
  /** Container className */
  className?: string;
  /** Container style */
  style?: React.CSSProperties;
  /** Disable auto quality adjustment */
  disableAutoQuality?: boolean;
}

export function HyperglCanvas({
  tier: initialTier,
  onReady,
  onTierChange,
  className = '',
  style = {},
  disableAutoQuality = false
}: HyperglCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [currentTier, setCurrentTier] = useState<TierName>('media');
  const [integrated, setIntegrated] = useState(true);
  const [rendererInfo, setRendererInfo] = useState('detectando…');

  const sceneRef = useRef<GalaxyScene | null>(null);
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  const postRef = useRef<PostProcessing | null>(null);
  const particlesRef = useRef<ParticlesInstance | null>(null);
  const pointerRef = useRef<LiquidPointer | null>(null);
  const monitorRef = useRef<FrameMonitor | null>(null);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(true);
  const lastTimeRef = useRef(performance.now());
  const elapsedRef = useRef(0);
  const reducedRef = useRef(false);

  const applyTier = useCallback(async (nextTier: TierName, reason?: string) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const cfg = TIERS[nextTier];
    const dpr = tierDpr(nextTier, integrated);

    scene.setPixelRatio(dpr);
    scene.setGalaxyCount(cfg.galaxy);

    if (postRef.current) {
      postRef.current.dispose();
      postRef.current = null;
    }
    postRef.current = createPostProcessing(scene.renderer, scene.scene, scene.camera, {
      enabled: cfg.post,
      bloomIntensity: cfg.bloom,
      chromaticAberration: 0.5
    });
    if (postRef.current && containerRef.current) {
      postRef.current.resize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    }

    if (particlesRef.current) {
      particlesRef.current.destroy();
      particlesRef.current = null;
    }
    try {
      particlesRef.current = await mountParticles(cfg.particles);
    } catch (err: unknown) {
      console.warn('[hypergl] particles failed:', err);
    }

    setCurrentTier(nextTier);
    if (statusRef.current) {
      statusRef.current.textContent = `Tier ${nextTier} · DPR ${dpr.toFixed(2)} · bloom ${cfg.bloom} · ${rendererInfo}${reason ? ` · ${reason}` : ''}`;
    }
    onTierChange?.(nextTier, reason || 'manual');
  }, [integrated, rendererInfo, onTierChange]);

  // Initialize on mount
  useEffect(() => {
    const container = containerRef.current;
    const panel = panelRef.current;
    if (!container || !panel) return;

    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const detected = detectTier();
    const startTier = initialTier || detected.tier;
    setCurrentTier(startTier);
    setIntegrated(detected.integrated);
    setRendererInfo(detected.renderer);

    const dpr = tierDpr(startTier, detected.integrated);
    const scene = createGalaxyScene(container, { galaxyCount: TIERS[startTier].galaxy, pixelRatio: dpr });
    sceneRef.current = scene;
    onReadyRef.current?.(scene);

    const cfg = TIERS[startTier];
    postRef.current = createPostProcessing(scene.renderer, scene.scene, scene.camera, {
      enabled: cfg.post,
      bloomIntensity: cfg.bloom,
      chromaticAberration: 0.5
    });

    pointerRef.current = createLiquidPointer(container, scene.uniforms, reducedRef.current ? 0.25 : 1);

    introMotion({ camera: scene.camera, knot: scene.knot, panel, reduced: reducedRef.current });

    mountParticles(cfg.particles).then((p: ParticlesInstance | null) => {
      particlesRef.current = p;
      if (statusRef.current) {
        statusRef.current.textContent = `Tier ${startTier} · DPR ${dpr.toFixed(2)} · bloom ${cfg.bloom} · ${detected.renderer}`;
      }
    }).catch((err: unknown) => {
      console.warn('[hypergl] particles failed:', err);
      if (statusRef.current) {
        statusRef.current.textContent = `Tier ${startTier} activo · ${detected.renderer}`;
      }
    });

    // Frame monitor for auto quality
    if (!disableAutoQuality) {
      monitorRef.current = new FrameMonitor({
        onDowngrade: () => {
          const next = nextTier(currentTier, -1);
          if (next !== currentTier) applyTier(next, 'bajada automática por frame time');
        },
        onUpgrade: () => {
          const next = nextTier(currentTier, 1);
          if (next !== currentTier) applyTier(next, 'subida automática por frame time');
        }
      });
    }

    // Resize observer
    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      scene.resize(w, h);
      if (postRef.current) postRef.current.resize(w, h);
    });
    ro.observe(container);

    // Visibility change
    const handleVisibility = () => {
      runningRef.current = !document.hidden;
      lastTimeRef.current = performance.now();
      if (runningRef.current) loop();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Cleanup
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      pointerRef.current?.dispose();
      postRef.current?.dispose();
      particlesRef.current?.destroy();
      scene.dispose();
    };
  }, [initialTier, applyTier, disableAutoQuality]);

  // Render loop
  const loop = useCallback(() => {
    if (!runningRef.current) return;
    rafRef.current = requestAnimationFrame(loop);

    const now = performance.now();
    const dt = Math.min(0.1, (now - lastTimeRef.current) / 1000);
    lastTimeRef.current = now;
    const frameMs = dt * 1000;
    elapsedRef.current += dt;

    const scene = sceneRef.current;
    if (!scene) return;

    scene.uniforms.uTime.value = elapsedRef.current;

    pointerRef.current?.tick(dt);

    scene.knot.rotation.y += dt * 0.25;
    scene.knot.rotation.x += dt * 0.08;

    if (!reducedRef.current) {
      idleCameraDrift(scene.camera, elapsedRef.current);
    }

    if (postRef.current) {
      postRef.current.setChromatic(scene.uniforms.uVelocity.value);
      postRef.current.composer.render();
    } else {
      scene.renderer.render(scene.scene, scene.camera);
    }

    monitorRef.current?.track(frameMs);
  }, []);

  // Start loop after init
  useEffect(() => {
    if (sceneRef.current) loop();
  }, [loop]);

  // Toggle button handler
  const handleToggle = useCallback(() => {
    const next = currentTier === 'alta' ? 'baja' : nextTier(currentTier, 1);
    applyTier(next, 'manual');
  }, [currentTier, applyTier]);

  return (
    <div
      ref={containerRef}
      id="hypergl-stage"
      className={`hypergl-container ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        background: '#0a0a0f',
        overflow: 'hidden',
        ...style
      }}
    >
      <div
        ref={panelRef}
        id="hypergl-panel"
        className="hypergl-panel"
        style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          right: '2rem',
          maxWidth: '480px',
          pointerEvents: 'none',
          zIndex: 100,
          color: '#e8e8f0',
          fontFamily: 'Inter, system-ui, sans-serif'
        }}
      >
        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', fontWeight: 700, margin: 0, lineHeight: 1.1 }}>
          BELENTANI <span style={{ color: '#00f0ff' }}>HYPERGL</span>
        </h1>
        <p style={{ marginTop: '1rem', opacity: 0.7, fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}>
          Motor WebGL de producción · InstancedMesh · ShaderMaterial · Calidad adaptativa
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            ref={toggleRef}
            onClick={handleToggle}
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid #00f0ff',
              borderRadius: '0.5rem',
              background: 'rgba(0, 240, 255, 0.1)',
              color: '#00f0ff',
              fontFamily: 'inherit',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            Cambiar Tier ({currentTier})
          </button>
        </div>
        <div
          ref={statusRef}
          id="hypergl-status"
          style={{ marginTop: '1rem', fontSize: '0.75rem', opacity: 0.6, fontFamily: 'monospace' }}
        >
          Iniciando…
        </div>
      </div>
    </div>
  );
}