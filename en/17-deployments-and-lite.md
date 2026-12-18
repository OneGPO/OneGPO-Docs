# Deployments and observability

> Lite versus standard and runtime monitoring

**In the app**: Settings →`system`

## Lite and standard

- Lite: a single zero-dependency process, an automatically created bootstrap account, the Simple parser only, local-only access by default.
- Lite desktop build: a Windows 10/11 x64 zip that runs offline with local SQLite plus a vector engine and bundled model configuration; unzip and run, no server required. Place OneGPO-windows-amd64.zip under /downloads/ and the sidebar shows a download entry.
- Standard: multi-workspace collaboration, the full parser engine matrix and a typical multi-service deployment.
- Data locality: Lite is fully local; self-hosted standard deployments are equally controllable.

## Observability

- Langfuse traces agent runs, token usage and pipelines with traceparent propagation.
- The runtime queue panel shows per-stage worker pools, concurrency governance and failed tasks.
- Version info shows the release, components and runtime environment, and can check for updates.

---

## Detailed steps: download the Lite desktop build in the browser

1. Drop `OneGPO-windows-amd64.zip` into the deployed `/downloads/` directory (inside the container: `/usr/share/nginx/html/downloads/`).
2. Refresh the page: the "OneGPO Lite desktop (offline test build)" card appears under the announcement in the sidebar — click Download archive.
3. Unzip and run on Windows 10/11 x64: local SQLite plus a vector engine with bundled model configuration, so it works offline without a server.
4. The card is hidden while running in local Lite mode.

## Detailed steps: investigate runtime problems

1. Settings → Runtime queues shows per-stage worker pools, concurrency governance and failed tasks, and lets you retry.
2. Langfuse (http://localhost:3000 by default) traces agent runs, token usage and pipelines with traceparent propagation.
3. Settings → Version info shows the release, components and runtime environment, and checks for updates.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
