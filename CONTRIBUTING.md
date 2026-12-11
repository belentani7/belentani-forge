# Contributing to BELENTANI FORGE

Thank you for your interest in contributing! This document outlines the process and standards for contributing to the Belentani Forge monorepo.

## 🎯 Ways to Contribute

- **Bug Reports**: Found an issue? Open a bug report with reproduction steps.
- **Feature Requests**: Have an idea? Open a feature request with use cases.
- **Code Contributions**: Fix bugs, add features, improve documentation.
- **Design**: UI/UX improvements, accessibility audits, design tokens.
- **Testing**: Add test coverage, improve test infrastructure.
- **Documentation**: Fix typos, add examples, improve guides.

## 🚀 Getting Started

### Prerequisites

- Node.js >= 22.0.0
- pnpm >= 9.0.0
- Python >= 3.12
- Git

### Setup

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/belentani-forge.git
cd belentani-forge

# Install dependencies
pnpm install

# Setup git hooks
pnpm prepare

# Create a branch
git checkout -b feat/your-feature-name
```

## 📋 Development Workflow

### 1. Make Changes

- Follow the existing code style
- Write tests for new functionality
- Update documentation as needed
- Keep commits atomic and focused

### 2. Run Quality Checks

```bash
# Run all quality checks (required before PR)
pnpm quality:check

# Or run individually
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

### 3. Commit Conventions

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding missing tests
- `chore`: Maintenance, dependencies, build config
- `ci`: CI/CD changes
- `security`: Security fixes

**Scopes:** `web`, `hypergl`, `backend`, `ui`, `mcp-client`, `root`, `docs`, `ci`, `deps`

**Examples:**
```
feat(web): add dark mode toggle to header
fix(hypergl): resolve memory leak in particle system
docs(backend): update API documentation for auth endpoints
refactor(ui): extract button variant logic to hooks
test(backend): add integration tests for user registration
```

### 4. Pull Request Process

1. Push your branch: `git push origin feat/your-feature-name`
2. Open a PR against `main`
3. Fill out the PR template
4. Ensure all CI checks pass
5. Request review from maintainers
6. Address feedback
7. Merge after approval

## 🏗 Project Structure

```
belentani-forge/
├── apps/
│   └── web/                 # Next.js application
├── packages/
│   ├── hypergl/             # WebGL engine
│   ├── backend/             # FastAPI backend
│   ├── ui/                  # React components
│   └── mcp-client/          # MCP client
├── .github/workflows/       # CI/CD
├── docker-compose.yml       # Local dev stack
└── README.md
```

## ✅ Code Standards

### TypeScript / JavaScript

- **Strict Mode**: Always enabled
- **ESLint**: Flat config, extends recommended + React + Next.js
- **Prettier**: 100 char, 2 spaces, single quotes, trailing commas
- **Types**: Explicit return types for public APIs, no `any` without justification
- **Imports**: Organized by eslint-plugin-import

### Python

- **Ruff**: Line length 100, strict rules
- **Pyright**: Strict mode, full type checking
- **Black-compatible**: Ruff format
- **Docstrings**: Google style for public APIs

### React Components

- **Functional components** with hooks
- **Radix UI** primitives for accessibility
- **Tailwind CSS** for styling
- **Class Variance Authority** for variants
- **Storybook** stories for UI components

### Git

- **Branch naming**: `feat/`, `fix/`, `docs/`, `refactor/`, `chore/`
- **Commit messages**: Conventional Commits
- **PR size**: Small, focused changes preferred
- **Rebase**: Keep history clean, rebase onto main

## 🧪 Testing

### Requirements

- **Unit tests** for all new logic
- **Integration tests** for API endpoints
- **E2E tests** for critical user flows
- **Coverage**: Aim for >80% on new code

### Running Tests

```bash
# All tests
pnpm test

# Specific package
pnpm test --filter=@belentani/web
pnpm test --filter=@belentani/backend

# With coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## 📝 Documentation

- Update README.md for user-facing changes
- Update API docs for backend changes
- Add Storybook stories for new UI components
- Update CHANGELOG.md (automated via Changesets)

## 🔒 Security

- **Never commit secrets** - use `.env.local` (gitignored)
- **Run Gitleaks** before committing: `gitleaks detect --config=.gitleaks.toml`
- **Report vulnerabilities** privately to security@belentani.dev
- **Dependencies**: Keep updated, run `pnpm audit` regularly

## 🏷 Release Process

We use [Changesets](https://github.com/changesets/changesets) for versioning:

```bash
# Create a changeset
pnpm changeset

# Version bump (maintainers only)
pnpm version

# Publish (maintainers only)
pnpm release
```

## 📞 Getting Help

- **Discord**: [Belentani Community](https://discord.gg/belentani)
- **GitHub Discussions**: For questions and ideas
- **Issues**: For bugs and feature requests
- **Email**: dev@belentani.dev

## 🙏 Recognition

Contributors are recognized in:
- GitHub Contributors graph
- Release notes
- Annual contributor highlights

---

**Thank you for contributing to BELENTANI FORGE!** 🚀