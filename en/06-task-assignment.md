# Task assignment

> Assign work to agents: run now, schedule, and review execution history

**In the app**: `/platform/tasks`

## Page structure

- Open Task assignment in the navigation (workspace admin and above). The page has two tabs: Assignments and Execution history.
- Assignments: create and manage assignments that run immediately or on a schedule. Execution history is owner-only because it reads workspace-wide task data.
- Appending ?tab=history opens the history tab directly; the history only lists runs sourced from scheduled tasks.

## Create an assignment

1. Click New assignment, fill in the title and prompt template, then choose the target agent and session mode.
2. Add a trigger: the cron expression uses six fields (seconds minutes hours day month weekday) plus a time zone, for example 0 0 9 \* \* \* for 09:00 daily.
3. Choose the concurrency policy: skip_if_active, coalesce_if_active or always enqueue.
4. Save, then use Run now to test; the resulting session behaves like a normal chat and can be reviewed end to end.

## Webhook and API triggers

- Besides schedule, triggers can be webhook / api: a secret_token is generated and POST /api/v1/routine-hooks/{token} fires the assignment.
- The body may carry variables that replace {{placeholders}} in the prompt template.
- Disabled triggers or inactive assignments are rejected; webhook runs count as manual runs and skip concurrency merging and daily budgets.

## Budgets, catch-up and notifications

- max_runs_per_day / max_tokens_per_day cap runs and tokens over 24 hours (0 means unlimited) and only affect scheduled runs.
- catch_up_policy is skip_missed (default) or run_once_if_missed, which replays missed slots up to max_catch_up_runs after a restart.
- Completion notifications support WeCom, Feishu, Slack, generic webhooks and email, configured per success / failure event.

## Execution history

- Scheduled-task runs show title, initiator, agent, status (completed / running / failed) and duration, filterable by keyword, initiator, agent, status and date range.
- Open a row to review the underlying session; failures report the reason so you can fix the configuration (model, MCP, sandbox) and re-run.
- The console task view is the operational perspective on the same data; Settings > Routines edits the same configuration.

---

## Detailed steps: generate a morning report every day at 9 a.m.

1. Open Task assignment in the left navigation and click New assignment.
2. Give it a title and write the prompt template (supports `{{variable}}` placeholders).
3. Pick the target agent and the session mode (reuse context / fresh session each time).
4. Add a trigger: type schedule, cron `0 0 9 * * *`, timezone Asia/Shanghai (six fields: second minute hour day month week).
5. Choose the concurrency policy "skip while the previous run is active" to avoid duplicates.
6. Fill in the budgets (max_runs_per_day / max_tokens_per_day) if needed; 0 means unlimited and budgets only gate scheduled runs.
7. Save and click Run now once to verify. Every run produces a normal conversation you can revisit, including tool calls and results.

## Detailed steps: trigger with a webhook

1. Choose the webhook or api trigger type; saving returns a secret_token.
2. Call it:

```bash
curl -X POST "http://localhost:28080/api/v1/routine-hooks/<secret_token>" \
  -H "Content-Type: application/json" \
  -d '{"variables":{"date":"2026-12-18"}}'
```

3. The `variables` object replaces the `{{variable}}` placeholders in the prompt template.
4. Disabled triggers and non-active assignments are rejected; webhook triggers count as manual runs and bypass concurrency coalescing and daily budgets.

## Detailed steps: read the execution history

1. Task assignment → Execution history tab (owner only), or open `/platform/tasks?tab=history` directly.
2. Filter by keyword, initiator, agent, status and time range; click a row to open that session and review the run.
3. Failed runs show the failure reason; fix the configuration (model, MCP, sandbox, …) and run again.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
