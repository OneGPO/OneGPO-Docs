# Roles and permissions

> The four-role matrix and typical denials

**In the app**: Settings →`members`

## The four roles

- Owner: everything, including workspace settings, members, the control console and subscription approvals.
- Admin: members, invite codes, sharing, publishing, models, MCP, skills and task assignments.
- Contributor: creates and edits knowledge bases and agents and uploads content, but cannot manage the workspace.
- Viewer: read-only search and chat.

## Ownership and two gates

- Knowledge bases and agents always belong to a workspace; sharing only grants access.
- Cross-workspace access must pass both the share grant and the member role in the target workspace.

## Typical denials

- Read-only members cannot share a knowledge base into a space.
- Task assignment, external agents and shared spaces require administrator and above; the execution history tab additionally requires owner.
- Models are visible to every member but only administrators can edit; sandbox, skills, MCP services, database connections and data sync require administrators; sandbox keys are personal and open to every member.
- Anyone can view the space org chart, but only the space owner (or a superuser) can edit org relations.
- The control console and subscription approvals require owner; the system group and version info require a platform system administrator.
- Opening a settings section you cannot access shows a permission notice; the backend remains the final authority.

---

## Permission matrix (common actions)

| Action | Owner | Admin | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Chat and retrieval | ✅ | ✅ | ✅ | ✅ |
| Create / edit knowledge bases and agents, upload documents | ✅ | ✅ | ✅ | ❌ |
| Share a knowledge base into a shared space | ✅ | ✅ | ❌ | ❌ |
| Task assignment (except execution history) | ✅ | ✅ | ❌ | ❌ |
| Task assignment → Execution history | ✅ | ❌ | ❌ | ❌ |
| Models (view / edit) | ✅ view + edit | ✅ view + edit | 👁 view | 👁 view |
| Sandbox, skills, MCP services, database connections | ✅ | ✅ | ❌ | ❌ |
| Sandbox keys (personal environment variables) | ✅ | ✅ | ✅ | ✅ |
| Data sync (export / import a configuration bundle) | ✅ | ✅ | ❌ | ❌ |
| Control console, subscription approvals | ✅ | ❌ | ❌ | ❌ |
| Space org chart (view / edit org relations) | ✅ / own spaces only | 👁 / own spaces only | 👁 / — | 👁 / — |
| System settings, version info (platform system administrator) | — | — | — | — |

> The table is a rule of thumb; the backend is always the final authority. Platform system administrators can work across workspaces.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
