# Wiki and graph

> Generated pages, graph browsing and merging duplicates

**In the app**: `/platform/knowledge-bases`

## Enable the wiki

- Turn on Wiki under knowledge base settings > Indexing strategy.
- The breadcrumb shows an indexing indicator; the Wiki, Graph and Global graph views all show progress.
- The agent maintains wiki pages, and you can also edit them manually.

## Wiki browser

- Pages and folders on the left, Markdown content on the right; [[double links]] jump between pages.
- Create pages, edit content, rename pages and move them between folders.
- Version history keeps snapshots, shows line-level diffs and supports one-click rollback.

## Generation instructions and history

- Knowledge base settings > Wiki instructions holds the "content requirements" and "extraction focus" that drive how pages are generated.
- Version history lists every saved revision: diff against the current content, switch to raw text, and load a revision back into the form with "Use this version".
- Loading an old revision still needs a Save to take effect; the live revision is tagged "current" in the list.

## Knowledge graph

- Graph filters by library area (document, code, database, internet); the global graph merges every area.
- Click a node to open its detail drawer; hover plus or double-click expands neighbours; the toolbar handles zoom, fit, clustering and type filters.
- Visual rules: filled circles are coloured by type, the outer ring marks the owning library, and dashed rounded frames group nodes by container.
- Similar items and merge live at the top of the node detail drawer.

## Graph interactions

- Single click opens details; double click focuses the graph on that node.
- Shift + click or hover plus adds the neighbours of a node to the canvas.
- Drag a node to reposition it, drag empty space to pan and scroll to zoom.

## Merging similar items

- Similar items lists near-duplicates with a score and the reason: identical name, containment, near spelling, token overlap, shared neighbours or cross-library.
- Select the entries, choose which one to keep and optionally rename the merged page, then confirm.
- Merging absorbs bodies, rewrites links, deletes the merged pages and inherits backlinks. It cannot be undone, but old names remain as aliases.

## Cross-library alignment graph

- Click "Cross-library align" in the legend area of the global graph: the page jumps to the alignment panel under the graph.
- After "Scan global graph entities" you get a list of pending candidates, each with source entity → target entity, library area (documents / code / database / internet), confidence percentage and the reason for the match; select all or some.
- Nodes in the alignment graph are grouped by library area: solid lines are saved alignments, dashed lines are pending candidates.
- Saving the selection writes cross-library entity alignments and never edits wiki page bodies.
- Clicking an entity node shows the matching entity page below, where you can edit its title and body and save.
- "Rescan global graph" rebuilds the candidates; "Clear saved alignments" removes every alignment in this knowledge base (wiki bodies untouched). Read-only members can only look, not save or clear.

## SOP automation

- SOP is a wiki page type: choose SOP when creating a page, or click "Convert to SOP" on an existing page. The page must start with YAML frontmatter containing a top-level sop: block; saving the page syncs it into the executable SOP.
- Creating or converting a page writes the frontmatter template for you. While an action is incomplete (empty MCP service_id/tool_name or script skill_name/command) the page is saved as a draft and never runs; it goes live once the action is complete.
- Opening a SOP page in the wiki browser shows the SOP panel. Edit the name, triggers, MCP/Shell actions and must_call / must_succeed modes visually; "Load example" fills in a worked demo SOP.
- Knowledge base settings → Basic info has a "SOP automation" block that lists every live SOP of this KB, lets you enable/disable or delete them, and jumps to the defining wiki page. The page frontmatter stays the source of truth.
- Triggers can be keywords, regular expressions or an explicit @sop:<id-or-slug> mention; free-form page text never triggers an action. Changing the page away from sop or deleting it disables the SOP.
- Actions can call an MCP tool or a Skill sandbox command. execution=model makes the agent call it; execution=server runs it on the server and injects the result into the answer.
- mode=must_call requires one call; mode=must_succeed requires a successful result. The engine refuses to finish while an action is pending and, after the retry limit, fails closed or discloses the gap.
- Server execution only allows read-only MCP tools by default. Mutating tools and shell commands require allow_server_write=true and still pass MCP approval and sandbox safety checks.
- SOP matching, saving and execution are audited. A disabled MCP service, tool policy, sandbox or skill fails the turn before the model is called, with the concrete reason.

---

## Detailed steps: enable and generate the wiki

1. Knowledge base → Settings → Indexing strategy, tick Enable wiki and pick the generation model, then save.
2. Reparse or re-upload documents and wait for indexing; wiki pages are generated along the way.
3. Open the Wiki view: page tree on the left, body on the right, editable in place.
4. Generation instructions customise the output; the version history shows diffs and supports rollback.

## Detailed steps: cross-library alignment graph

1. Open Knowledge base → Global graph.
2. Click "Cross-library align" in the legend area to jump to the alignment panel below the graph.
3. Click "Scan global graph entities" to get the pending candidates: each row shows source entity → target entity, library area, confidence percentage and the reason.
4. Select the pairs to keep (select all is available) and click "Save selected". Solid lines are saved alignments, dashed lines are candidates; saving never touches wiki page bodies.
5. Clicking an entity node in the alignment graph shows that entity page below, where you can edit the title and body and save.
6. "Rescan global graph" rebuilds the candidates; "Clear saved alignments" removes every alignment in the knowledge base (wiki bodies untouched). Read-only members can only look.

## Detailed steps: write an executable SOP

1. Choose the SOP page type when creating a wiki page, or click "Convert to SOP" on an existing page.
2. The frontmatter must contain a top-level `sop:` block; once saved the SOP shows up under Knowledge base settings → Basic info → SOP automation where it can be toggled.
3. Click "Load example" in the SOP panel if you want a working demo SOP (trigger words plus actions) to start from.
4. Actions can call an MCP tool or a skill sandbox command: `execution=model` lets the agent call it, `execution=server` runs it on the server and injects the result.
5. While an action is incomplete (empty MCP service_id / tool_name, or skill_name / command) the page is saved as a draft and never runs.
6. Triggers: keywords, regular expressions or an explicit `@sop:<id-or-slug>`; free-form body text never triggers.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
