# Getting started

> Layout, sidebar navigation and the first-run flow

## Layout

- Left navigation: Task assignment, New chat, Knowledge bases, Agents, Shared spaces, Marketplace, Control console; the user guide and account menu sit at the bottom.
- A platform announcement sits above the session history: published by system administrators, visible to every workspace, expandable with a NEW badge until read.
- Below the announcement you find the "OneGPO Lite desktop (offline test build)" download entry: it only appears when a Windows package is placed under /downloads/ and the app is not running in local Lite mode.
- Main area: the workspace of the current module. Page headers hold the primary actions (create, upload, import, filter).
- Account menu: the space panel at the top switches workspaces, opens the org chart or creates a new space; below it come personal settings, workspace settings, members, models, skills, all settings, help and docs, GitHub, sign out.
- Session history can be filtered by source (Web / API / Task / Routine / IM / Embed) and is grouped by date.

![UI layout overview](../media/getting-started/layout-overview.svg)
<p align="center"><em>Left navigation plus the module workspace; the user guide sits at the bottom of the sidebar</em></p>

## First run in five minutes

1. Check the chat and embedding models under Settings > Models (administrator).
2. Open Knowledge bases, click New knowledge base, choose a type and pick models.
3. Upload documents and wait until the status moves from Pending to Parsing to Completed.
4. Click New chat, select an agent or knowledge base, then ask a question.
5. Open References under the answer to inspect the matched chunks, web pages or tool results.

## Global search and personalisation

- Press Cmd/Ctrl + K to open the command palette and search knowledge bases, documents, sessions and features.
- The button next to the logo collapses the sidebar; hover the collapsed edge and drag right to expand it again.
- Settings > General switches the interface language, light/dark mode and font size, and picks a visual theme (brand blue / Lenovo red / indigo / graphite).

---

## Detailed steps: first launch

1. Open the frontend URL in a browser (http://localhost:32001 for the local deployment). Accounts are provisioned by an administrator, or invited users register through `/register`.
2. You land on the chat page. The left navigation lists Task assignment, New chat, Knowledge bases, Agents, Shared spaces, Marketplace and Control console (filtered by role); the user guide and the account menu sit at the bottom.
3. The **space panel** at the top of the account menu switches workspaces, opens the org chart or creates a new space. A space is what owns knowledge bases and agents.
4. The button at the top of the sidebar collapses it; hover the collapsed edge and drag right to expand again.
5. Press `Ctrl + K` (macOS `⌘K`) for the command palette and jump to any page by keyword.

## Detailed steps: from zero to a working answer

| Step | Where | Action | Done when |
| --- | --- | --- | --- |
| 1 | Settings → Models | Confirm a usable chat and embedding model (administrator) | Model card reports healthy |
| 2 | Knowledge bases → New knowledge base | Pick a type and the chat / embedding models | The new base shows in the list |
| 3 | Knowledge base → Documents | Upload PDF / Word / Markdown files | Status goes Pending → Parsing → Completed |
| 4 | Knowledge base → End-to-end test | Ask a question and inspect the matched chunks and timings | Relevant chunks are returned |
| 5 | New chat | Select the knowledge base or agent and ask | The answer lists References |

> The sidebar's "OneGPO Lite desktop (offline test build)" download card only appears when a Windows package is placed under `/downloads/` and the app is not running in local Lite mode.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
