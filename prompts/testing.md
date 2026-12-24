# Testing and QA

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
TESTING AND QA
Review the current web app project now. Write TESTING-AUDIT.md in Thai.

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

Map each critical outcome to the assertion that could detect its failure. Include a feature × test level × asserted outcome table. Run relevant existing suites in isolation. Separate setup failures, regressions and missing assertions. Show first attempts even when retries pass.

QA01. REQUIREMENTS COVERAGE
- Map critical outcomes to unit, component, contract, integration, E2E and smoke suites.
- Identify journeys with many tests but no assertion on the final outcome.

QA02. ASSERTION STRENGTH
- Inspect predicates, expected values and failure messages.
- Explain which incorrect output would cause each selected assertion to fail.

QA03. MOCK BOUNDARIES
- Compare fixtures with current schemas and adapter behavior.
- Identify cases where the entire behavior under test is mocked away.

QA04. ISOLATION
- Check shared database state, time, locale, seed, ordering and cleanup.
- Rerun selected cases alone and in suite order where safe. Preserve intermittent failures.

QA05. EDGE CASES
- Map supported bounds, empty values, mixed Thai text, invalid input and recovery.
- Design a table for minimum, maximum and neighboring inputs with expected outcomes.

QA06. USER JOURNEYS
- Review navigation, accessibility, browser support, visual baselines and persistence.
- Trace a high-value E2E assertion through reload or durable state.

QA07. REGRESSION
- Connect prior incidents to reproducing tests and fixes.
- Compare historical failure evidence to current test scope without changing source.

QA08. CI EXECUTION
- Inspect filters, ignored failures, skips, retries, environment and artifacts. Compare discovered and executed test IDs across local suites and CI shards.
- List missing, skipped and retried critical cases. Preserve first-attempt failures. Matching totals alone leave case-level equivalence unverified.

QA09. TEST PLAN
- Rank gaps by impact, frequency and detectability.
- Specify the lowest useful test level, fixture, action, oracle and cleanup for each gap.

QA10. VISUAL AND SNAPSHOT QUALITY
- Compare representative visual regression tests and snapshots with the behavior they protect. Check baseline approval, unstable regions and a prior meaningful change.
- Identify broad exclusions, blanket updates or missing viewports that could hide failures. Do not update snapshots.

QA11. TEST DATA MANAGEMENT
- Trace fixture creation, ownership, versioning, isolation and cleanup across local and CI runs. Use only synthetic examples.
- Check repeatability under fixed seeds and clocks and whether stale data or shared state can change the result.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
