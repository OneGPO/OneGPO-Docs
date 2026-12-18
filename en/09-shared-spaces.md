# Shared spaces

> Cross-workspace collaboration, roles and sharing rules

**In the app**: `/platform/organizations`

## Concepts

- A workspace owns knowledge bases and agents; a shared space is the vehicle for cross-workspace collaboration.
- A shared space owns nothing. It only records that a resource is shared into it, and with which permission.
- Workspaces come in four flavours — standard, department, project and personal; see "Space org chart" for the hierarchy and membership at a glance.

## Create and join

- Any signed-in user can create a shared space and becomes its administrator.
- Join with an invite code (read-only by default) or submit a request an administrator approves with a role.
- Administrators set a member limit (default 200; 0 means unlimited) and manage invite codes with expiry.
- Members can leave; administrators can remove others (not the creator); only the creator can delete the space.

## Roles and sharing rules

- Roles from high to low: administrator, editor, read-only.
- Sharing a knowledge base requires ownership in your workspace plus an administrator or editor role in the target space.
- Agents can only be shared read-only; one resource may be shared to several spaces independently.
- The initiator can change or cancel their own shares; a space administrator can cancel any share into that space.

## Disabling shared agents

- Disabling is a per-workspace preference that hides a shared agent from your own lists.
- It does not change the share for other members and can be reverted at any time.

---

## Detailed steps: create a shared space and invite members

1. Left navigation → Shared spaces → New: enter a name and description; the creator becomes an administrator automatically.
2. In the space settings generate or refresh an invite code and set its expiry, then share the code with members.
3. Members join with the invite code (read-only by default) or submit a request that an administrator approves with a role.
4. Administrators adjust roles and remove members; members can leave; only the creator can delete the space.
5. The member limit defaults to 200; 0 means unlimited.

## Detailed steps: share a knowledge base or agent into a shared space

1. Knowledge base or agent detail → Share → pick the target shared space and the permission.
2. Sharing a knowledge base requires both: the resource belongs to your workspace, and you are an administrator or editor of the target shared space.
3. Agents are read-only when shared; one resource can be shared into several spaces with independent permissions.
4. The initiator can change or cancel their own shares; a target-space administrator can cancel any share into that space.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
