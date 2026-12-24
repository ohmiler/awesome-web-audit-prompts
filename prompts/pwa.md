# PWA and offline

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
PWA AND OFFLINE
Review the current web app project now. Write PWA-AUDIT.md in Thai.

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

Establish the promised installation, caching and offline behavior by browser and platform. Use disposable local browser profiles, an isolated origin and synthetic data. Never change a user's service workers, cache or storage. Produce a browser × installed version × connectivity × task × cached version × sync result table.

PWA01. MANIFEST AND INSTALLATION
- Compare manifest identity, start URL, scope, icons, name, display mode and theme with intended installation behavior.
- Record actual browser, OS and install or launch evidence. Distinguish manifest validity, observed installability, standalone launch and unsupported platforms.

PWA02. SERVICE WORKER LIFECYCLE
- Trace registration, scope, first visit, controlled reload, installing, waiting, activation and cleanup in a disposable profile.
- Compare clients on different versions and a failed worker update. Record actual controlling worker and cache names where observable.

PWA03. CACHE STRATEGY
- Map navigation, app shell, versioned assets, API data and media to freshness rules, cache keys, storage limits and fallback.
- Compare cold, warm, expired and unavailable cache states. Check for stale or mixed-version UI and distinguish cached values from confirmed server state.

PWA04. OFFLINE TASKS
- Compare first visit offline, repeat visit offline, interruption during a form and a route without cached content.
- Record preserved input, error feedback and recovery after reconnect. Distinguish pending operations from completed writes.

PWA05. BACKGROUND SYNC
- Trace queued edits, reconnect, retry, cancellation and conflicting revisions through supported sync or manual fallback.
- Replay one synthetic operation after a lost response. Count persisted effects, remaining queue items and duplicate work across two local tabs.

PWA06. UPDATES AND ROLLBACK
- With existing local version fixtures compare old and new builds across an open tab, a fresh launch, deferred notification and reload.
- Check update messaging, unsaved data, offline compatibility and recovery when an asset is missing. Mark unavailable version pairs Blocked. Never deploy.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
