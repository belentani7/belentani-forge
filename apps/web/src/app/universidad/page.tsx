'use client';

import { HyperglCanvas } from '@belentani/hypergl/react';
import Link from 'next/link';
import { useState } from 'react';

const courses = [
  {
    slug: 'ciberseguridad-fundamentos',
    title: 'Ciberseguridad: Fundamentos',
    description: 'Redes, criptografía, hardening, respuesta a incidentes. 20 semanas.',
    category: 'Ciberseguridad',
    level: 'Básico',
    duration: 20,
    modules: 8,
    resources: 45,
  },
  {
    slug: 'ciberseguridad-avanzada',
    title: 'Ciberseguridad: Avanzada',
    description: 'Penetration testing, malware analysis, threat hunting, zero-day. 20 semanas.',
    category: 'Ciberseguridad',
    level: 'Avanzado',
    duration: 20,
    modules: 10,
    resources: 60,
  },
  {
    slug: 'idiomas-tecnicos',
    title: 'Idiomas para Tecnólogos',
    description: 'Inglés técnico, documentación, comunicación internacional. 20 semanas.',
    category: 'Idiomas',
    level: 'Intermedio',
    duration: 20,
    modules: 6,
    resources: 35,
  },
  {
    slug: 'ux-seguridad',
    title: 'UX para Seguridad',
    description: 'Diseño usable de autenticación, permisos, alertas, dashboards. 20 semanas.',
    category: 'UX',
    level: 'Intermedio',
    duration: 20,
    modules: 7,
    resources: 40,
  },
];

export default function UniversidadPage() {
  const [tier, setTier] = useState<'baja' | 'media' | 'alta'>('media');
  const [filter, setFilter] = useState<'all' | 'Ciberseguridad' | 'Idiomas' | 'UX'>('all');

  const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);

  return (
    <div className="relative min-h-screen">
      {/* WebGL Background - subtle */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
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
              <span className="text-sm text-[var(--color-muted)]">Universidad</span>
            </div>
          </div>
        </nav>

        <div className="container py-12">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Universidad <span className="text-gradient">BELENTANI</span>
            </h1>
            <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
              Educación técnica de élite: ciberseguridad, idiomas técnicos, UX para seguridad.
              3.686+ recursos curados, RAG local, credenciales verificables.
            </p>
          </header>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {['all', 'Ciberseguridad', 'Idiomas', 'UX'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as typeof filter)}
                className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'} text-sm`}
              >
                {cat === 'all' ? 'Todos' : cat}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((course) => (
              <article key={course.slug} className="card flex flex-col h-full group">
                <div className="flex items-start justify-between mb-3">
                  <span className="badge badge-primary">{course.category}</span>
                  <span className="badge badge-accent">{course.level}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                  {course.title}
                </h3>
                <p className="text-[var(--color-muted)] text-sm mb-4 flex-1">
                  {course.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--color-muted)] mb-4">
                  <span>⏱️ {course.duration} sem</span>
                  <span>📦 {course.modules} módulos</span>
                  <span>📚 {course.resources} recursos</span>
                </div>
                <Link
                  href={`/universidad/${course.slug}`}
                  className="btn btn-primary w-full mt-auto"
                >
                  Ver Programa
                </Link>
              </article>
            ))}
          </div>

          {/* Stats */}
          <section className="mt-16 grid md:grid-cols-4 gap-4 text-center">
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">4</div>
              <div className="text-sm text-[var(--color-muted)]">Programas Completos</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">80</div>
              <div className="text-sm text-[var(--color-muted)]">Semanas de Contenido</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">3.6k+</div>
              <div className="text-sm text-[var(--color-muted)]">Recursos Curados</div>
            </div>
            <div className="glass p-6 rounded-lg">
              <div className="text-3xl font-bold text-gradient">MCP</div>
              <div className="text-sm text-[var(--color-muted)]">Para Agentes IA</div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}