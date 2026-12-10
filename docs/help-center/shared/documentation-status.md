# Documentation status

Internal document. It records exactly what has been published, what was deliberately withheld, and what still needs a human check.

Last updated: December 2026.

---

## Published article set

| Category | Articles (AR + EN) |
|---|---|
| Getting started | Create your account · Set up your workspace · Dashboard tour |
| Students | Add a student · Find and manage students · Student profile · Import and export |
| Groups | Create a group · Enroll, transfer, and independent students |
| Calendar | Schedule and calendar views · Create, edit, reschedule, cancel |
| Attendance | Take attendance · QR check-in · Correct attendance and close a session |
| Homework | Homework overview |
| Exams | Assessments overview · Paper assessments · Online exams |
| Analytics | Reports and exports · WhatsApp weekly reports · Performance intelligence · Student follow-up |
| Forms | Forms overview · Publish, share, and review responses |
| Assistants | Invite an assistant · Roles and permissions |
| Files | Upload and share learning materials |
| Communication | Message outbox and notifications |
| Portals | Student portal · Parent portal |
| Finance | Session receipts · Platform billing |
| Account | Account and preferences · Workspace settings and terms |
| Troubleshooting | Sign-in problems · Permission and access issues · File upload problems · Data or numbers look wrong |

Every article exists in both `ar/` and `en/`.

---

## Deliberately withheld

| Item | Reason |
|---|---|
| Parent updates (`التواصل مع أولياء الأمور`) | Navigation marks it **planned · M1**. It is not usable, so it is not documented as a working feature. |
| Platform administration console | Restricted to platform operators, not teachers or assistants. |
| Online exam anti-cheat / lockdown | The product explicitly does not claim it. |
| Non-EGP currencies | Not supported in this release. |
| Unlimited video storage | Not offered. |

---

## Requires manual verification before publishing screenshots

These flows are implemented in code but were not exercised end-to-end against a running instance during this documentation pass:

1. Student import with a real CSV/XLSX file (including Windows-1256).
2. Excel/PDF export download from Reports.
3. WhatsApp test message and weekly report delivery.
4. QR camera scanning on a physical device (manual token input is verifiable without a camera).
5. File upload and download after malware scan.
6. Recorded video playback with a configured provider.
7. Data backup export and restore.
8. Parent portal invitation acceptance with a real email inbox.
9. Online exam attempt from a student account through the public link.
10. Assistant invitation acceptance end to end.

For each, the article describes the visible behaviour from the code and message catalogues. A human should confirm the screen matches before capturing screenshots.

---

## Known limitations stated in the articles

- WhatsApp delivery depends on configuration; manual "Open in WhatsApp" is the fallback.
- PDF export may be unavailable; CSV and XLSX remain available.
- File upload requires configured storage and malware scanning.
- Video requires an external provider.
- Online exams are browser-based and do not provide device lockdown.
- Platform billing is manual and only confirmed after human verification.
- Profile editing on the account page is not available in this milestone.

---

## Maintenance rule

When a screen label, route, or permission changes:

1. Update `shared/feature-verification.md` and `shared/terminology.md` if needed.
2. Update the affected AR and EN article together.
3. Re-capture any screenshot that shows the changed screen.
4. Note the change in `shared/qa-report.md`.

Do not mark a feature "documented" if only one language was updated.
