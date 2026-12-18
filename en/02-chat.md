# Chat

> Asking questions, citations, sessions, memory and tools

**In the app**: `/platform/creatChat`

## Start a conversation

1. Click New chat. Inside a knowledge base the current one is preselected.
2. Pick an agent on the left of the input box; leave it empty to use the default quick answer.
3. Use @ to mention a knowledge base, skill or MCP service and scope this turn.
4. Press Enter to send and Shift + Enter for a new line; images and attachments are supported.

## Input box

- Model switcher: choose another chat model per turn; in agent mode the model comes from the agent configuration.
- Deep thinking: reasoning models surface their thinking process.
- Web search: blends live web results and labels them as web sources; an agent that has no provider of its own uses the workspace default provider.
- Images and attachments: up to 5 images (max 10MB each); documents and audio are parsed asynchronously for the current turn.
- Suggested questions and follow-ups are generated from the knowledge base.

## Answers and citations

- The References drawer separates knowledge base documents, web pages and tool results, and links to the document detail view.
- The RAG pipeline indicator shows retrieval, rerank and generation stages.
- Request info exposes the Request ID, message ID and session ID for troubleshooting.
- When nothing is retrieved a fallback notice explains the answer comes from the model itself.

## Session management

- Pin, rename inline or clear messages; batch mode deletes several sessions at once.
- Export a conversation as Markdown; the question outline helps you jump around long sessions.
- Filter sessions by source to keep only web, API, task, routine or embedded conversations.

## Chat dock (ask while you browse)

- The chat surface stays mounted: leaving a conversation for a knowledge base, settings or any other page docks it into a narrow right-hand pane and the stream keeps running.
- The dock takes about a third of the width by default; drag the divider on its left edge (20%-60%) and the width is remembered.
- The pane header offers Expand (back to the full-page chat) and Close (really unmounts the conversation, stopping any in-flight answer).
- After a refresh the last docked session is restored; an empty new-chat draft is not.
- While docked, dropping files onto the window still uploads them as chat attachments.

## Long-term memory

- With memory enabled the assistant remembers profile, preference, fact, task and interest entries.
- Automatic extraction waits for your confirmation; each answer lists the memories it used.
- Settings > My memory lets you review, edit and clear your personal memories.

## Tool calls and approvals

- In agent mode the assistant can call built-in tools, MCP tools, skill sandboxes (Docker / E2B / Cube) and web search.
- Risky tools can require human approval in the chat card or in the control console.
- Plans, tool results and sub-agent trajectories are shown inline; sandbox files can be previewed and downloaded.

---

## Detailed steps: one answer with citations

1. Click New chat in the left navigation.
2. Pick an agent on the left of the input box (or pick a knowledge base); leave it empty to use the default quick answer.
3. Type the question. To scope the turn, type `@` and choose a knowledge base, skill or MCP service from the list.
4. Turn on Web search when you need live information; paste or upload images when you need vision (up to 5 images, 10MB each).
5. Press Enter. While answering you see the collapsible thinking block, tool-call cards and the RAG pipeline progress.
6. Click References under the answer: the drawer separates knowledge base documents, web pages and tool results, and every entry links to the document detail view.
7. Use Request info to copy the Request ID / message ID / session ID when reporting an issue.

## Detailed steps: ask while you browse (chat dock)

1. After starting a conversation, click into a knowledge base, settings or any other page; the chat docks into a right-hand pane and keeps streaming.
2. Drag the divider on the left edge of the dock to resize it (about 20%–60%); the width is remembered.
3. "Expand" on the dock header returns to the full-page chat; "Close" really unmounts the session (in-flight answers stop).
4. After a refresh the last docked session is restored; an empty new-chat draft is not.
5. While docked, dropping files onto the window still uploads them as chat attachments.

## Tips

- `Enter` sends, `Shift + Enter` inserts a new line.
- Sessions can be pinned, renamed inline, cleared or batch deleted; a question outline jumps around long conversations.
- Conversations export to Markdown; the list filters by source (Web / API / Task / Routine / IM / Embed).
- With Long-term memory on, the assistant remembers preferences and facts; automatically extracted entries wait for your confirmation and live in Settings → My memory.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
