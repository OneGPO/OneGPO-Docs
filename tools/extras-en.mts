/**
 * English extras for the online manual: home page copy, per-module "Detailed steps / Demo" sections,
 * and the demo video catalogue. Keep in sync with tools/extras.mts when either side changes.
 */

export const HOME_INTRO_EN = `
# OneGPO User Manual (online)

> A feature-by-feature manual: every module starts with the same bullet points as the in-app
> help centre, then adds detailed step-by-step instructions and recorded demos — handy for
> onboarding, internal training and handovers.

## Two ways to read this

- **In-app help**: sign in and click "User guide" at the bottom of the left navigation. Search by keyword and jump straight to the matching page.
- **Online manual (this site)**: more detail, with screenshots and demo videos, in module order.

## Common endpoints

| System | URL (local docker-compose deployment; use your own \`.env\` elsewhere) |
| --- | --- |
| OneGPO web console (frontend) | http://localhost:32001 |
| OneGPO backend API | http://localhost:28080 |
| Langfuse (observability) | http://localhost:3000 |
| DataHub (metadata catalogue, optional database-library source) | http://localhost:9002 |
| Neo4j Browser / Qdrant console | http://localhost:7474 / http://localhost:6333/dashboard |

## Suggested reading order

1. [Getting started](01-getting-started.md) — layout, account menu and switching spaces.
2. [Knowledge bases](03-knowledge-bases.md) — create, import, chunking and retrieval tests.
3. [Chat](02-chat.md) / [Agents](05-agents.md) — asking questions and calling tools.
4. [Wiki and graph](04-wiki-and-graph.md) / [Code, database and internet libraries](08-libraries.md).
5. Collaboration and governance: [Shared spaces](09-shared-spaces.md), [Space org chart](10-space-org-chart.md), [Roles and permissions](16-roles-and-permissions.md), [Control console](12-control-console.md).
6. Operations: [Settings](13-settings.md), [Integrations](14-integrations.md), [Deployments and Lite](17-deployments-and-lite.md), [Troubleshooting](18-troubleshooting.md).

## Version

- Manual version: 2026-12-18 (in sync with the OneGPO v0.8.0 in-app help centre)
- Generated from \`fe-master/src/views/help/helpContent.ts\` via \`npx tsx ../../OneGPO-Docs/tools/build-docs.mts\` (see the [maintenance guide](maintenance.md))
`

