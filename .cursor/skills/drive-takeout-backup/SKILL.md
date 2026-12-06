---
name: drive-takeout-backup
description: >-
  Use when organizing authorized Google Drive or Takeout exports, preserving data provenance and performing verified backups.
---

# Drive / Takeout Backup

1. Identify source account, export date, archive parts and destination ownership/permissions. Keep backup private by default.
2. Inventory archives and files with paths, sizes and checksums where available. Validate archive integrity without extracting untrusted paths outside a designated directory.
3. Preserve original Takeout archives, JSON sidecars, timestamps, album mappings and export manifests. Treat missing parts as incomplete.
4. Upload via the authorized connector or sync client. Use bounded chunks or batches, preserving directory mappings; do not assume Windows has enough free storage.
5. Verify destination file count, sizes and available hashes; record failures and resume without creating needless duplicate copies.
6. Do not remove source files until a recoverable verified copy exists and any required deletion confirmation is obtained.
7. Report actual observed facts; distinguish security observations from unsupported attribution.

Never share backup files publicly, transfer credentials, or equate matching filenames with identical content.
