# Knowledge bases

> Create, import, parse, browse wiki/graph and tune retrieval

**In the app**: `/platform/knowledge-bases`

## Types and creation

1. Click New knowledge base in the top right of the list.
2. Choose a type: document, FAQ (question/answer pairs) or Wiki (generated pages and graph).
3. Select the chat and embedding models, and optionally rerank, parser engine, storage and vector store.
4. After saving you can pin, duplicate, open settings or view details.

## Importing documents

- Supported: PDF, Word, TXT, Markdown, HTML, EPUB, MHTML, images, CSV, Excel, PPT, JSON, XMind, plus audio/video transcription.
- Upload by drag and drop, whole-folder upload, URL import, manual authoring or the browser extension.
- Data source sync: Feishu wiki, Feishu Drive, Lark, GitLab, Tencent IMA, Notion, Yuque and RSS, with sync logs.
- The upload confirmation dialog can override parsing, chunking, multimodal and graph extraction for that batch.

## Parsing and chunking

- The parser engine (Simple, high accuracy, OpenDataLoader, PaddleOCR-VL and others) drives OCR and layout/table fidelity.
- Chunk size 100-4000 characters (default 512) and overlap 0-500 (default 80, about 15%); separators are tried in priority order.
- Strategies: auto (recommended), heading (Markdown), heuristic (PDF pages and chapters) and legacy (plain recursive).
- Parent-child chunking embeds small child chunks but returns larger parent chunks to the model.
- The chunking debug panel previews results on sample text without writing to the database or calling the model.
- Changing the strategy does not reindex automatically; reparse or re-upload to apply it.

## The four views

- Documents: folder tree, tags, batch operations, chunk editing and version history.
- Wiki: generated Markdown pages that can be edited in the browser.
- Graph: the knowledge graph of the current library area.
- Global graph: all library areas in one graph, with same-named entities linked across libraries.

## Documents and content

- The folder tree preserves the upload structure; rename folders, re-file documents and marquee-select rows.
- Tags can be applied per document or in bulk; after parsing, existing tags can be matched automatically.
- Batch operations: reparse (optionally with a batch process config), delete and move.
- Chunk editing keeps a version history with diffs and one-click rollback, and rebuilds the index on save.
- FAQ knowledge bases support multiple answers, filtering, exporting and import result tracking.

## Retrieval and testing

- Index strategies combine vector recall, keyword (BM25) and GraphRAG augmentation; vector stores include pgvector, Elasticsearch, OpenSearch, Milvus, Weaviate, Qdrant, Doris and Tencent Cloud VectorDB.
- Retrieval settings cover TopK, similarity threshold and rerank, tunable per knowledge base.
- End-to-end test runs retrieval and generation together and shows snippets, latency and metrics.

## Activity and sharing

- Activity records changes and audit events for the knowledge base.
- Share the knowledge base to a shared space (read-only or writable) or publish it to the marketplace.

---

## Demo: create a knowledge base and upload documents

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb0.mp4"></video>

<p align="center"><em>Demo 1 — create a knowledge base: type, chat and embedding models, parsing and chunking</em></p>

<video controls preload="metadata" playsinline width="100%" src="../media/knowledge-base/create-kb1.mp4"></video>

<p align="center"><em>Demo 2 — upload documents, wait for parsing and inspect the result</em></p>

## Detailed steps: create a document knowledge base

1. Open Knowledge bases from the left navigation and click New knowledge base.
2. Choose a type: documents (general retrieval), FAQ (question/answer pairs) or Wiki (auto-generated structured pages plus a graph).
3. Pick the chat and embedding models; enable rerank with a model when recall quality matters.
4. Adjust the parser engine and chunking parameters if needed (defaults: 512 characters, 80 overlap).
5. Save, open the knowledge base, switch to Documents and drag files in or click to upload. The upload dialog can override parsing, chunking, multimodal (VLM / ASR) and graph extraction for that batch.
6. Watch the status move from Pending → Parsing → Completed. On failure use Reparse from the document row actions.
7. Run End-to-end test with a real question to confirm the right chunks come back.

## Detailed steps: tune chunking

1. Knowledge base → Settings → Chunking.
2. Keep `auto` when unsure; use `heading` for Markdown and `heuristic` for PDFs; enable parent/child chunking for documents longer than ten pages.
3. Use Chunk debug to preview the split on sample text (nothing is written and no model is called).
4. Saving does **not** reindex: select the documents and use batch Reparse so the new parameters apply.

## Detailed steps: share a knowledge base

1. Knowledge base → Share tab → share into a shared space, choosing read-only or writable.
2. Requirements: the base belongs to your workspace and you are an administrator or editor of the target shared space.
3. Alternatively publish to the marketplace; other workspaces request a subscription and an owner of the publisher workspace approves it.

## Detailed steps: maintain an FAQ knowledge base

- The FAQ view supports adding and editing questions with several answers, filtering, exporting, tag grouping and importing result tracking.
- Batch tagging never creates new tags and never overwrites tags added by hand.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
