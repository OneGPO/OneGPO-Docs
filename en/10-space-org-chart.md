# Space org chart

> Department hierarchy, project, personal and standard spaces at a glance

**In the app**: `/platform/space-org`

## How to open it

- Account menu → "Org chart" under the space switcher; every signed-in member can open it.
- The page is split into four areas: departments (a collapsible tree), project spaces (flat cards), personal spaces (collapsed by default) and standard spaces.
- Every node and card shows the manager or owner, the number of real members, the number of digital employees (agents) and the number of knowledge bases; your current space carries a "current" badge.

## Inspect and enter

- Click a department node or a space card and the side panel lists its real employees, digital employees and statistics.
- “Enter this space” switches to it; if you are not a member you get a notice instead.
- The department tree supports expand all / collapse all, single nodes expand their children, and “Refresh” reloads the whole tree.

## Edit the org relation

- If you own the selected space (or are a cross-space superuser) the side panel shows "Org relation settings", where you can change the parent department (department spaces may choose "None (root department)") and the manager.
- Saving updates the tree right away; everyone else stays read-only.

## Space types and creation

- Creating a space (account menu → “Create new space” at the bottom of the space panel) asks for a space type:
- Standard space: clones agents, knowledge bases and configuration from your personal space as a template.
- Department space: can be attached to a parent department, building a multi-level hierarchy.
- Project space: collaboration space for a project, run by a project manager.
- The space switcher shows a type icon and label for every space (standard / department / project / personal).

---

## Detailed steps: browse the org chart

1. Account menu → "Org chart" at the bottom of the space switcher (open to every signed-in member).
2. The page has four areas: departments (a collapsible tree), project spaces (flat cards), personal spaces (collapsed by default) and standard spaces.
3. Click a department node or a space card to list its real employees, digital employees (agents) and statistics in the right-hand panel.
4. "Enter this space" switches to it; if you are not a member you get a notice.
5. The department tree offers expand all / collapse all, single nodes expand their children, and Refresh reloads the whole tree.

## Detailed steps: change the org relation

1. Select a space you own (or a space you administer as a cross-space superuser); the right panel shows "Org relation settings".
2. Change the parent department (department spaces may choose "None (root department)") and the manager.
3. Saving updates the tree immediately; everyone else stays read-only.

## Detailed steps: create a new space of a given type

1. Account menu → "Create new space" at the bottom of the space panel.
2. Pick a space type:
   - **Standard space**: clones agents, knowledge bases and configuration from your personal space as a template;
   - **Department space**: can be attached to a parent department, building a multi-level hierarchy;
   - **Project space**: a project collaboration space run by a project manager.
3. The space switcher shows a type icon and label for every space (standard / department / project / personal).

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
