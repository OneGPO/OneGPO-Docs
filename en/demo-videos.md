# Demo videos

> Every demo video in this manual, grouped by feature.

## Create a knowledge base (part 1): type and models

Create a document knowledge base: choose the type, pick the chat and embedding models, set parsing and chunking.

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb0.mp4"></video>

- Knowledge bases → New knowledge base
- Pick a type and the chat / embedding models
- Adjust the parser engine and chunking, then save
- Chapter：[Knowledge bases](03-knowledge-bases.md)

## Create a knowledge base (part 2): upload and parse

Upload documents, confirm the parsing settings and wait until the status turns Completed.

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb1.mp4"></video>

- Documents → upload
- Confirm the parsing settings in the dialog
- Wait for Pending → Parsing → Completed
- Chapter：[Knowledge bases](03-knowledge-bases.md)

## Create and configure an agent

Build an agent from scratch: name, model, system prompt, knowledge scope and tools.

<video controls preload="metadata" playsinline width="100%" src="../media/agent/01-create-agent.mp4"></video>

- Agents → New agent
- Pick the model and edit the system prompt
- Bind knowledge and tools, save and try it
- Chapter：[Agents](05-agents.md)

## Call an agent through the API (part 1)

Create an API key, call the agent endpoint and inspect the response.

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc.mp4"></video>

- Publishing integrations → API → Create API key
- Copy the key and base URL
- Call the agent-chat endpoint
- Chapter：[Integrations](14-integrations.md)

## Call an agent through the API (part 2)

Multi-turn chat: reuse the session_id to keep context and inspect streaming events.

<video controls preload="metadata" playsinline width="100%" src="../media/api-use/agent-use-pdc1.mp4"></video>

- Continue with the same session_id
- Watch the SSE stream
- Review API-source sessions in the session list
- Chapter：[Integrations](14-integrations.md)

## Web embed (chatbot)

Embed an agent in a third-party page and ask questions from the floating widget.

<video controls preload="metadata" playsinline width="100%" src="../media/chatbot/agent-use-onegpo.mp4"></video>

- Publishing integrations → Web embed
- Generate the widget snippet and paste it into the page
- Open the widget and ask a question
- Chapter：[Integrations](14-integrations.md)

## WeCom: mention the bot in a group chat

After configuring the IM channel, mention the bot in a group chat.

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat0.mp4"></video>

- Publishing integrations → IM, fill in callback and credentials
- Mention the bot in the group
- Inspect replies and citations
- Chapter：[Integrations](14-integrations.md)

## WeCom: quote a message and continue in a thread

Quote a message to follow up and keep context inside a thread.

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat1.mp4"></video>

- Quote the bot reply and ask
- Continue inside the thread
- Check that context is preserved
- Chapter：[Integrations](14-integrations.md)

## WeCom: questions over documents and images

Send a long document or an image and watch parsing and answering.

<video controls preload="metadata" playsinline width="100%" src="../media/IM-wechat/agent-use-wechat2.mp4"></video>

- Send a document / image in the group
- Wait for asynchronous parsing
- Ask a question and review citations
- Chapter：[Integrations](14-integrations.md)
