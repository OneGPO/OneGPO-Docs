# Control console

> Dashboard, approval inbox, tasks, chat history and activity

**In the app**: `/platform/control/dashboard`

## Access

- The console is visible to workspace owners only, and the backend enforces the same rule.
- The badge on the navigation entry counts pending approvals; it turns red when something is overdue.

## Dashboard

- Stat cards cover active agents, today’s tasks, pending approvals and “Needs attention”; the latter opens a dedicated page collecting overdue and high-risk items.
- Trend charts cover task volume, token usage and task distribution, switchable by time range (today / last 7 days and more).
- Resource inventory counts the knowledge bases, documents, members, agents, MCP services and skills of this workspace in one click.
- Auto refresh can be toggled (the choice is remembered); “Check now” runs the health monitor and the last check time shows in the header.
- Quick actions jump straight to approvals, tasks and chat history.

## Approval inbox

- Collects runtime tool approvals, shared space join requests and marketplace subscription requests.
- Approve or reject each item inline and jump to the source page to continue.

## Tasks, chat history and activity

- Tasks: the console task page has been merged into Task assignment — /platform/control/tasks redirects to Task assignment → execution history, with execution details, duration, failure reasons and a link to the session.
- Chat history: a read-only view of every conversation in the workspace, searchable by source and time.
- Activity: changes across knowledge bases, documents, data sources, members and agent runs, newest first.

---

## Detailed steps: review operations and items needing attention

1. Left navigation → Control console (owners only) → Dashboard.
2. Top stat cards: active agents, today's tasks, pending approvals and "Needs attention"; the latter opens a dedicated page for overdue and high-risk items.
3. Trend charts switch by time range (today / last 7 days and more); Resource inventory counts knowledge bases, documents, members, agents, MCP services and skills in one click.
4. Auto refresh can be turned on or off (remembered); "Check now" runs the health monitor and the last check time shows in the header.
5. The Tasks entry merged into Task assignment: `/platform/control/tasks` redirects to Task assignment → execution history.
6. Chat history is a read-only view of every conversation in the workspace; Activity records changes across knowledge bases, documents, data sources, members and agent runs.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
