# File upload problems

> **Category:** Troubleshooting
> **Who this is for:** All staff, and students submitting homework
> **Last verified:** December 2026

## What you'll learn

- Why uploads can be disabled.
- Which file types and sizes are allowed.
- Why a download waits for a scan.
- How homework and form uploads differ.

## What this feature is

Kashkol accepts **PDF, PNG, JPG, DOCX, XLSX, and PPTX** files up to **25 MB**. Uploads require configured private storage and malware scanning. A file cannot be downloaded until the scan is clean.

This is deliberate. The app never pretends a file is available when it is not.

## When to use it

- An upload button is disabled.
- A file is rejected.
- A download is blocked.
- A homework or form attachment fails.

## Before you start

- The file type and size.
- Whether you are uploading a learning material, homework submission, or form answer.
- Confirmation that storage and scanning are configured for this environment.

## Step by step

### Check the file

1. Confirm the extension is one of **PDF, PNG, JPG, DOCX, XLSX, PPTX**.
2. Confirm the file is larger than 0 bytes and no larger than **25 MB**.
3. Rename or convert the file if needed.
4. Try the upload again.

### Check the environment

1. If you see **Private storage is not configured. Uploads are disabled.**, storage is missing.
2. If you see **ClamAV is not configured. Uploads are disabled until scanning is available.**, scanning is missing.
3. In both cases, ask whoever runs this Kashkol instance. Retrying will not help until it is configured.

### Handle scan states

1. **Scan pending — downloads are blocked** means the file is uploaded but not scanned yet.
2. Choose **Retry scan** if available.
3. **Scanned and available** means the download is allowed.
4. **Blocked by the malware scan** means the file cannot be used. Upload a clean file.

### Homework and form limits

1. A homework submission can hold at most **5 files**, **25 MB** each.
2. A form file upload follows the form's own configuration.
3. Remove extra files or compress large ones before submitting.

## What you should see

- Rejected files show a clear reason, not a silent failure.
- A pending scan blocks download until it finishes.
- A blocked file stays blocked.
- The learning materials page shows **Workspace storage used**.
- Recorded video is separate and needs an external provider.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Uploading a ZIP or video as a material | The type is rejected | Use a supported document type |
| Uploading a 40 MB scan | The size is rejected | Compress or split it |
| Downloading before the scan finishes | The download is blocked | Wait or retry the scan |
| Submitting 6 homework files | The submission is rejected | Keep at most 5 |
| Retrying while storage is unconfigured | It keeps failing | Ask the operator to configure storage |
| Expecting video without a provider | The video section stays disabled | Configure a provider first |

## Troubleshooting

- **"This file type or content is not allowed."** Convert to a supported type.
- **"The file must be larger than 0 and no larger than 25 MB."** Resize the file.
- **"The file is uploaded but not yet scanned, so it cannot be downloaded."** Retry the scan.
- **"The file was blocked by the malware scan."** Upload a clean copy.
- **"A submission can hold at most 5 files."** Remove extras.
- **"No external video provider is configured for this environment."** Video playback is unavailable.

## Related articles

- [Upload and share learning materials](../files/01-upload-and-share-learning-materials.md)
- [Student portal](../portal/01-student-portal.md)
- [Forms overview and editor](../forms/01-forms-overview.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Upload disabled | `/en/app/files` | Storage or scan unavailable notice |
| 2 | Scan pending | `/en/app/files` | Pending scan label |
| 3 | Homework file limit | `/en/portal/student` | Attachment control and helper text |
