# OneGPO User Manual (online)

> A feature-by-feature manual: every module starts with the same bullet points as the in-app
> help centre, then adds detailed step-by-step instructions and recorded demos — handy for
> onboarding, internal training and handovers.

## Two ways to read this

- **In-app help**: sign in and click "User guide" at the bottom of the left navigation. Search by keyword and jump straight to the matching page.
- **Online manual (this site)**: more detail, with screenshots and demo videos, in module order.

## Common endpoints

| System | URL (local docker-compose deployment; use your own `.env` elsewhere) |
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
- Generated from `fe-master/src/views/help/helpContent.ts` via `npx tsx ../../OneGPO-Docs/tools/build-docs.mts` (see the [maintenance guide](maintenance.md))

## Contents

- [Getting started](01-getting-started.md) — Layout, sidebar navigation and the first-run flow
- [Chat](02-chat.md) — Asking questions, citations, sessions, memory and tools
- [Knowledge bases](03-knowledge-bases.md) — Create, import, parse, browse wiki/graph and tune retrieval
- [Wiki and graph](04-wiki-and-graph.md) — Generated pages, graph browsing and merging duplicates
- [Agents](05-agents.md) — Create, configure, share, copy and choose a run mode
- [Task assignment](06-task-assignment.md) — Assign work to agents: run now, schedule, and review execution history
- [External agents](07-external-agents.md) — Register external agents and bind them to sessions
- [Code, database and internet libraries](08-libraries.md) — Symbol indexing, data source graphs and cross-library links
- [Shared spaces](09-shared-spaces.md) — Cross-workspace collaboration, roles and sharing rules
- [Space org chart](10-space-org-chart.md) — Department hierarchy, project, personal and standard spaces at a glance
- [Marketplace](11-marketplace.md) — Publish resources, subscribe, approve and rate
- [Control console](12-control-console.md) — Dashboard, approval inbox, tasks, chat history and activity
- [Settings](13-settings.md) — Seven navigation groups and the most used options
- [Integrations](14-integrations.md) — IM, web embed, API and browser extension
- [Models and search](15-models-and-search.md) — Model types, providers and configuration tips
- [Roles and permissions](16-roles-and-permissions.md) — The four-role matrix and typical denials
- [Deployments and observability](17-deployments-and-lite.md) — Lite versus standard and runtime monitoring
- [Troubleshooting](18-troubleshooting.md) — Parsing, retrieval, graph, permission and task issues
- [Demo videos](demo-videos.md) — All demo videos and the workflow they show
- [Maintenance guide](maintenance.md) — Regenerate the site, add images and videos
