# Workspace settings and terms

> **Category:** Account & settings
> **Who this is for:** Owner, and assistants with workspace settings access
> **Last verified:** December 2026

## What you'll learn

- Which settings tabs you may see.
- How to edit workspace identity and follow-up thresholds.
- How academic terms work.
- How backup and restore behave.
- Where to read the Terms of Service and Privacy Notice.

## What this feature is

Workspace settings control your workspace only. The page has tabs for the workspace profile, team, academic terms, sessions, notifications, and data. Some tabs appear only for the owner or for members with the right permission.

Language and theme choices in your account are personal. Workspace defaults apply to the workspace as a whole.

## When to use it

- You need to change the workspace name or teaching name.
- You want to adjust the at-risk and inactive thresholds.
- You need to define the academic term that reports use.
- You are the owner and need a full backup.
- You want to read the current terms and privacy notice.

## Before you start

- **Workspace settings** read access to view the page.
- **Workspace settings** manage access to edit workspace values and terms.
- **Owner** role for the **Data** tab, backup, and restore.

## Step by step

### Check your tabs

1. Open **Settings** from the sidebar.
2. Depending on your access, you may see:
   - **Workspace**
   - **Team**
   - **Terms**
   - **Sessions**
   - **Notifications**
   - **Data** (owner only)
3. If you cannot open settings at all, the page says **Settings are not available to this account**.

### Edit workspace identity and thresholds

1. Under **Workspace**, read **Your preferences**, then **Workspace identity**.
2. Edit **Workspace name**, **Teaching name**, **Primary subject**, and **Grades you teach**.
3. Set **At-risk threshold** and **Inactive threshold**. Both are whole numbers from 1 to 10, and the at-risk threshold must be lower than the inactive threshold.
4. Set **Time zone** and **Workspace default language**.
5. Set the **Workspace default theme** if needed.
6. Currency is fixed to **EGP** in this release.
7. Choose **Save**.

### Add academic terms

1. Open the **Terms** tab.
2. Choose **Add term**.
3. Enter the **Term name**.
4. Choose **All grades (workspace-wide)** or one grade.
5. Set the **Start date** and **End date**.
6. Choose **Add term**.
7. A current term shows **Current**; an earlier one shows **Previous**.
8. To remove a term definition, choose **Delete term**. Attendance, grades, and other records are not changed.

### Manage sessions

1. Open the **Sessions** tab.
2. Read the session security note.
3. Choose **Sign out everywhere** if you need to revoke every device.

### Back up or restore (owner only)

1. Open the **Data** tab.
2. Under **Full workspace backup**, choose **Create backup**.
3. Wait for **Backup ready**, then choose **Download backup**.
4. To restore, choose **Choose a JSON archive**, review the **Pre-flight report**, and confirm that the archive can be restored.
5. Type **RESTORE** exactly, then choose **Queue restore**.
6. Wait for **The workspace was restored and verified.**

### Read the legal pages

1. Open **Terms of Service** at `/terms`.
2. Open **Privacy Notice** at `/privacy`.
3. Read the draft notice at the top. These pages are product drafts for transparency and are not legal sign-off.

## What you should see

- Saved settings show **The settings were saved.**
- Threshold validation names the problem, such as **The at-risk threshold must be lower than the inactive threshold.**
- Overlapping terms are rejected with **Another term in the same scope already covers part of this date range.**
- A non-owner sees **Only the workspace owner can export or restore data.**
- Restore keeps append-only history, including activity, payments, attendance, notes, and revisions.
- Stored files are listed by their private keys in the archive, not embedded.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Setting the at-risk threshold above the inactive one | The form rejects it | Keep at-risk lower |
| Creating overlapping terms in the same scope | The term is rejected | Adjust the dates |
| Expecting a term deletion to erase records | Only the definition is removed | Records stay |
| Restoring the wrong archive | The wrong workspace is refused | Use your own archive |
| Expecting files inside the backup | The archive lists file keys only | Keep your stored files separately |
| Trying to change currency | Only EGP is supported | Keep EGP |
| Treating the legal pages as final | They are drafts pending legal review | Do not rely on them as legal advice |

## Troubleshooting

- **"You do not have permission to view the workspace settings."** Ask for settings read access.
- **"The settings could not be saved."** Check the highlighted fields and retry.
- **"This archive belongs to another workspace."** Use an archive from this workspace.
- **"One or more stored files referenced by this archive no longer exist."** Restore cannot complete safely.
- **"The preview is no longer valid. Upload the archive again."** Re-upload and review again.
- **"The restore failed. The workspace was left unchanged."** Nothing was changed; check the report and retry.

## Related articles

- [Account and preferences](./01-account-and-preferences.md)
- [Invite an assistant](../assistants/01-invite-an-assistant.md)
- [Reports and exports](../analytics/01-reports-and-exports.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Workspace settings | `/en/app/settings` | Identity and thresholds |
| 2 | Academic terms | `/en/app/settings` → Terms | Term list with current badge |
| 3 | Data tab | `/en/app/settings` → Data | Backup and restore sections |
| 4 | Terms of Service | `/en/terms` | Draft notice and sections |
