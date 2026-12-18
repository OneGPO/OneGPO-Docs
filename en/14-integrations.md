# Integrations

> IM, web embed, API and browser extension

**In the app**: Settings →`integration-im`

## IM integrations

- WeCom, Feishu, Lark, QQBot, Slack, Telegram, DingTalk, Mattermost, WeChat and CloudHub (depending on enabled channels).
- After configuring the callback URL and credentials you can mention the bot in a group, reply with quotes and continue in threads.
- IM sessions appear as their own source in the navigation and can be filtered.

## Web embed

- Generate the embed widget (weknora-widget.js) with domain allowlists, rate limits and secure-mode token exchange.
- A standalone embed page hosts the full chat experience for third-party sites.

## API and browser extension

- The API page includes a request console; API keys carry capability scopes and per-knowledge-base limits.
- The Chrome extension saves the current page into a knowledge base and asks questions from a side panel.
- Where the deployment offers the CLI and the ClawHub skill, their install commands and setup notes appear in the same section.

---

## Demo: call a custom agent through the API

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc.mp4"></video>

<p align="center"><em>Demo 1 — create an API key and call the agent endpoint</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc1.mp4"></video>

<p align="center"><em>Demo 2 — multi-turn conversation and session IDs</em></p>

## Detailed steps: call the API

1. Settings → Publishing integrations → API shows the backend base URL, the API key list and a request console.
2. Click Create API key: name it, pick the access mode and the knowledge scope, then copy the key (it is shown only once).
3. Call the chat endpoint (streaming in this example):

```bash
curl --location "http://localhost:28080/api/v1/agent-chat/<session_id>" \
  --header "X-API-Key: sk-xxxxx" \
  --header "Content-Type: application/json" \
  --data '{
    "query": "What does this knowledge base cover?",
    "agent_id": "<agent-id>",
    "channel": "api"
  }'
```

4. Identity modes: tenant (the key's workspace), direct_header (pass the header through) or signed_token; switch them in the API section.
5. Installation instructions and commands for the browser extension, the CLI and the ClawHub skill live in the same section.

## Demo: web embed (chatbot)

<video controls preload="metadata" playsinline width="100%" src="../media/chatbot/agent-use-onegpo.mp4"></video>

<p align="center"><em>Demo — embed the chat widget in a third-party page and ask a question</em></p>

1. Publishing integrations → Web embed generates the `weknora-widget.js` snippet with domain allowlist, rate limits and secure-mode token exchange.
2. Paste the snippet into the target site to get a floating button; the standalone `embed.html` page hosts the full chat experience.

## Demo: use it inside WeCom (IM)

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat0.mp4"></video>

<p align="center"><em>Demo 1 — mention the bot in a group chat</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat1.mp4"></video>

<p align="center"><em>Demo 2 — quote a message and continue in a thread</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat2.mp4"></video>

<p align="center"><em>Demo 3 — questions over long documents and images</em></p>

1. Publishing integrations → IM, pick the channel (WeCom, Feishu, Lark, QQBot, Slack, Telegram, DingTalk, Mattermost, WeChat, CloudHub, … depending on the channels enabled).
2. Fill in the callback URL and credentials and save; IM sessions appear as their own source in the conversation list and can be filtered.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
