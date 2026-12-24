# File and media management

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
FILE AND MEDIA MANAGEMENT
Review the current web app project now. Write FILE-MEDIA-AUDIT.md in Thai.

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. Judge security only by reading source and approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

Inspect commands and scripts before running them. Use the project's existing tools with synthetic fixtures and mocked external effects in isolation. Run tools that write files only in a disposable copy. When isolation or tooling is unavailable, continue independent source or document checks and mark the affected runtime cases Blocked.

Persist only the named Markdown report by default. Choose an unused suffix if it exists. Inspect temporary evidence in disposable storage and describe it inline. Only if the user specifies an artifact folder, save sanitized evidence there under a new run ID. Link only retained files. Never overwrite earlier reports or evidence.

SCOPE AND EVIDENCE
Record revision, local changes, environment, stack, intended users, critical outcomes and applicable requirements. Cite conflicts and assumptions. Implementation alone cannot establish intent. Prioritize by consequence. State any sampling rule, exclusions and work still unscoped.
Map applicable topics to cases before execution. Assign each distinct case a stable Case ID, topic IDs, requirement source, expected result and required method. Record later additions. Pair a normal case with a boundary or recovery case where relevant. For documentary evidence check scope, effective dates, revision and audience.

Use one evidence ledger. Reference it from specialist tables.
Case ID | Topic IDs | Requirement | Method and fixture | Expected | Actual | Status and reason | Evidence IDs
- Pass requires direct supporting evidence. Fail requires direct contradictory evidence. Source inspection cannot prove a runtime pass. Mocks establish only the simulated boundary.
- Blocked means a prerequisite, decision or adequate evidence is missing. Not tested means applicable work was skipped. N/A requires a specific reason the case does not apply.
- Cite redacted file and line, record, measurement or test references. For executed commands include exit results. Separate setup errors from failed assertions, proposals from executed checks and hypotheses from observations. Never invent evidence.

Map upload, processing, storage, delivery, replacement, archival and disposal. Use small synthetic files, disposable storage and local adapters only. Report logical file ID × version × object × derivatives × references × lifecycle state × evidence. Never change existing assets.

MEDIA01. SUPPORTED INPUTS
- Compare documented file types, size, dimensions, duration, item counts and quota with UI, server and storage contracts.
- Use small supported examples, an empty selection and simulated boundary metadata. Distinguish a mocked limit response from an actual transfer.

MEDIA02. UPLOAD AND RETRY
- Trace selection, progress, cancellation, interruption, retry, completion and refresh. Compare local and durable status.
- Simulate a lost acknowledgement after a completed write. Count stored objects, metadata rows, queued jobs and quota charged.

MEDIA03. TRANSFORMATION
- Map image optimization, orientation, thumbnails, video processing, playback variants, captions and fallback behavior.
- Compare dimensions, aspect ratio, quality, byte size and readiness before and after a synthetic processing failure and retry.

MEDIA04. DELIVERY AND REPLACEMENT
- Verify preview and download names, content type, expected bytes, partial delivery where supported and user feedback on interruption.
- Replace a local synthetic file. Compare references, cache version, rendered asset and downloads from an existing and a fresh client.

MEDIA05. RETENTION AND ORPHANS
- Compare object and metadata inventories in an isolated fixture. Distinguish pending uploads, shared references, retained revisions and orphan candidates.
- Trace documented deletion and expiration through derivatives and caches. Review backup and restore records without deleting or restoring live files.

MEDIA06. QUOTA AND COST
- Reconcile originals, derived assets, failed uploads, retained copies and transfer volumes against storage accounting.
- Compare quota warnings and recovery with the documented plan. Estimate costs only from supported usage and pricing for the same period.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
