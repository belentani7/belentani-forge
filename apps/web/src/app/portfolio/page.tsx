'use client';

import { HyperglCanvas } from '@belentani/hypergl/react';
import Link from 'next/link';
import { useState } from 'react';

const projects = [
  {
    slug: 'belentani-es',
    title: 'belentani.es',
    description: 'Portfolio oficial en producción. 533 commits, 40k+ LOC. Next.js, Three.js, WebGL galaxias.',
    tech: ['Next.js', 'Three.js', 'TypeScript', 'Tailwind'],
    status: 'Producción',
    url: 'https://belentani.es',
  },
  {
    slug: 'omega-showcase',
    title: 'BELENTANI OMEGA Showcase',
    description: 'Arqueología visual: 10 ediciones navegables del universo OMEGA. 134 commits, 40k+ LOC.',
    tech: ['Vanilla JS', 'WebGL', 'Canvas', 'CSS Custom Props'],
    status: 'Producción',
    url: '#',
  },
  {
    slug: 'secure-t',
    title: 'Secure-T University',
    description: 'Plataforma de ciberseguridad y campus educativo. React 19, Vite, Tailwind 4, Express, SQLite.',
    tech: ['React 19', 'Vite', 'Express', 'SQLite', 'Vitest'],
    status: 'Producción',
    url: 'https://secure-t.vercel.app',
  },
  {
    slug: 'manos-abiertas',
    title: 'Manos Abiertas',
    description: '3.686+ recursos educativos abiertos. RAG-ready, pgvector, MCP server para agentes.',
    tech: ['Python', 'FastAPI', 'pgvector', 'MCP', 'Sentence Transformers'],
    status: 'Producción',
    url: '#',
  },
  {
    slug: 'hypergl-engine',
    title: '@belentani/hypergl',
    description: 'Motor WebGL canónico: InstancedMesh, ShaderMaterial, quality tiers, React wrapper. 3k+ LOC.',
    tech: ['Three.js', 'GLSL', 'TypeScript', 'Vite', 'Vitest'],
    status: 'Producción',
    url: 'https://github.com/belentani7/belentani-hypergl',
  },
  {
    slug: 'agent-orchestration',
    title: 'Agent Orchestration Machine',
    description: 'Orquestación de agentes IA con skills, MCP, subagents. Framework de desarrollo autónomo.',
    tech: ['Python', 'MCP', 'Subagents', 'Skills', 'CLI'],
    status: 'Desarrollo',
    url: 'https://github.com/belentani7/agent-orchestration-machine',
  },
];

export default function PortfolioPage() {
  const [tier, setTier] = useState<'baja' | 'media' | 'alta'>('media');

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <HyperglCanvas
          tier={tier}
          disableAutoQuality={false}
          className="w-full h-full"
          onTierChange={(newTier) => setTier(newTier)}
        />
      </div>

      <main className="relative z-10 min-h-screen">
        <nav className="glass border-b border-[var(--color-border)] sticky top-0 z-50">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-gradient">BELENTANI</Link>
            <div className="flex items-center gap-4">
              <Link href="/" className="btn btn-ghost text-sm">← Inicio</Link>
              <span className="text-sm text-[var(--color-muted)]">Portfolio</span>
            </div>
          </div>
        </nav>

        <div className="container py-12">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Portfolio <span className="text-gradient">BELENTANI</span>
            </h1>
            <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
              Proyectos de producción del ecosistema BELENTANI / NOIACORE / PVC-U.
              Código real, sin demos, verificado en CI/CD.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article key={project.slug} className="card flex flex-col h-full group">
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${
                    project.status === 'Producción' ? 'badge-primary' : 'badge-accent'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[var(--color-muted)] text-sm mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="badge badge-secondary text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 mt-auto">
                  <Link
                    href={project.url}
                    target={project.url !== '#' ? '_blank' : undefined}
                    rel={project.url !== '#' ? 'noopener noreferrer' : undefined}
                    className="btn btn-primary flex-1 text-center"
                  >
                    {project.url !== '#' ? 'Ver en Vivo' : 'Próximamente'}
                  </Link>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="btn btn-secondary flex-1 text-center"
                  >
                    Detalles
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Stats */}
          <section className="mt-16 grid md:grid-cols-4 gap-4 text-center">
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">13</div>
              <div className="text-sm text-[var(--color-muted)]">Repos Producción</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">350k+</div>
              <div className="text-sm text-[var(--color-muted)]">Líneas de Código</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">4.8k</div>
              <div className="text-sm text-[var(--color-muted)]">Commits Propios</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">100%</div>
              <div className="text-sm text-[var(--color-muted)]">Offline-First</div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}