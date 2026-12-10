# Upload and share learning materials

> **Category:** Files
> **Who this is for:** Owner and assistants with learning materials permission
> **Last verified:** December 2026

## What you'll learn

- How to upload a worksheet or document.
- How to choose who can see it.
- Why downloads wait for a malware scan.
- How archived materials and recorded videos work.

## What this feature is

Learning materials is a shared library for worksheets and documents. You upload a file, give it a title, and choose an access scope: **Teacher only**, **Selected groups**, or **Selected students**. People in the scope can download it from their portal.

Uploads are disabled when private storage is not configured or malware scanning is not available. A file cannot be downloaded until its scan is clean.

Recorded video lessons work only when an external video provider is configured. Kashkol never shows simulated or fake videos.

## When to use it

- Share a worksheet with one group.
- Give a revision sheet to selected students.
- Keep an answer key visible to teachers only.
- Attach a recorded lesson when your video provider is ready.

## Before you start

- Permission to manage learning materials.
- A supported file: **PDF, PNG, JPG, DOCX, XLSX, or PPTX**, up to **25 MB**.
- A configured storage and scanning environment. If either is missing, the upload form explains why uploads are off.

## Step by step

### Upload a material

1. Open **Learning materials** from the sidebar.
2. Under **Upload a material**, enter the **Title**.
3. Optionally add a **Description**, **Subject**, and **Topic**.
4. Choose the **File**.
5. Under **Access**, choose **Teacher only**, **Selected groups**, or **Selected students**.
6. If you chose groups or students, pick them in **Selected groups** or **Selected students**.
7. Choose **Upload**.
8. Wait for the progress bar to finish.

### Review scan state

1. Find the material under **Materials**.
2. Read the scan label:
   - **Scan pending — downloads are blocked**
   - **Scanned and available**
   - **Blocked by the malware scan**
3. Use **Retry scan** if a scan did not finish.
4. Use **Download** only when the material is scanned and available.

### Organise the library

1. Use **Show active** or **Show archived** to switch lists.
2. Use **Rename** to change the title, then **Save**.
3. Use **Archive** to retire a material without deleting it.
4. Use **Restore** to bring an archived material back.
5. Use **Delete** only when you want to remove the material and its stored file.

### Recorded video lessons

1. Find **Recorded video lessons** on the same page.
2. If the page says **External video provider not configured**, video is not available in this environment. Nothing fake is shown.
3. When a provider is configured, enter the **Provider asset ID**, choose the **Publication state**, and choose **Attach video**.
4. Publish a lesson only after the provider reports it is **Ready for signed playback**.
5. Students and parents watch it from their portal while it is published.

## What you should see

- The new material appears under **Materials** with its access scope.
- **Workspace storage used** shows the current usage.
- A blocked file shows **Blocked by the malware scan** and cannot be downloaded.
- Archived materials move to **Archived materials**.
- The video section shows usage limits: video count, storage, monthly bandwidth, total duration, and playbacks. Unlimited video storage is not offered.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Uploading an unsupported type | The upload is rejected | Use PDF, PNG, JPG, DOCX, XLSX, or PPTX |
| Uploading a file over 25 MB | The upload is rejected | Compress or split the file |
| Choosing **Teacher only** by mistake | Students cannot see it | Change the access scope |
| Sharing before the scan finishes | Downloads are blocked | Wait for **Scanned and available** |
| Deleting to "hide" a file | The file and its stored copy are removed | Use **Archive** instead |
| Expecting video without a provider | The video section stays disabled | Configure a video provider first |

## Troubleshooting

- **"Private storage is not configured. Uploads are disabled."** Ask whoever runs this Kashkol instance to configure storage.
- **"ClamAV is not configured. Uploads are disabled until scanning is available."** Scanning must be available before uploads are allowed.
- **"The file is uploaded but not yet scanned, so it cannot be downloaded."** Use **Retry scan** and wait.
- **"This file type or content is not allowed."** Convert the file to a supported type.
- **"No external video provider is configured for this environment."** Video lessons are unavailable until a provider is set up.

## Related articles

- [Student portal](../portal/01-student-portal.md)
- [Parent portal](../portal/02-parent-portal.md)
- [File upload problems](../troubleshooting/03-file-upload-problems.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Materials library | `/en/app/files` | Active materials with access scope |
| 2 | Upload form | `/en/app/files` | Title, file, access scope |
| 3 | Scan state | `/en/app/files` | A material pending scan, then clean |
| 4 | Video section unconfigured | `/en/app/files` | Provider-not-configured notice |
