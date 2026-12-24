# Architecture

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
ARCHITECTURE
Review the current web app project now. Write ARCHITECTURE-AUDIT.md in Thai.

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

Map dependency direction, owners, runtime and configuration boundaries. Include a dependency diagram and a change-impact table tracing one rule from entry point to persistence. Compare the cost of leaving it in place with a small refactor and document tradeoffs.

ARC01. SYSTEM CONTEXT
- Identify actors, systems, external dependencies and data owners.
- Diagram actual interactions and label inferred edges.

ARC02. MODULE GRAPH
- Describe public interfaces, import direction, internal layers and shared primitives.
- Trace two features and document cycles only with actual import paths.

ARC03. OWNERSHIP
- Find where domain rules and transactions begin and end.
- Compare alternate entry points for the same rule and record inconsistent outcomes.

ARC04. CHANGE SIMULATION
- Prefer a documented upcoming change. If unavailable, trace a recent representative change from accessible history. Otherwise label a hypothetical scenario explicitly.
- Cite affected modules, schema, tests, import edges and compatibility obligations without editing files. Keep estimates separate from observed edits.

ARC05. BOUNDARIES
- Review serializable contracts, client/server execution and background jobs.
- Trace an unavailable dependency to its failure domain and recovery boundary.

ARC06. DEPLOYMENT MODEL
- Compare process topology with state ownership and persistence.
- Walk through a second instance or restart as a documented scenario.

ARC07. MAINTAINABILITY
- Evaluate DRY, SOLID, KISS and YAGNI through concrete developer effort.
- Contrast maintenance cost of current code, small extraction and structural rewrite.

ARC08. DECISION RECORD
- Compare implementation with ADRs, tests and onboarding instructions.
- Draft a decision with context, alternatives, tradeoffs, migration sequence and reversal point.

ARC09. TECHNICAL DEBT AND PORTABILITY
- Tie technical debt to observed change effort, incidents or maintenance burden. Identify provider-specific APIs, data formats and operational dependencies that limit portability.
- Compare staying, extracting a boundary and migrating. Include data transfer, compatibility, downtime, retraining and reversal costs. Label assumptions and avoid unsupported estimates.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
