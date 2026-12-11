'use client';

import { HyperglCanvas } from '@belentani/hypergl/react';
import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const [tier, setTier] = useState<'baja' | 'media' | 'alta'>('media');

  return (
    <div className="relative min-h-screen">
      {/* WebGL Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <HyperglCanvas
          tier={tier}
          disableAutoQuality={false}
          className="w-full h-full"
          onTierChange={(newTier) => setTier(newTier)}
        />
      </div>

      {/* Foreground Content */}
      <main className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="glass border-b border-[var(--color-border)] sticky top-0 z-50">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-gradient" aria-label="BELENTANI Home">
              BELENTANI
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/universidad" className="btn btn-secondary text-sm">
                Universidad
              </Link>
              <Link href="/portfolio" className="btn btn-secondary text-sm">
                Portfolio
              </Link>
              <Link href="/labs" className="btn btn-secondary text-sm">
                Labs
              </Link>
              <div className="hidden md:flex items-center gap-2 px-3 py-1 glass rounded-full text-xs text-[var(--color-muted)]">
                <span>Tier:</span>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as 'baja' | 'media' | 'alta')}
                  className="input bg-transparent border-none px-2 py-0 text-[var(--color-fg)] focus:ring-0"
                  aria-label="Calidad gráfica"
                >
                  <option value="baja">Baja (UHD 620)</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="container text-center max-w-4xl">
            <div className="glass p-8 md:p-12 rounded-xl mb-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                BELENTANI
                <br />
                <span className="text-gradient">HYPERGL</span>
              </h1>
              <p className="text-lg md:text-xl text-[var(--color-muted)] mb-8 max-w-2xl mx-auto">
                Motor WebGL de producción · InstancedMesh + ShaderMaterial · Calidad adaptativa para Intel UHD 620
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/universidad" className="btn btn-primary text-lg px-8 py-3">
                  Entrar a la Universidad
                </Link>
                <Link href="/portfolio" className="btn btn-secondary text-lg px-8 py-3">
                  Ver Portfolio
                </Link>
                <Link href="/labs" className="btn btn-ghost text-lg px-8 py-3">
                  Explorar Labs
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="glass p-6 rounded-lg">
                <div className="text-3xl md:text-4xl font-bold text-gradient">13</div>
                <div className="text-sm text-[var(--color-muted)]">Repos Producción</div>
              </div>
              <div className="glass p-6 rounded-lg">
                <div className="text-3xl md:text-4xl font-bold text-gradient">3.6k+</div>
                <div className="text-sm text-[var(--color-muted)]">Recursos Educativos</div>
              </div>
              <div className="glass p-6 rounded-lg">
                <div className="text-3xl md:text-4xl font-bold text-gradient">60fps</div>
                <div className="text-sm text-[var(--color-muted)]">En UHD 620</div>
              </div>
              <div className="glass p-6 rounded-lg">
                <div className="text-3xl md:text-4xl font-bold text-gradient">Offline</div>
                <div className="text-sm text-[var(--color-muted)]">First Architecture</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Ecosistema BELENTANI / NOIACORE</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="card group">
                <div className="text-gradient text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold mb-2">Universidad de Ciberseguridad</h3>
                <p className="text-[var(--color-muted)] mb-4">
                  Secure-T + ManosAbiertas + Lingua Abierta. 4 programas, 80 semanas, 3.6k+ recursos.
                  RAG local con pgvector, MCP para agentes IA.
                </p>
                <Link href="/universidad" className="btn btn-primary w-full">
                  Explorar Cursos
                </Link>
              </article>

              <article className="card group">
                <div className="text-gradient text-4xl mb-4">🎨</div>
                <h3 className="text-xl font-bold mb-2">Visuales WebGL</h3>
                <p className="text-[var(--color-muted)] mb-4">
                  belentani-hypergl: galaxias interactivas, cristal líquido, aberración cromática.
                  1 draw call, 8000 instancias, shaders math-only. Optimizado para UHD 620.
                </p>
                <Link href="/labs" className="btn btn-secondary w-full">
                  Ver Demos
                </Link>
              </article>

              <article className="card group">
                <div className="text-gradient text-4xl mb-4">⚙️</div>
                <h3 className="text-xl font-bold mb-2">Infraestructura</h3>
                <p className="text-[var(--color-muted)] mb-4">
                  FastAPI + PostgreSQL + pgvector + MCP Server. Docker multi-etapa, offline-first.
                  gitleaks, ruff, pyright, TypeScript strict. CI/CD verificado.
                </p>
                <Link href="https://github.com/belentani7" target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                  GitHub
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[var(--color-border)] py-8 px-4">
          <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--color-muted)]">
              © 2026 Pedro Marcos Santos Belentani — BELENTANI / NOIACORE / PVC-U
            </p>
            <div className="flex items-center gap-6">
              <a href="https://github.com/belentani7" target="_blank" rel="noopener noreferrer" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                GitHub
              </a>
              <a href="https://belentani.es" target="_blank" rel="noopener noreferrer" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                belentani.es
              </a>
              <a href="mailto:pedro@belentani.com" className="text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                Contacto
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}