export const EXTRAS_EN: Record<string, string> = {
  'getting-started': `
## Detailed steps: first launch

1. Open the frontend URL in a browser (http://localhost:32001 for the local deployment). Accounts are provisioned by an administrator, or invited users register through \`/register\`.
2. You land on the chat page. The left navigation lists Task assignment, New chat, Knowledge bases, Agents, Shared spaces, Marketplace and Control console (filtered by role); the user guide and the account menu sit at the bottom.
3. The **space panel** at the top of the account menu switches workspaces, opens the org chart or creates a new space. A space is what owns knowledge bases and agents.
4. The button at the top of the sidebar collapses it; hover the collapsed edge and drag right to expand again.
5. Press \`Ctrl + K\` (macOS \`⌘K\`) for the command palette and jump to any page by keyword.

## Detailed steps: from zero to a working answer

| Step | Where | Action | Done when |
| --- | --- | --- | --- |
| 1 | Settings → Models | Confirm a usable chat and embedding model (administrator) | Model card reports healthy |
| 2 | Knowledge bases → New knowledge base | Pick a type and the chat / embedding models | The new base shows in the list |
| 3 | Knowledge base → Documents | Upload PDF / Word / Markdown files | Status goes Pending → Parsing → Completed |
| 4 | Knowledge base → End-to-end test | Ask a question and inspect the matched chunks and timings | Relevant chunks are returned |
| 5 | New chat | Select the knowledge base or agent and ask | The answer lists References |

> The sidebar's "OneGPO Lite desktop (offline test build)" download card only appears when a Windows package is placed under \`/downloads/\` and the app is not running in local Lite mode.
`,

  chat: `
## Detailed steps: one answer with citations

1. Click New chat in the left navigation.
2. Pick an agent on the left of the input box (or pick a knowledge base); leave it empty to use the default quick answer.
3. Type the question. To scope the turn, type \`@\` and choose a knowledge base, skill or MCP service from the list.
4. Turn on Web search when you need live information; paste or upload images when you need vision (up to 5 images, 10MB each).
5. Press Enter. While answering you see the collapsible thinking block, tool-call cards and the RAG pipeline progress.
6. Click References under the answer: the drawer separates knowledge base documents, web pages and tool results, and every entry links to the document detail view.
7. Use Request info to copy the Request ID / message ID / session ID when reporting an issue.

## Detailed steps: ask while you browse (chat dock)

1. After starting a conversation, click into a knowledge base, settings or any other page; the chat docks into a right-hand pane and keeps streaming.
2. Drag the divider on the left edge of the dock to resize it (about 20%–60%); the width is remembered.
3. "Expand" on the dock header returns to the full-page chat; "Close" really unmounts the session (in-flight answers stop).
4. After a refresh the last docked session is restored; an empty new-chat draft is not.
5. While docked, dropping files onto the window still uploads them as chat attachments.

## Tips

- \`Enter\` sends, \`Shift + Enter\` inserts a new line.
- Sessions can be pinned, renamed inline, cleared or batch deleted; a question outline jumps around long conversations.
- Conversations export to Markdown; the list filters by source (Web / API / Task / Routine / IM / Embed).
- With Long-term memory on, the assistant remembers preferences and facts; automatically extracted entries wait for your confirmation and live in Settings → My memory.
`,

  knowledge: `
## Demo: create a knowledge base and upload documents

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb0.mp4"></video>

<p align="center"><em>Demo 1 — create a knowledge base: type, chat and embedding models, parsing and chunking</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb1.mp4"></video>

<p align="center"><em>Demo 2 — upload documents, wait for parsing and inspect the result</em></p>

## Detailed steps: create a document knowledge base

1. Open Knowledge bases from the left navigation and click New knowledge base.
2. Choose a type: documents (general retrieval), FAQ (question/answer pairs) or Wiki (auto-generated structured pages plus a graph).
3. Pick the chat and embedding models; enable rerank with a model when recall quality matters.
4. Adjust the parser engine and chunking parameters if needed (defaults: 512 characters, 80 overlap).
5. Save, open the knowledge base, switch to Documents and drag files in or click to upload. The upload dialog can override parsing, chunking, multimodal (VLM / ASR) and graph extraction for that batch.
6. Watch the status move from Pending → Parsing → Completed. On failure use Reparse from the document row actions.
7. Run End-to-end test with a real question to confirm the right chunks come back.

## Detailed steps: tune chunking

1. Knowledge base → Settings → Chunking.
2. Keep \`auto\` when unsure; use \`heading\` for Markdown and \`heuristic\` for PDFs; enable parent/child chunking for documents longer than ten pages.
3. Use Chunk debug to preview the split on sample text (nothing is written and no model is called).
4. Saving does **not** reindex: select the documents and use batch Reparse so the new parameters apply.

## Detailed steps: share a knowledge base

1. Knowledge base → Share tab → share into a shared space, choosing read-only or writable.
2. Requirements: the base belongs to your workspace and you are an administrator or editor of the target shared space.
3. Alternatively publish to the marketplace; other workspaces request a subscription and an owner of the publisher workspace approves it.

## Detailed steps: maintain an FAQ knowledge base

- The FAQ view supports adding and editing questions with several answers, filtering, exporting, tag grouping and importing result tracking.
- Batch tagging never creates new tags and never overwrites tags added by hand.
`,

  'wiki-graph': `
## Detailed steps: enable and generate the wiki

1. Knowledge base → Settings → Indexing strategy, tick Enable wiki and pick the generation model, then save.
2. Reparse or re-upload documents and wait for indexing; wiki pages are generated along the way.
3. Open the Wiki view: page tree on the left, body on the right, editable in place.
4. Generation instructions customise the output; the version history shows diffs and supports rollback.

## Detailed steps: cross-library alignment graph

1. Open Knowledge base → Global graph.
2. Click "Cross-library align" in the legend area to jump to the alignment panel below the graph.
3. Click "Scan global graph entities" to get the pending candidates: each row shows source entity → target entity, library area, confidence percentage and the reason.
4. Select the pairs to keep (select all is available) and click "Save selected". Solid lines are saved alignments, dashed lines are candidates; saving never touches wiki page bodies.
5. Clicking an entity node in the alignment graph shows that entity page below, where you can edit the title and body and save.
6. "Rescan global graph" rebuilds the candidates; "Clear saved alignments" removes every alignment in the knowledge base (wiki bodies untouched). Read-only members can only look.

## Detailed steps: write an executable SOP

1. Choose the SOP page type when creating a wiki page, or click "Convert to SOP" on an existing page.
2. The frontmatter must contain a top-level \`sop:\` block; once saved the SOP shows up under Knowledge base settings → Basic info → SOP automation where it can be toggled.
3. Click "Load example" in the SOP panel if you want a working demo SOP (trigger words plus actions) to start from.
4. Actions can call an MCP tool or a skill sandbox command: \`execution=model\` lets the agent call it, \`execution=server\` runs it on the server and injects the result.
5. While an action is incomplete (empty MCP service_id / tool_name, or skill_name / command) the page is saved as a draft and never runs.
6. Triggers: keywords, regular expressions or an explicit \`@sop:<id-or-slug>\`; free-form body text never triggers.
`,

  agent: `
## Demo: create and configure an agent

<video controls preload="metadata" playsinline width="100%" src="../media/agent/01-create-agent.mp4"></video>

<p align="center"><em>Demo — create an agent: name, model, system prompt, knowledge scope and tools</em></p>

## Detailed steps: create your first agent

1. Open Agents in the left navigation and click New agent; fill in name, description and avatar.
2. A type preset (general Q&amp;A, data analysis, database analyst, …) pre-fills the prompt and tools.
3. Pick the model and write the system prompt (role, style, output format). The prompt supports online editing and history.
4. Bind a knowledge scope: all / selected / none, and tune TopK and the similarity threshold when needed.
5. Attach tools: built-in tools, MCP services, skills (install the skill into the sandbox first), web search and database connections.
6. When the agent should run code or scripts, pick a sandbox backend (Docker / E2B / Cube / local Windows restricted token) and set network policy and environment variables.
7. Save, then select the agent in a chat and ask a question to confirm tool calls and citations work.

## Detailed steps: share an agent

1. Agent detail → Share to space (read-only); members of the target space then see it under Shared with me.
2. Or publish to the marketplace; the subscribing workspace owner approves it.
3. To own a shared agent: click Request copy — only the configuration is copied, the knowledge base becomes shared-editable, and MCP / skills / database connections must be configured again.
4. A shared agent can be disabled; that only hides it from your own lists and never affects other members.

## Run modes

| Run mode | Best for | Characteristics |
| --- | --- | --- |
| Quick answer | Knowledge base Q&amp;A, FAQ | Single-turn RAG, fast and cheap |
| Agent (reasoning) | Multi-step reasoning, tools, scripts | ReAct loop that shows plans and sub-agent trajectories |
| External agent | You already run an agent service | Requests are forwarded to a registered external agent (OpenAI-compatible or custom HTTP) |
`,

  tasks: `
## Detailed steps: generate a morning report every day at 9 a.m.

1. Open Task assignment in the left navigation and click New assignment.
2. Give it a title and write the prompt template (supports \`{{variable}}\` placeholders).
3. Pick the target agent and the session mode (reuse context / fresh session each time).
4. Add a trigger: type schedule, cron \`0 0 9 * * *\`, timezone Asia/Shanghai (six fields: second minute hour day month week).
5. Choose the concurrency policy "skip while the previous run is active" to avoid duplicates.
6. Fill in the budgets (max_runs_per_day / max_tokens_per_day) if needed; 0 means unlimited and budgets only gate scheduled runs.
7. Save and click Run now once to verify. Every run produces a normal conversation you can revisit, including tool calls and results.

## Detailed steps: trigger with a webhook

1. Choose the webhook or api trigger type; saving returns a secret_token.
2. Call it:

\`\`\`bash
curl -X POST "http://localhost:28080/api/v1/routine-hooks/<secret_token>" \\
  -H "Content-Type: application/json" \\
  -d '{"variables":{"date":"2026-12-18"}}'
\`\`\`

3. The \`variables\` object replaces the \`{{variable}}\` placeholders in the prompt template.
4. Disabled triggers and non-active assignments are rejected; webhook triggers count as manual runs and bypass concurrency coalescing and daily budgets.

## Detailed steps: read the execution history

1. Task assignment → Execution history tab (owner only), or open \`/platform/tasks?tab=history\` directly.
2. Filter by keyword, initiator, agent, status and time range; click a row to open that session and review the run.
3. Failed runs show the failure reason; fix the configuration (model, MCP, sandbox, …) and run again.
`,

  'external-agents': `
## Detailed steps: connect an external agent

1. Settings → External agents (workspace administrator and above) opens the registration panel.
2. Pick an adapter:
   - \`openai\`: OpenAI-compatible \`/chat/completions\`, base_url up to \`/v1\`;
   - \`http\`: custom JSON endpoint, use the full POST URL.
3. Fill in the model, system prompt (leave empty when the external service manages its own prompt) and credentials (Bearer / API key; secrets are encrypted at rest).
4. Set the timeout and whether responses stream, save, then click Test to confirm connectivity.
5. In the agent editor switch Run mode to External agent, pick the registration and the session mode (persistent reuses context, per_run starts fresh).
6. Internal addresses (container names, LAN IPs) must be added to Settings → SSRF allowlist (or the SSRF_WHITELIST environment variable) or they are rejected.
`,

  libraries: `
## Detailed steps: connect a code repository

1. Switch the library selector inside the knowledge base to Code library and click Import repository.
2. Choose a Git repository (branch optional), a ZIP archive or a server-local path (only under \`code_index.allowed_local_roots\`), then click Start import.
3. Indexing runs incrementally in the background: pending → cloning → indexing → ready (failures show the reason).
4. Available views: overview, symbol graph, files, execution flows, documentation; symbol search shows callers / callees, imports, inheritance and source snippets, plus impact analysis.
5. Generate code wiki publishes wiki pages that appear in the Wiki view and the global graph, linking to same-named database entities across libraries.

## Detailed steps: connect a database

1. Register an SQL connector (or a metadata catalogue such as DataHub) under Settings → MCP services and make sure the test passes.
2. Switch the library selector to Database and click Connect database: choose the MCP service and the target database, optionally set schemas, table limit, include views / columns, then click Start connection.
3. Once indexed you get: overview (schema distribution, most connected tables), tables and fields, relation graph and data source index.
4. Generate database wiki turns table structures into wiki pages that join cross-library links and retrieval.
5. Common errors: the service is not an SQL connector / metadata catalogue, wrong platform name, DataHub GMS unreachable, indexing stuck in indexing.

## Internet library

- Holds external web pages and online search results, clustered by page type and visually distinct from the other libraries.
- All four libraries share the same Global graph, distinguished by node ring styles, and same-named entities are linked across libraries.
`,

  organization: `
## Detailed steps: create a shared space and invite members

1. Left navigation → Shared spaces → New: enter a name and description; the creator becomes an administrator automatically.
2. In the space settings generate or refresh an invite code and set its expiry, then share the code with members.
3. Members join with the invite code (read-only by default) or submit a request that an administrator approves with a role.
4. Administrators adjust roles and remove members; members can leave; only the creator can delete the space.
5. The member limit defaults to 200; 0 means unlimited.

## Detailed steps: share a knowledge base or agent into a shared space

1. Knowledge base or agent detail → Share → pick the target shared space and the permission.
2. Sharing a knowledge base requires both: the resource belongs to your workspace, and you are an administrator or editor of the target shared space.
3. Agents are read-only when shared; one resource can be shared into several spaces with independent permissions.
4. The initiator can change or cancel their own shares; a target-space administrator can cancel any share into that space.
`,

  'space-org': `
## Detailed steps: browse the org chart

1. Account menu → "Org chart" at the bottom of the space switcher (open to every signed-in member).
2. The page has four areas: departments (a collapsible tree), project spaces (flat cards), personal spaces (collapsed by default) and standard spaces.
3. Click a department node or a space card to list its real employees, digital employees (agents) and statistics in the right-hand panel.
4. "Enter this space" switches to it; if you are not a member you get a notice.
5. The department tree offers expand all / collapse all, single nodes expand their children, and Refresh reloads the whole tree.

## Detailed steps: change the org relation

1. Select a space you own (or a space you administer as a cross-space superuser); the right panel shows "Org relation settings".
2. Change the parent department (department spaces may choose "None (root department)") and the manager.
3. Saving updates the tree immediately; everyone else stays read-only.

## Detailed steps: create a new space of a given type

1. Account menu → "Create new space" at the bottom of the space panel.
2. Pick a space type:
   - **Standard space**: clones agents, knowledge bases and configuration from your personal space as a template;
   - **Department space**: can be attached to a parent department, building a multi-level hierarchy;
   - **Project space**: a project collaboration space run by a project manager.
3. The space switcher shows a type icon and label for every space (standard / department / project / personal).
`,

  market: `
## Detailed steps: publish and subscribe

1. Publishing: workspace administrators and above open Marketplace → Publish, fill in title, summary and tags and pick the knowledge bases / agents / MCP services / skills to publish.
2. Browsing: any signed-in user searches, filters by type, views details and likes; only approved subscribers can rate (1–5 stars).
3. Subscribing: administrators and above submit a request; the owner of the publisher workspace approves it, and can revoke it later.
4. After approval: knowledge bases are read live, agents read-only, MCP services are copied without credentials, skills are registered but still need installing into a sandbox.
5. Subscription requests also show up in the control console approval inbox.
`,

  control: `
## Detailed steps: review operations and items needing attention

1. Left navigation → Control console (owners only) → Dashboard.
2. Top stat cards: active agents, today's tasks, pending approvals and "Needs attention"; the latter opens a dedicated page for overdue and high-risk items.
3. Trend charts switch by time range (today / last 7 days and more); Resource inventory counts knowledge bases, documents, members, agents, MCP services and skills in one click.
4. Auto refresh can be turned on or off (remembered); "Check now" runs the health monitor and the last check time shows in the header.
5. The Tasks entry merged into Task assignment: \`/platform/control/tasks\` redirects to Task assignment → execution history.
6. Chat history is a read-only view of every conversation in the workspace; Activity records changes across knowledge bases, documents, data sources, members and agent runs.
`,

  settings: `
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
4. Changes to a built-in MCP service apply to every workspace; as long as the built-in source (\`builtin_mcp.yaml\`) is unchanged the change survives a restart.

## Detailed steps: add a database connection

1. Settings → Database connections → New, pick the dialect: PostgreSQL / MySQL / SQL Server / Oracle / Apache Doris / SQLite.
2. Fill in the connection details and test; read-only by default, and writable connections must be explicitly marked "write/delete" (administrator confirmation).
3. The table browser lets you pick a table and inspect columns, types and nullability when writing prompts or configuring agent tools.

## System settings (system administrators)

- Precedence: **value saved on this page (overridden badge) > environment variable > built-in default**.
- Bulk apply and per-item Reset are available; resetting hands the item back to the environment variable.
`,

  integrations: `
## Demo: call a custom agent through the API

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc.mp4"></video>

<p align="center"><em>Demo 1 — create an API key and call the agent endpoint</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc1.mp4"></video>

<p align="center"><em>Demo 2 — multi-turn conversation and session IDs</em></p>

## Detailed steps: call the API

1. Settings → Publishing integrations → API shows the backend base URL, the API key list and a request console.
2. Click Create API key: name it, pick the access mode and the knowledge scope, then copy the key (it is shown only once).
3. Call the chat endpoint (streaming in this example):

\`\`\`bash
curl --location "http://localhost:28080/api/v1/agent-chat/<session_id>" \\
  --header "X-API-Key: sk-xxxxx" \\
  --header "Content-Type: application/json" \\
  --data '{
    "query": "What does this knowledge base cover?",
    "agent_id": "<agent-id>",
    "channel": "api"
  }'
\`\`\`

4. Identity modes: tenant (the key's workspace), direct_header (pass the header through) or signed_token; switch them in the API section.
5. Installation instructions and commands for the browser extension, the CLI and the ClawHub skill live in the same section.

## Demo: web embed (chatbot)

<video controls preload="metadata" playsinline width="100%" src="../media/chatbot/agent-use-onegpo.mp4"></video>

<p align="center"><em>Demo — embed the chat widget in a third-party page and ask a question</em></p>

1. Publishing integrations → Web embed generates the \`weknora-widget.js\` snippet with domain allowlist, rate limits and secure-mode token exchange.
2. Paste the snippet into the target site to get a floating button; the standalone \`embed.html\` page hosts the full chat experience.

## Demo: use it inside WeCom (IM)

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat0.mp4"></video>

<p align="center"><em>Demo 1 — mention the bot in a group chat</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat1.mp4"></video>

<p align="center"><em>Demo 2 — quote a message and continue in a thread</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat2.mp4"></video>

<p align="center"><em>Demo 3 — questions over long documents and images</em></p>

1. Publishing integrations → IM, pick the channel (WeCom, Feishu, Lark, QQBot, Slack, Telegram, DingTalk, Mattermost, WeChat, CloudHub, … depending on the channels enabled).
2. Fill in the callback URL and credentials and save; IM sessions appear as their own source in the conversation list and can be filtered.
`,

  models: `
## Detailed steps: configure chat and embedding models

1. Settings → Models → Add model.
2. Model types: KnowledgeQA (chat), Embedding, Rerank, VLLM / multimodal (vision) and ASR (speech to text).
3. Providers include OpenAI, Azure OpenAI, Anthropic, DeepSeek, Qwen, Zhipu, Hunyuan, Doubao, Gemini, MiniMax, NVIDIA, Novita, SiliconFlow, OpenRouter, Requesty, LiteLLM, Ollama and more.
4. Fill in base URL, API key and model name; embedding models also need the vector dimension and truncation limit.
5. Save and Test; use the model debugger to compare prompts and parameters.
6. Built-in models are declared in YAML; saving one in the UI makes it runtime-managed, and built-in credentials stay visible only to system administrators.

## Web search

- Supports DuckDuckGo, Bing, Google, Tavily, Baidu, Ollama, SearXNG, Keenable, Zhipu, Exa, Metaso and more.
- An agent without its own provider falls back to the workspace default provider.
`,

  permissions: `
## Permission matrix (common actions)

| Action | Owner | Admin | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Chat and retrieval | ✅ | ✅ | ✅ | ✅ |
| Create / edit knowledge bases and agents, upload documents | ✅ | ✅ | ✅ | ❌ |
| Share a knowledge base into a shared space | ✅ | ✅ | ❌ | ❌ |
| Task assignment (except execution history) | ✅ | ✅ | ❌ | ❌ |
| Task assignment → Execution history | ✅ | ❌ | ❌ | ❌ |
| Models (view / edit) | ✅ view + edit | ✅ view + edit | 👁 view | 👁 view |
| Sandbox, skills, MCP services, database connections | ✅ | ✅ | ❌ | ❌ |
| Sandbox keys (personal environment variables) | ✅ | ✅ | ✅ | ✅ |
| Data sync (export / import a configuration bundle) | ✅ | ✅ | ❌ | ❌ |
| Control console, subscription approvals | ✅ | ❌ | ❌ | ❌ |
| Space org chart (view / edit org relations) | ✅ / own spaces only | 👁 / own spaces only | 👁 / — | 👁 / — |
| System settings, version info (platform system administrator) | — | — | — | — |

> The table is a rule of thumb; the backend is always the final authority. Platform system administrators can work across workspaces.
`,

  editions: `
## Detailed steps: download the Lite desktop build in the browser

1. Drop \`OneGPO-windows-amd64.zip\` into the deployed \`/downloads/\` directory (inside the container: \`/usr/share/nginx/html/downloads/\`).
2. Refresh the page: the "OneGPO Lite desktop (offline test build)" card appears under the announcement in the sidebar — click Download archive.
3. Unzip and run on Windows 10/11 x64: local SQLite plus a vector engine with bundled model configuration, so it works offline without a server.
4. The card is hidden while running in local Lite mode.

## Detailed steps: investigate runtime problems

1. Settings → Runtime queues shows per-stage worker pools, concurrency governance and failed tasks, and lets you retry.
2. Langfuse (http://localhost:3000 by default) traces agent runs, token usage and pipelines with traceparent propagation.
3. Settings → Version info shows the release, components and runtime environment, and checks for updates.
`,

  faq: `
## Troubleshooting cheat sheet

| Symptom | Check first |
| --- | --- |
| A document stays in parsing | Parser engine configuration, docreader logs; cancel and reparse if needed |
| Nothing is retrieved | Index strategy, embedding model, TopK / threshold; use the end-to-end test to inspect chunks |
| Chunking changes have no effect | Strategies do not reindex automatically — batch reparse or re-upload |
| The Wiki view is missing | Enable wiki in the indexing strategy and reparse |
| Cross-library alignment finds no candidates | The global graph needs entities, and different libraries need same-named or near-named entities; read-only members cannot save |
| An entry is missing | Role limitation (tasks / external agents need admin, the console needs owner, the system group needs a system administrator) |
| Cannot find the org chart | It sits at the bottom of the space panel in the account menu, not in the settings navigation |
| An assignment does not fire | Trigger enabled, assignment active, timezone, six-field cron |
| Runs are skipped | Concurrency policy, daily run count or token budget |
| An agent is unavailable | Model readiness, rerank / MCP / sandbox dependencies |
| Sandbox tools fail | Backend enabled, skill installed into that sandbox image |
| MCP tests fail | URL / command, credentials, network reachability, timeout and retries |
| An external agent reports SSRF | Add the internal address to the SSRF allowlist and retry |
| No announcement / download card in the sidebar | Announcements need a system administrator to publish; the card needs a package under \`/downloads/\` and non-Lite mode |
`,
}

