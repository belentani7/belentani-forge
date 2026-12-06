---
name: disk-deduplication
description: >-
  Use when organizing user-owned local files, detecting exact duplicates, or preparing backups; never infer equality from filenames.
---

# Safe Disk Deduplication

1. Inventory scoped directories with file size, relative path, modified time and file type; skip junctions/symlinks by default. Keep application data and system directories untouched.
2. Group only by equal byte size, then stream SHA-256 for candidate groups. Never load huge files entirely into memory. Handle unreadable and changing files as unknown.
3. Recheck size and timestamp after hashing. Group identical hashes and select a keeper by user policy, provenance, metadata and path stability.
4. Produce a dry-run manifest with keeper, proposed removal, hash, byte size and reclaimable total. Do not count hardlinks as independent physical savings.
5. Verify the backup destination contains the keeper, preferably by matching checksums. Request confirmation when required. Use reversible quarantine/trash; never erase unique originals.
6. Record every actual move or deletion and validate remaining paths.

Protect Takeout JSON sidecars, album metadata, audio stems, source art, archives, project files and recovery evidence. Similar images or alternate mixes are not exact duplicates.
