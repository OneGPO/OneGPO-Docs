# Agents

> Create, configure, share, copy and choose a run mode

**In the app**: `/platform/agents`

## Agent list

- Sections: built-in, mine, shared by me and shared with me (editable or read-only).
- Cards show badges for run mode (quick or agent), web search, knowledge bases, MCP and multi-turn.
- Agents shared with you can be disabled; this only affects your own selection lists.

## Create and configure

1. Click New agent and fill in name, description and avatar.
2. Pick a type preset (general Q&A, data analysis, database analyst) to prefill the configuration.
3. Configure the model and system prompt; prompts support inline editing and history.
4. Set the knowledge base scope (all, selected or none) and retrieval options.
5. Attach tools: built-in tools, MCP services, skills, web search and database connections.
6. Choose the sandbox backend (Docker / E2B / Cube), network policy and environment variables.
7. Enable multi-turn, citation output and thinking mode as needed, and set the LLM call timeout.

<video controls preload="metadata" playsinline width="100%" src="../media/agent/01-create-agent.mp4"></video>
<p align="center"><em>Walkthrough: creating and configuring an agent</em></p>

## Run modes

- Quick answer: single-turn RAG over knowledge bases, fast and cheap.
- Agent (reasoning): multi-step ReAct that orchestrates retrieval, tools, sandbox and search.
- External agent: forwards requests to a registered external agent (OpenAI-compatible or custom HTTP).

## Sharing and copying

- Share to space gives read-only access; publish to marketplace lets other workspaces subscribe (owner approval).
- Agents shared with you can be copied into your workspace on request: only settings are copied, knowledge bases become share-editable, and MCP / skills / database connections must be reconfigured.
- Duplicate, delete or set as default. Confirm nothing depends on an agent before deleting it.

---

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

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
