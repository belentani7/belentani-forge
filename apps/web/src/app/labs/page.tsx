'use client';

import { HyperglCanvas } from '@belentani/hypergl/react';
import Link from 'next/link';
import { useState } from 'react';

const labs = [
  {
    slug: 'galaxia-conocimiento',
    title: 'Galaxia del Conocimiento',
    description: 'Visualización interactiva de 3.686+ recursos como estrellas en una galaxia navegable.',
    tech: ['Three.js', 'InstancedMesh', 'GLSL', 'WebGL2'],
    status: 'Producción',
  },
  {
    slug: 'cristal-liquido',
    title: 'Cristal Líquido Interactivo',
    description: 'Shader de distorsión fluida con ruido fbm, respuesta a puntero, aberración cromática.',
    tech: ['GLSL', 'LYGIA Noise', 'Post-processing'],
    status: 'Producción',
  },
  {
    slug: 'torus-iridiscente',
    title: 'Torus Iridiscente Físico',
    description: 'Material MeshPhysicalMaterial con iridiscencia, clearcoat, emissive. PBR completo.',
    tech: ['Three.js', 'PBR', 'Iridescence'],
    status: 'Producción',
  },
  {
    slug: 'particulas-adaptativas',
    title: 'Partículas tsparticles Adaptativas',
    description: 'Capa opcional de partículas que se degrada gracefulmente si falla WebGL/WebGPU.',
    tech: ['tsparticles', 'WebGL', 'Canvas2D fallback'],
    status: 'Producción',
  },
  {
    slug: 'calidad-adaptativa',
    title: 'Escalado Automático de Calidad',
    description: 'Monitor de frame-time que sube/baja tier (baja/media/alta) en tiempo real sin recargar.',
    tech: ['TypeScript', 'RAF', 'Performance API'],
    status: 'Producción',
  },
  {
    slug: 'mcp-universidad',
    title: 'MCP Server Universidad',
    description: 'Herramientas para agentes IA: buscar_curso, validar_higiene, emitir_credencial, RAG semántico.',
    tech: ['FastMCP', 'Python', 'pgvector', 'SQLAlchemy'],
    status: 'Beta',
  },
];

export default function LabsPage() {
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
              <span className="text-sm text-[var(--color-muted)]">Labs</span>
            </div>
          </div>
        </nav>

        <div className="container py-12">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Laboratorios <span className="text-gradient">BELENTANI</span>
            </h1>
            <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
              Experimentos WebGL, shaders, arquitectura, herramientas para agentes IA.
              Todo optimizado para Intel UHD 620, offline-first, sin CDNs.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labs.map((lab) => (
              <article key={lab.slug} className="card flex flex-col h-full group">
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${
                    lab.status === 'Producción' ? 'badge-primary' : 'badge-accent'
                  }`}>
                    {lab.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                  {lab.title}
                </h3>
                <p className="text-[var(--color-muted)] text-sm mb-4 flex-1">
                  {lab.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {lab.tech.map((t) => (
                    <span key={t} className="badge badge-secondary text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/labs/${lab.slug}`}
                  className="btn btn-secondary w-full mt-auto"
                >
                  Ver Demo
                </Link>
              </article>
            ))}
          </div>

          {/* Tech Stack */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6 text-center">Stack Tecnológico</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
              {[
                { name: 'Three.js', version: '0.160+' },
                { name: 'React', version: '18+' },
                { name: 'TypeScript', version: '5.4+' },
                { name: 'Tailwind', version: '3.4+' },
                { name: 'FastAPI', version: '0.115+' },
                { name: 'PostgreSQL', version: '16 + pgvector' },
              ].map((tech) => (
                <div key={tech.name} className="glass p-4 rounded-lg">
                  <div className="font-bold text-gradient">{tech.name}</div>
                  <div className="text-xs text-[var(--color-muted)]">{tech.version}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}