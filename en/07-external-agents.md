# External agents

> Register external agents and bind them to sessions

**In the app**: Settings →`externalagents`

## Register an external agent

1. The entry lives under Settings > External agents (workspace admin and above) in the settings navigation.
2. Pick an adapter: openai (OpenAI-compatible /chat/completions, base_url up to /v1) or http (custom JSON endpoint).
3. Fill in the model, optional system prompt and auth (bearer / API key, encrypted at rest).
4. Set the timeout and streaming flag, save, then use Test to check connectivity.

## Bind to an agent

- In the agent editor switch Run mode to External agent, pick the registration and the session mode: persistent keeps context, per_run starts fresh each time.
- Responses are mapped onto standard chat events, so chat, IM and task assignments all work unchanged.

## Troubleshooting

- Internal addresses (container names, private IPs) must be added to the SSRF allowlist in system settings or the SSRF_WHITELIST env var.
- A heartbeat probes every registration every five minutes and records healthy / unhealthy / error plus latency.
- With the http adapter a 400 on GET base_url usually means the URL points at another service.

---

## Detailed steps: connect an external agent

1. Settings → External agents (workspace administrator and above) opens the registration panel.
2. Pick an adapter:
   - `openai`: OpenAI-compatible `/chat/completions`, base_url up to `/v1`;
   - `http`: custom JSON endpoint, use the full POST URL.
3. Fill in the model, system prompt (leave empty when the external service manages its own prompt) and credentials (Bearer / API key; secrets are encrypted at rest).
4. Set the timeout and whether responses stream, save, then click Test to confirm connectivity.
5. In the agent editor switch Run mode to External agent, pick the registration and the session mode (persistent reuses context, per_run starts fresh).
6. Internal addresses (container names, LAN IPs) must be added to Settings → SSRF allowlist (or the SSRF_WHITELIST environment variable) or they are rejected.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
