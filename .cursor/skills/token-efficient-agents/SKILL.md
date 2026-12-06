---
name: token-efficient-agents
description: >-
  Use for long-running repository work, constrained context, parallel agent workflows and large inventories.
---

# Token-Efficient Agent Execution

- Start from the requested deliverable. Read a compact index, then open only files necessary for the current change.
- Prefer structured manifests, grep/search, line ranges and targeted diffs over repeated full-file dumps. Do not reread unchanged content without reason.
- Record a compact checkpoint: target, decisions, changed files, commands/results, next step and unresolved blockers.
- Delegate independent tasks only when actual subagent capability exists; define disjoint write scopes and merge explicitly.
- Cache stable facts in project-local documentation without storing credentials or unnecessary personal data.
- Prefer one successful repair cycle over recurring inventories. Stop loops that repeat the same failure without new evidence.
- Keep responses concise but preserve meaningful evidence. Never sacrifice correctness, security or testing to save tokens.

Resume from the last verified checkpoint instead of starting from zero.
