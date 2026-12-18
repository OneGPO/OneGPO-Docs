# Code, database and internet libraries

> Symbol indexing, data source graphs and cross-library links

**In the app**: `/platform/knowledge-bases`

## Library areas

- The library switcher inside a knowledge base moves between document, code, database and internet views.
- All four areas share one global graph, distinguished by ring style, with same-named entities linked across libraries.

## Code library

- Import Git repositories (with a branch), ZIP archives or server-side local paths, indexed incrementally in the background.
- Supported languages: Go, Java, Kotlin, Python, TypeScript/JavaScript, C#, C/C++ and SQL.
- Views: repository overview, symbol search and details, symbol graph, impact analysis, execution flows and indexed files.
- Generating a code wiki publishes pages into the wiki browser and global graph.

## Database library

- Connect through a registered MCP service: a SQL connector or a metadata catalog such as DataHub.
- Indexes databases, schemas, tables, views and columns with CONTAINS, FOREIGN_KEY, REFERENCES, VIEW_READS and LINEAGE relations.
- Views: overview, tables and columns, relation graph; a database wiki can be generated in one click.
- Common errors: not a SQL connector, wrong platform name, unreachable GMS, or indexing stuck in progress.

## Internet library

- Holds external web pages and online results, clustered by page type and visually distinct from the other libraries.
- Can be compared with the other areas inside the same global graph.

---

## Detailed steps: connect a code repository

1. Switch the library selector inside the knowledge base to Code library and click Import repository.
2. Choose a Git repository (branch optional), a ZIP archive or a server-local path (only under `code_index.allowed_local_roots`), then click Start import.
3. Indexing runs incrementally in the background: pending → cloning → indexing → ready (failures show the reason).
4. Available views: overview, symbol graph, files, execution flows, documentation; symbol search shows callers / callees, imports, inheritance and source snippets, plus impact analysis.
5. Generate code wiki publishes wiki pages that appear in the Wiki view and the global graph, linking to same-named database entities across libraries.

## Detailed steps: connect a database

1. Register an SQL connector (or a metadata catalogue such as DataHub) under Settings → MCP services and make sure the test passes.
2. Switch the library selector to Database and click Connect database: choose the MCP service and the target database, optionally set schemas, table limit, include views / columns, then click Start connection.
3. Once indexed you get: overview (schema distribution, most connected tables), tables and fields, relation graph and data source index.
4. Generate database wiki turns table structures into wiki pages that join cross-library links and retrieval.
5. Common errors: the service is not an SQL connector / metadata catalogue, wrong platform name, DataHub GMS unreachable, indexing stuck in indexing.

## Internet library

- Holds external web pages and online search results, clustered by page type and visually distinct from the other libraries.
- All four libraries share the same Global graph, distinguished by node ring styles, and same-named entities are linked across libraries.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
