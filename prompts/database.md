# Database

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
DATABASE
Review the current web app project now. Write DATABASE-AUDIT.md in Thai.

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

Provide an ER diagram and an invariant × enforcement table. Map column types, optionality, ownership, cardinality, keys and deletion intent. Trace the lifecycle of an important relation, including historical reads.
Compare fresh and upgraded schemas using existing metadata only. Record engine, version, migration head and evidence source for each. Separate drift from pending migrations. If only ORM definitions or a different test engine are available, report model observations separately and mark target-engine verification Blocked.
Compare one real list query at two representative cardinalities using synthetic fixtures. Show query count, returned rows, planner choices and measured time where available. Keep estimated plan cost separate from measured duration. Never execute a write under an analysis command. Review rollback and restore records without applying changes.

DB01. DATABASE SCHEMA
- Inspect tables, names, column types, natural and surrogate keys, nulls, defaults, unique and check constraints, normalization, JSON, timestamps, currency, collation, zones and soft deletes.
- Diagram important entities and compare the engine-specific representation to lifecycle rules.

DB02. RELATIONSHIPS
- Map one-to-one, one-to-many, many-to-many, junction tables, enforcement, cascade, restrict, optional and composite relationships.
- Compare ORM, migrations and test schema for orphan prevention and intended deletion behavior.

DB03. QUERY PERFORMANCE
- Review query count, frequency, repetition, N+1, joins, selected columns, aggregations, sorts, filters, counts, batching, bulk operations and duration.
- Use representative synthetic data and read-only native plans. Interpret scans relative to cardinality. Separate estimated cost from measured duration. Never run a write query under an analysis command.

DB04. INDEXING
- Check primary, unique, reference and composite indexes, order, selectivity, overlap, usage, write overhead and storage.
- Tie each proposal to an actual query and plan, predicted benefit, cost and retest. Do not change indexes.

DB05. TRANSACTIONS
- Inspect ACID requirements, boundaries, commit, rollback, isolation, locks, duration, nesting, partial writes, deadlock retries and external side effects.
- Trace multi-write operations under simulated interruption. Consider compensation or outbox only where justified.

DB06. DATA INTEGRITY
- Identify referential, entity, domain and business invariants, duplicates, missing relations, invalid combinations, totals, timestamps, deletion and history.
- Compare synthetic records against independent expected results and map enforcement and reconciliation ownership.

DB07. MIGRATIONS
- Review naming, order, drift, reproducibility, compatibility in both directions, data preservation, changed defaults and constraints, large tables and release sequencing.
- Inspect fresh and upgrade test evidence plus recovery procedure. Do not rewrite applied history.

DB08. CONNECTIONS
- Inspect lifecycle, reuse, pool sizes, acquisition and query timeout, idle transactions, cleanup, shutdown, recovery, ORM and serverless behavior.
- For SQLite review persistent path, journal, busy timeout, foreign keys, writer contention and backups. For MySQL and PostgreSQL compare instance pools with limits and plans.

DB09. CACHING
- Map application, database, HTTP, distributed and local cache keys, expiry, invalidation, stale reads, hits, misses, memory, failure and owners.
- Compare reads after create, update, delete, status change, shared change and restart in disposable fixtures.

DB10. DISASTER RECOVERY
- Review schedule, retention, isolation, database, uploads, configuration, monitoring, restore validation, RPO, RTO, runbooks and incident ownership.
- Walk through accidental deletion, corruption, server loss, failed release, storage and configuration failure using drill evidence. Distinguish backup success from verified recovery.

DB11. ARCHIVING AND HISTORICAL READS
- Trace retention cutoffs, archive ownership and historical reads across schema versions. Compare archived and active totals at the boundary using synthetic records.
- Verify whether prior prices, status and timestamps can be reconstructed from versioned data. Review restoration evidence without changing the database.

DB12. IMPORT AND EXPORT
- Trace a synthetic round trip through supported formats, encodings, Thai text, dates, nulls, identifiers and monetary precision.
- Compare row counts, rejected rows, partial failure, retry and deduplication. Use existing isolated fixtures only. Never import into persistent stores.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
