# API contracts

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
API CONTRACTS
Review the current web app project now. Write API-AUDIT.md in Thai.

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

Create an endpoint ledger with transport, version, method, path, audience, input, output, media type, status, error shape, client and owner. Compare documented examples with the local handler and consumer parser using normal, empty and invalid fixtures. Distinguish absent, null and empty fields. For async operations separate receipt from completion. For RPC and streams verify error and reconnect conventions. Show each mismatch by endpoint, field and affected consumer with a sanitized before/after example and migration steps for breaking changes.

API01. API ARCHITECTURE
- Map REST, RPC, GraphQL, WebSocket, SSE, webhooks and server actions, consumers, naming, boundaries, middleware and compatibility.
- Inspect applicable resolver loading, errors, reconnection, event order, message contracts and cleanup.

API02. HTTP SEMANTICS
- Review GET, POST, PUT, PATCH, DELETE, OPTIONS and HEAD, safe and idempotent behavior, media types, headers, caching, conditionals and redirects.
- Compare success, accepted, no content, validation, conflict, unavailable and error responses to documented HTTP semantics.

API03. REQUEST AND RESPONSE CONTRACTS
- Review schemas, naming, nullability, serialization, dates, decimals, envelopes, errors, metadata, size, duplication, transformations and model boundaries.
- Replay a local contract fixture through consumer parsing and compare field names, types and optional values.

API04. VERSIONING
- Inspect breaking changes, version policy, deprecation, migration, compatibility and communication.
- Compare a supported legacy fixture to the current contract and document whether explicit versioning would solve a real problem.

API05. PAGINATION AND SEARCH
- Check cursor and offset strategies, filters, limits, defaults, totals, sort keys, payload, empty pages and indexes. Use a fixed fixture with tied keys.
- Concatenate page IDs in returned order. Compare length, per-ID counts and sequence with an independently sorted reference using the documented tie-breaker. If tie order is unspecified, report the ambiguity and verify only guaranteed properties. A set comparison can hide duplicates.

API06. API DOCUMENTATION
- Compare OpenAPI, Swagger, GraphQL, collections, examples, errors, authentication guidance, pagination, webhooks and integration guides.
- Pair examples with actual handlers and existing contract tests. Flag stale documentation separately.

API07. ERROR HANDLING
- Trace exception taxonomy, validation, domain, database, external, network, unexpected, timeout and async failures, propagation, translation, logging and cleanup.
- Use a mocked failure to compare client error, recorded diagnostic and rollback state.

API08. VALIDATION
- Check body, query, route, required and optional fields, types, lengths, ranges, enums, dates, normalization, whitespace, Unicode, Thai, cross-field rules, files and provider responses.
- Compare UI, server, schema and database behavior on empty and boundary fixtures.

API09. ASYNC AND CONCURRENCY
- Review awaits, sequencing, bounded parallelism, cancellation, shared state, workers, queues, atomicity, locking, deadlocks, retries and idempotency.
- Test overlapping updates against shared synthetic state within one isolated environment. Check duplicate submissions, repeated callbacks and interrupted jobs. Count durable effects. Sequential replay alone cannot establish concurrency safety.

API10. DELIVERY
- Model retries, delays, duplicate and out-of-order events.
- Replay local mock events in two sequences and compare final effects.

API11. CONTRACT GOVERNANCE
- Map each supported consumer to schema version, compatibility window, change owner, approval record, deprecation notice and removal criteria.
- Compare existing contract results for the oldest supported consumer and the current version. Identify gaps in migration sequencing, sunset evidence and rollback support.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
