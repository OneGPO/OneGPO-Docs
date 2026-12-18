# Troubleshooting

> Parsing, retrieval, graph, permission and task issues

## Knowledge bases and retrieval

- A document stays in parsing: check the parser configuration and backend logs, then cancel and reparse.
- Nothing is retrieved: verify the index strategy and embedding model, adjust TopK and threshold, and use the end-to-end test.
- Chunking changes have no effect: the strategy does not reindex automatically.

## Wiki and graph

- The Wiki view is missing: enable Wiki in the indexing strategy first.
- The graph is empty: confirm parsing finished and extraction succeeded; the global graph caps node counts.
- A merge went wrong: merging cannot be undone, but pages can be rebuilt from a prior export.

## Accounts and permissions

- Joining reports that the space is full: ask an administrator to raise the member limit.
- An entry is invisible: usually a role limitation (tasks, routines and external agents need admin).
- Cannot find the org chart: it lives at the bottom of the space panel in the account menu, not in the settings navigation.

## Agents and tools

- An agent is unavailable: check that its model is ready and rerank, MCP and sandbox dependencies are available.
- Sandbox tools fail: confirm the backend is enabled and the skill is installed into that sandbox image.
- MCP tests fail: check the URL or command, credentials, network reachability and timeout settings.

## Task assignments and announcements

- An assignment does not fire: confirm the trigger is enabled, the assignment is active, the time zone is right and the six-field cron is valid.
- Runs are skipped: concurrency policy or the daily run and token budgets.
- The execution history tab is missing: it is owner-only; administrators only see the assignments tab.
- No announcement in the sidebar: the board only appears once a system administrator publishes one.
- An external agent reports SSRF: add the internal address to the SSRF allowlist and retry.

---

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
| No announcement / download card in the sidebar | Announcements need a system administrator to publish; the card needs a package under `/downloads/` and non-Lite mode |

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
