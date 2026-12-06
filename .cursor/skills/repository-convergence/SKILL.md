---
name: repository-convergence
description: >-
  Use when recovering, consolidating, deduplicating, or standardizing existing Git repositories without destroying user work.
---

# Repository Convergence

1. Discover Git roots without recursing through node_modules, .git objects, build caches, virtual environments or mounted backups. Distinguish bare repositories and worktrees.
2. Record repository path, remote URL, current branch, dirty status, tracked files, framework and entrypoint. Redact credentials embedded in remotes.
3. Group by normalized remote and compare commit IDs, tracked tree IDs and content hashes. Matching names do not prove duplication.
4. Choose canonical working trees using tracked history, completeness, successful build, and the intended public URL. Preserve divergent branches, untracked source and local commits.
5. Create a reversible backup or patch before moving files. Preserve licenses, author attribution, binary assets, git history and case-sensitive imports.
6. Merge unique work selectively; never use destructive reset or clean as a shortcut. Rename with git mv and update imports, routes, references and deployment configuration.
7. Restore the smallest necessary runnable structure; remove generated artifacts from tracking only after verifying they are reproducible.
8. Validate each canonical repo and emit a machine-readable manifest of source, destination, status and unresolved conflicts.

## Verification
Every moved project retains its source, Git history and necessary assets. No duplicate is removed without content proof, a preserved canonical copy, and required user approval.
