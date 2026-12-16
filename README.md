# BELENTANI FORGE

> Monorepo for the Belentani ecosystem: WebGL engine (hypergl), Backend API (FastAPI), UI components, Web app, MCP client.

[![CI](https://github.com/belentani/belentani-forge/actions/workflows/ci.yml/badge.svg)](https://github.com/belentani/belentani-forge/actions/workflows/ci.yml)
[![CD](https://github.com/belentani/belentani-forge/actions/workflows/cd.yml/badge.svg)](https://github.com/belentani/belentani-forge/actions/workflows/cd.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node: >=22](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org/)
[![Python: >=3.12](https://img.shields.io/badge/python-%3E%3D3.12-blue)](https://www.python.org/)
[![pnpm: >=9](https://img.shields.io/badge/pnpm-%3E%3D9-orange)](https://pnpm.io/)

## 🏗 Architecture

```
belentani-forge/
├── apps/
│   └── web/                 # Next.js 15 + React 19 web application
├── packages/
│   ├── hypergl/             # WebGL engine (Three.js, R3F, GSAP, Postprocessing)
│   ├── backend/             # FastAPI + PostgreSQL + pgvector + MCP Server
│   ├── ui/                  # Shared React components (Radix UI + Tailwind)
│   └── mcp-client/          # TypeScript MCP client
├── docker-compose.yml       # Local development stack
├── .github/workflows/       # CI/CD pipelines
└── turbo.json              # Turborepo config (optional)
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 22.0.0
- **pnpm** >= 9.0.0
- **Python** >= 3.12
- **PostgreSQL** >= 16 (or Docker)
- **Redis** >= 7 (or Docker)

### Installation

```bash
# Clone the repository
git clone https://github.com/belentani/belentani-forge.git
cd belentani-forge

# Install dependencies
pnpm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Start local development stack (PostgreSQL + Redis)
docker-compose up -d postgres redis

# Run database migrations
pnpm db:migrate

# Seed database (optional)
pnpm db:seed

# Start all development servers
pnpm dev
```

### Development URLs

| Service | URL | Description |
|---------|-----|-------------|
| Web App | http://localhost:3000 | Main Next.js application |
| Backend API | http://localhost:8000 | FastAPI backend |
| API Docs | http://localhost:8000/docs | Swagger UI |
| HyperGL | http://localhost:4173 | WebGL engine demo |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache/Queue |

## 📦 Packages

### @belentani/web
**Next.js 15 + React 19** web application with App Router, Server Components, and Turbopack.

```bash
# Development
pnpm dev:web

# Build
pnpm build:web

# Test
pnpm test --filter=@belentani/web
```

### @belentani/hypergl
**Production WebGL engine** built with Three.js, React Three Fiber, Drei, GSAP, Postprocessing, and LYGIA shaders. Adaptive quality for Intel UHD 620.

```bash
# Development
pnpm dev:hypergl

# Build
pnpm build:hypergl

# Test
pnpm test --filter=@belentani/hypergl
```

### @belentani/backend
**FastAPI + PostgreSQL + pgvector + MCP Server** with Redis, Celery, and full observability.

```bash
# Development
pnpm dev:backend

# Database operations
pnpm db:migrate
pnpm db:seed
pnpm db:generate

# Test
pnpm test --filter=@belentani/backend
```

### @belentani/ui
**Shared React components** built on Radix UI primitives with Tailwind CSS, design tokens, and accessibility first.

```bash
# Development
pnpm dev --filter=@belentani/ui

# Build
pnpm build:ui

# Test
pnpm test --filter=@belentani/ui
```

### @belentani/mcp-client
**TypeScript MCP client** for Model Context Protocol servers with transport abstraction.

```bash
# Build
pnpm build:mcp-client

# Test
pnpm test --filter=@belentani/mcp-client
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` from `.env.example`:

```env
# Database
DATABASE_URL=postgresql+asyncpg://belentani:password@localhost:5432/belentani
POSTGRES_PASSWORD=your-secure-password

# Redis
REDIS_URL=redis://localhost:6379/0

# Auth
SECRET_KEY=your-super-secret-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# API
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000

# External APIs (optional)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-...
```

### Quality Gates

All packages enforce strict quality standards:

| Check | Tool | Command |
|-------|------|---------|
| TypeScript | tsc | `pnpm typecheck` |
| Linting | ESLint 9 | `pnpm lint` |
| Formatting | Prettier | `pnpm format` |
| Unit Tests | Vitest / pytest | `pnpm test` |
| E2E Tests | Playwright | `pnpm test:e2e` |
| Security | Gitleaks / npm audit | `pnpm security` |

Run all checks: `pnpm quality:check`

## 🐳 Docker

### Local Development Stack

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Reset data
docker-compose down -v
```

### Production Images

```bash
# Build all images
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# Push to registry
docker-compose push
```

## 🔄 CI/CD

### Continuous Integration (`.github/workflows/ci.yml`)

Runs on every push/PR:
1. **Lint & Typecheck** - ESLint, TypeScript, Prettier
2. **Unit Tests** - Vitest (JS/TS), pytest (Python)
3. **Build** - All packages and web app
4. **Security Scan** - Gitleaks, npm audit, pip-audit
5. **E2E Tests** - Playwright against built web app
6. **Quality Gate** - All checks must pass

### Continuous Deployment (`.github/workflows/cd.yml`)

- **Main branch** → Staging deployment
- **Version tags (v*)** → Production deployment + GitHub Release + Docker images

## 🧪 Testing

```bash
# All tests
pnpm test

# Unit tests only
pnpm test:unit

# E2E tests
pnpm test:e2e

# With coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## 📚 Documentation

- [Architecture Decision Records](docs/adr/)
- [API Documentation](https://api.belentani.dev/docs)
- [Component Storybook](https://ui.belentani.dev)
- [WebGL Engine Guide](https://hypergl.belentani.dev)
- [MCP Protocol](https://mcp.belentani.dev)

## 🛡 Security

- **Secrets**: Never commit `.env`, use GitHub Secrets / 1Password
- **Scanning**: Gitleaks runs on every commit/CI
- **Dependencies**: Automated audit via npm audit / pip-audit
- **Headers**: Security headers enforced via middleware / nginx

Report vulnerabilities to: security@belentani.dev

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Make changes with tests
4. Run quality checks: `pnpm quality:check`
5. Commit with conventional commits: `feat(scope): description`
6. Push and open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

Copyright (c) 2024-present Pedro Marcos Santos Belentani (BELENTANI)

## 🔗 Links

- **Website**: https://belentani.dev
- **Forge**: https://forge.belentani.dev
- **GitHub**: https://github.com/belentani
- **Twitter**: https://twitter.com/belentani
- **LinkedIn**: https://linkedin.com/in/pedro-belentani

---

Built with ❤️ by [BELENTANI](https://belentani.dev) — AI Systems Engineer, Trust & Safety Specialist, Creative Technologist

## 🌌 Módulo Integrado BELENTANI MAX+ (Tutor IA, Voz Humana y Terminal Win)
- **Tutor IA Adaptativo**: Asistencia pedagógica y técnica integrada.
- **Voz Humana de Artista**: Síntesis de voz con perfil Belentani (andrógino sutil, close-mic, -14 LUFS).
- **Terminal Windows 11 Simulada**: Interfaz de comandos interactiva integrada.
