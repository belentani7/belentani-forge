---
name: desktop-commander-mcp
description: >-
  Connect, configure, and execute local filesystem, PowerShell terminal, and process-management workflows via the Desktop Commander MCP endpoint (https://mcp.desktopcommander.app/mcp). Use whenever the user asks to run system commands, inspect local directories, manage processes, or wire Desktop Commander into an AI coding CLI/IDE.
triggers: []
category: infra
tools: ["mcp", "bash", "read", "write"]
requires: []
provides: ["desktop-commander-mcp"]
version: 1.0
---

# Desktop Commander Mcp

## CONTRACT
Operate local FS, PowerShell terminal, and processes through the Desktop Commander MCP tools. - Files: read_file, read_multiple_files, write_file, edit_block, move_file, create_directory, list_directory, get_file_info. - Search: start_search (glob|content), get_more_search_results (pagination via sessionId), stop_search, list_searches.

## TRIGGERS
- (see description)

## PROCEDURE
# Desktop Commander MCP
## CONTRACT
Operate local FS, PowerShell terminal, and processes through the Desktop Commander MCP tools.
## TOOLS
- Files: read_file, read_multiple_files, write_file, edit_block, move_file, create_directory, list_directory, get_file_info.
- Search: start_search (glob|content), get_more_search_results (pagination via sessionId), stop_search, list_searches.
- Process: start_process, read_process_output, interact_with_process, force_terminate, list_sessions, list_processes, kill_process.
- PDF: write_pdf. Usage: get_usage_stats, get_recent_tool_calls.
## PROCEDURE
1. For directory tasks, list_directory first (verify path exists & intent).
2. For search: start_search -> poll get_more_search_results with sessionId -> stop_search when done.
3. For commands: start_process; read_output with pagination; interact to send input; force_terminate to end.
4. Prefer dedicated file tools over shell cat/grep/find.
5. Long searches: use earlyTermination/timeout; always stop_search to free the session.
## RULES
- Quote paths with spaces. Windows PowerShell 5.1: no &&, use `cmd1; if ($?) { cmd2 }`.
- Do not run destructive commands (rm -rf, git reset --hard) without confirmation.
- Verify parent dir exists before writing/creating.

## REFERENCES
- (inline)

## TROUBLESHOOTING
- Follow standard debugging