export type DemoEntryEn = {
  title: string
  summary: string
  src: string
  steps: string[]
  pageId: string
  page: string
}

const PAGE_TITLES_EN: Record<string, string> = {
  knowledge: 'Knowledge bases',
  agent: 'Agents',
  integrations: 'Integrations',
}

export const DEMO_CATALOG_EN: DemoEntryEn[] = [
  {
    title: 'Create a knowledge base (part 1): type and models',
    summary: 'Create a document knowledge base: choose the type, pick the chat and embedding models, set parsing and chunking.',
    src: '/help/knowledge-base/create-kb0.mp4',
    steps: [
      'Knowledge bases → New knowledge base',
      'Pick a type and the chat / embedding models',
      'Adjust the parser engine and chunking, then save',
    ],
    pageId: 'knowledge',
    page: PAGE_TITLES_EN.knowledge,
  },
  {
    title: 'Create a knowledge base (part 2): upload and parse',
    summary: 'Upload documents, confirm the parsing settings and wait until the status turns Completed.',
    src: '/help/knowledge-base/create-kb1.mp4',
    steps: ['Documents → upload', 'Confirm the parsing settings in the dialog', 'Wait for Pending → Parsing → Completed'],
    pageId: 'knowledge',
    page: PAGE_TITLES_EN.knowledge,
  },
  {
    title: 'Create and configure an agent',
    summary: 'Build an agent from scratch: name, model, system prompt, knowledge scope and tools.',
    src: '/help/agent/01-create-agent.mp4',
    steps: ['Agents → New agent', 'Pick the model and edit the system prompt', 'Bind knowledge and tools, save and try it'],
    pageId: 'agent',
    page: PAGE_TITLES_EN.agent,
  },
  {
    title: 'Call an agent through the API (part 1)',
    summary: 'Create an API key, call the agent endpoint and inspect the response.',
    src: '/help/api-use/agent-use-pdc.mp4',
    steps: ['Publishing integrations → API → Create API key', 'Copy the key and base URL', 'Call the agent-chat endpoint'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
  {
    title: 'Call an agent through the API (part 2)',
    summary: 'Multi-turn chat: reuse the session_id to keep context and inspect streaming events.',
    src: '/help/api-use/agent-use-pdc1.mp4',
    steps: ['Continue with the same session_id', 'Watch the SSE stream', 'Review API-source sessions in the session list'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
  {
    title: 'Web embed (chatbot)',
    summary: 'Embed an agent in a third-party page and ask questions from the floating widget.',
    src: '/help/chatbot/agent-use-onegpo.mp4',
    steps: ['Publishing integrations → Web embed', 'Generate the widget snippet and paste it into the page', 'Open the widget and ask a question'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
  {
    title: 'WeCom: mention the bot in a group chat',
    summary: 'After configuring the IM channel, mention the bot in a group chat.',
    src: '/help/IM-wechat/agent-use-wechat0.mp4',
    steps: ['Publishing integrations → IM, fill in callback and credentials', 'Mention the bot in the group', 'Inspect replies and citations'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
  {
    title: 'WeCom: quote a message and continue in a thread',
    summary: 'Quote a message to follow up and keep context inside a thread.',
    src: '/help/IM-wechat/agent-use-wechat1.mp4',
    steps: ['Quote the bot reply and ask', 'Continue inside the thread', 'Check that context is preserved'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
  {
    title: 'WeCom: questions over documents and images',
    summary: 'Send a long document or an image and watch parsing and answering.',
    src: '/help/IM-wechat/agent-use-wechat2.mp4',
    steps: ['Send a document / image in the group', 'Wait for asynchronous parsing', 'Ask a question and review citations'],
    pageId: 'integrations',
    page: PAGE_TITLES_EN.integrations,
  },
]
