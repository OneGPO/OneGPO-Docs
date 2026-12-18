# Settings

> Seven navigation groups and the most used options

**In the app**: Settings →`general`

## Navigation groups

- Account: general (appearance / visual theme), user profile, my memory, sandbox keys.
- Workspace: workspace info, members, chat history, data sync (administrator), long-term memory.
- Models and runtime: models (viewable by every member, editable by administrators), Ollama.
- Data and retrieval: vector store, parser engine, storage, web search.
- Agents and extensions: sandbox, skills, master agent permissions, MCP services, database connections, default configuration.
- Publishing integrations: IM, web embed, API, browser extension.
- System: system settings, platform overview, platform defaults, runtime queues, platform API keys, audit log, version info (system administrators only).

## Common configuration

- General: interface language, light/dark mode, font size and visual theme (brand blue / Lenovo red / indigo / graphite); the visual theme is independent of light/dark.
- Models: every member can browse the list; administrators add, edit, delete and set defaults, while built-in models stay system-administrator only. Deleting a model first lists the knowledge bases, agents and long-term memories that still reference it.
- Sandbox (administrators): pick the backend (Docker / E2B / Cube / Windows local) and configure networking. “Running instances” shows which sandboxes this configuration currently occupies and which sessions and agents are affected. “Disable sandbox execution” cuts off skill script execution for every agent in this workspace at once.
- Sandbox keys (every member): the Account group holds personal environment variables used when skill scripts run.
- Skills (administrators): install from ClawHub, SkillHub, git or zip. A skill only runs after it is installed into the sandbox an agent uses.
- MCP services (administrators): SSE, HTTP Streamable and Stdio transports with testing, enable/disable, auth, custom request headers and retry settings; a new service can be created by pasting a JSON / code snippet. Editing a built-in MCP service applies to every workspace.
- Database connections (administrators): PostgreSQL, MySQL, SQL Server, Oracle, Apache Doris and SQLite, read-only by default; write-enabled connections need administrator confirmation. You can browse tables and columns.
- Default configuration (administrators): pre-selected sandbox, skills, MCP and web search for new agents and chats, restorable to factory defaults.

## Administrator only

- Data sync (administrators): export and import a configuration bundle with accounts, members, knowledge bases, agents, model keys, MCP credentials, database connections, tags and skill env vars.
- Master agent permissions: which sub-agents, external agents, MCP tools and write operations a master agent may delegate.
- Platform defaults (system admin): publish sandboxes, skills, MCP services, search providers and agents as defaults for new workspaces, with re-apply and revoke.
- External agents (administrators): register a runtime, then switch an agent to the External agent run mode.
- System settings (system administrators): precedence is “value saved on this page (overridden badge) › environment variable › built-in default”; bulk apply and per-item “Reset” are available, after which the environment variable rules again.
- Platform API keys carry capability scopes and per-knowledge-base limits for control-plane automation.
- Platform announcement (system admin): edit from the sidebar announcement board; once published every workspace sees it.

## Visibility

- The navigation is filtered by role; opening a section you cannot access shows a permission notice.
- The system group (including version info) is visible only to platform system administrators — ordinary workspace owners do not see it.

---

## Detailed steps: add a working model

1. Settings → Models → Add model.
2. Pick the model type (chat / embedding / rerank / multimodal / ASR) and provider, fill in base URL, API key and model name.
3. Save and click Test to confirm connectivity; embedding models also need the vector dimension and truncation limit.
4. Deleting a model first lists the knowledge bases / agents / long-term memories that still reference it — confirm before deleting.

## Detailed steps: configure sandboxes and skills

1. Settings → Sandbox picks the backend (Docker / E2B / Cube / local Windows) and network policy.
2. Running instances shows which sandboxes this configuration currently occupies and which sessions and agents are affected; deleting a configuration warns about affected agents.
3. To temporarily stop every agent in this workspace from running skill scripts, turn on Disable sandbox execution (skills stay readable; already running remote sandboxes are not destroyed automatically).
4. Skills installs skills from ClawHub / SkillHub / git / zip; a skill still has to be available in the sandbox an agent uses.
5. Personal environment variables live under Sandbox keys (Account group).

## Detailed steps: connect an MCP service

1. Settings → MCP services → New, pick the transport: SSE / HTTP Streamable / Stdio.
2. Fill in the URL or start command and environment variables, configure auth, custom headers and retries as needed, save and click Test.
3. You can also paste a JSON / code configuration to import it at once (codeImport).
4. Changes to a built-in MCP service apply to every workspace; as long as the built-in source (`builtin_mcp.yaml`) is unchanged the change survives a restart.

## Detailed steps: add a database connection

1. Settings → Database connections → New, pick the dialect: PostgreSQL / MySQL / SQL Server / Oracle / Apache Doris / SQLite.
2. Fill in the connection details and test; read-only by default, and writable connections must be explicitly marked "write/delete" (administrator confirmation).
3. The table browser lets you pick a table and inspect columns, types and nullability when writing prompts or configuring agent tools.

## System settings (system administrators)

- Precedence: **value saved on this page (overridden badge) > environment variable > built-in default**.
- Bulk apply and per-item Reset are available; resetting hands the item back to the environment variable.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
