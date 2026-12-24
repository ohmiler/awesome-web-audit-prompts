# Integration

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
INTEGRATION
Review the current web app project now. Write INTEGRATION-AUDIT.md in Thai.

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

Produce a sequence diagram with evidence at each boundary from UI through API, storage, cache, workers and provider mocks. Track one business operation ID separately from delivery or attempt IDs. For a delayed acknowledgement and retry, show received, committed, emitted and rendered outcomes per attempt. Identify the first divergent boundary or where evidence ends. Distinguish mock results from approved sandbox records.

INT01. BOUNDARY MAP
- Identify producer, consumer, owner, protocol and version at each hop.
- Correlate the synthetic user action with each delivery attempt, durable state and rendered result. Record missing links without guessing them.

INT02. CONTRACT FIDELITY
- Check names, types, nulls, time zones, money and status mappings.
- Compare mock fixture to documented provider example and consumer parser.

INT03. IDENTITY LIFECYCLE
- Use existing approved sandbox results for identity handoff and expiry.
- Document which identity mapping and session outcomes were actually covered.

INT04. PERSISTENCE
- Compare UI success, response, transaction, worker and fresh read.
- Reload with a fresh local client and compare record IDs and counts.

INT05. DELIVERY
- Model retries, delays, duplicate and out-of-order events.
- Replay local mock events in two sequences and compare final effects.

INT06. CACHE
- Map update, invalidation, refresh and stale fallback.
- Compare cold read, warm read and immediate read after a synthetic update.

INT07. PARTIAL FAILURE
- Identify irreversible steps and recovery responsibilities.
- Simulate a timeout after acceptance. Check whether retry repeats a logical operation.

INT08. THIRD PARTIES
- Review payment, email, storage and analytics adapters that exist.
- Separate stub behavior, sandbox evidence and unverified external behavior.

INT09. RECOVERY
- Document retry ownership across application, job runner and provider.
- Trace one failed fixture through reconciliation and user-visible recovery.

INT10. PROVIDER VERSION PARITY
- Compare the pinned adapter, documented provider version, mock schema, approved sandbox results and dated production behavior records where available.
- List differences in event versions, timing, quotas and supported features. Use approved fixtures for compatibility checks and keep unverified production behavior explicit.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
