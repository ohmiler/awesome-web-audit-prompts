# Backend

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
BACKEND
Review the current web app project now. Write BACKEND-AUDIT.md in Thai.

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

SCORING RULES v3
Score only the weighted domains below. Before testing, list distinct cases for every applicable category and assign each case to one primary category within that domain. Keep this allocation fixed and disclose any revision. Exclude only justified N/A cases. Keep pending cases visible. For each applicable category, divide its weight equally among its applicable cases. Pass earns the case share, Fail earns zero and cites a Finding ID. Blocked and Not tested are unscored. Never deduct again for the same case, repeated observation or duplicate finding.
Show earned points, evaluated maximum (shares of Pass and Fail), applicable maximum (including unknown shares) and case coverage separately. Round only totals to one decimal. A 10-point category with one Pass, one Fail and two Blocked earns 2.5 out of 5 evaluated, with 10 applicable. If a relevant category has no case plan, withhold the domain score. Show N/A only if nothing applies. Never scale a partial score to 100. Compare only matching rubrics, scope and case allocations. Scores cannot override blockers.

Inventory runtimes, entry points, middleware, services, data owners, workers, schedulers, queues, providers and deployment boundaries. Trace critical workflows from request through validation, domain decisions, transaction, cache, external effects, response and recovery. Include a request × persisted state × recovery table. Draw diagrams where useful and mark inferred edges.
Use existing isolated unit, integration, contract, E2E, lint, type and build checks as applicable. Prioritize one success, validation failure, dependency timeout and duplicate operation. Include relevant Thai, Unicode, precision, optional field, calendar, leap year, time zone and scheduled activation boundaries.
For the highest-impact write, distinguish failure before commit from a lost response after commit. Compare fresh reads, queued jobs and durable effect counts before and after a retry using existing isolated fixtures. Identify the last observed boundary and any simulated part.

Backend weights (100). Architecture 10 (BE01–03), code quality 10 (BE04–09), business correctness 15 (BE10–12), API 10 (BE13–18), database integrity 15 (BE19–26), defensive evidence 10 (BE27–31), performance and scalability 10 (BE32–35), resilience and monitoring 10 (BE36–37,41), tests 5 (BE38), deployment and recovery 5 (BE39–40).

BE01. SYSTEM ARCHITECTURE
- Map architectural style, layers, boundaries, ownership, dependencies, request flow, shared infrastructure, communication, failure domains and operational complexity.
- Compare actual dependencies with intended monolith, modular, layered, ports-and-adapters, event or service model. Justify changes through observed costs.

BE02. SEPARATION OF CONCERNS
- Check routes, handlers, controllers, services, repositories, domain models, middleware, validators, serializers, adapters and workers.
- Follow a rule across modules and identify competing sources of truth, circular dependencies or unrelated responsibilities.

BE03. PROJECT STRUCTURE
- Inspect directory and module naming, feature grouping, config, shared code, tests, public surfaces, imports, barrel exports and unused modules.
- Trace how a new contributor locates, changes, tests and diagnoses a feature.

BE04. DEPENDENCIES
- Review runtime versus development dependencies, duplicates, use, lock consistency, compatibility, deprecation, maintenance, reproducibility and existing reports.
- Compare manifest, imports and locked versions. Explain migration costs without upgrading packages.

BE05. CONFIGURATION
- Check required, optional and default values, flags, startup checks, environment separation, documentation and ownership.
- Compare redacted templates with startup validation and existing missing-setting tests. Never print actual secrets.

BE06. MAINTAINABILITY
- Evaluate change isolation, extensibility, abstractions, debt, rule centralization, testability, debugging, onboarding and cost.
- Map files touched by a small requirement change and justify simplification against framework conventions.

BE07. CODE QUALITY
- Review naming, function and class scope, duplication, dead code, documentation, nesting, conditionals, early returns, constants, transformations, repeated queries, formatting and lint.
- Apply DRY, KISS, YAGNI and SOLID only where they explain a concrete correctness or maintenance issue.

BE08. TYPE SAFETY
- Inspect signatures, returns, optional values, casts, conversions, generics, contracts, runtime validation, dates, decimals, enums and storage mapping.
- Check strictness, any, undefined and assertions in TypeScript or equivalent runtime guarantees in dynamic languages. Trace a nullable field end to end.

BE09. ERROR HANDLING
- Trace exception taxonomy, validation, domain, database, external, network, unexpected, timeout and async failures, propagation, translation, logging and cleanup.
- Use a mocked failure to compare client error, recorded diagnostic and rollback state.

BE10. BUSINESS LOGIC
- Map registration, activation, orders, payments, inventory, subscriptions, enrollment, discounts, refunds, publishing and deletion where present.
- For each flow compare preconditions, invariants, transitions, rounding, dates, duplicates, retries, partial completion, cancellation, recovery and audit trail to requirements.

BE11. VALIDATION
- Check body, query, route, required and optional fields, types, lengths, ranges, enums, dates, normalization, whitespace, Unicode, Thai, cross-field rules, files and provider responses.
- Compare UI, server, schema and database behavior on empty and boundary fixtures.

BE12. ASYNC AND CONCURRENCY
- Review awaits, sequencing, bounded parallelism, cancellation, shared state, workers, queues, atomicity, locking, deadlocks, retries and idempotency.
- Test overlapping updates against shared synthetic state within one isolated environment. Check duplicate submissions, repeated callbacks and interrupted jobs. Count durable effects. Sequential replay alone cannot establish concurrency safety.

BE13. API ARCHITECTURE
- Map REST, RPC, GraphQL, WebSocket, SSE, webhooks and server actions, consumers, naming, boundaries, middleware and compatibility.
- Inspect applicable resolver loading, errors, reconnection, event order, message contracts and cleanup.

BE14. HTTP SEMANTICS
- Review GET, POST, PUT, PATCH, DELETE, OPTIONS and HEAD, safe and idempotent behavior, media types, headers, caching, conditionals and redirects.
- Compare success, accepted, no content, validation, conflict, unavailable and error responses to documented HTTP semantics.

BE15. REQUEST AND RESPONSE CONTRACTS
- Review schemas, naming, nullability, serialization, dates, decimals, envelopes, errors, metadata, size, duplication, transformations and model boundaries.
- Replay a local contract fixture through consumer parsing and compare field names, types and optional values.

BE16. VERSIONING
- Inspect breaking changes, version policy, deprecation, migration, compatibility and communication.
- Compare a supported legacy fixture to the current contract and document whether explicit versioning would solve a real problem.

BE17. PAGINATION AND SEARCH
- Check cursor and offset strategies, filters, limits, defaults, totals, sort keys, payload, empty pages and indexes. Use a fixed fixture with tied keys.
- Concatenate page IDs in returned order. Compare length, per-ID counts and sequence with an independently sorted reference using the documented tie-breaker. If tie order is unspecified, report the ambiguity and verify only guaranteed properties. A set comparison can hide duplicates.

BE18. API DOCUMENTATION
- Compare OpenAPI, Swagger, GraphQL, collections, examples, errors, authentication guidance, pagination, webhooks and integration guides.
- Pair examples with actual handlers and existing contract tests. Flag stale documentation separately.

BE19. DATABASE SCHEMA
- Inspect tables, names, column types, natural and surrogate keys, nulls, defaults, unique and check constraints, normalization, JSON, timestamps, currency, collation, zones and soft deletes.
- Diagram important entities and compare the engine-specific representation to lifecycle rules.

BE20. RELATIONSHIPS
- Map one-to-one, one-to-many, many-to-many, junction tables, enforcement, cascade, restrict, optional and composite relationships.
- Compare ORM, migrations and test schema for orphan prevention and intended deletion behavior.

BE21. QUERY PERFORMANCE
- Review query count, frequency, repetition, N+1, joins, selected columns, aggregations, sorts, filters, counts, batching, bulk operations and duration.
- Use representative synthetic data and read-only native plans. Interpret scans relative to cardinality. Separate estimated cost from measured duration. Never run a write query under an analysis command.

BE22. INDEXING
- Check primary, unique, reference and composite indexes, order, selectivity, overlap, usage, write overhead and storage.
- Tie each proposal to an actual query and plan, predicted benefit, cost and retest. Do not change indexes.

BE23. TRANSACTIONS
- Inspect ACID requirements, boundaries, commit, rollback, isolation, locks, duration, nesting, partial writes, deadlock retries and external side effects.
- Trace multi-write operations under simulated interruption. Consider compensation or outbox only where justified.

BE24. DATA INTEGRITY
- Identify referential, entity, domain and business invariants, duplicates, missing relations, invalid combinations, totals, timestamps, deletion and history.
- Compare synthetic records against independent expected results and map enforcement and reconciliation ownership.

BE25. MIGRATIONS
- Review naming, order, drift, reproducibility, compatibility in both directions, data preservation, changed defaults and constraints, large tables and release sequencing.
- Inspect fresh and upgrade test evidence plus recovery procedure. Do not rewrite applied history.

BE26. CONNECTIONS
- Inspect lifecycle, reuse, pool sizes, acquisition and query timeout, idle transactions, cleanup, shutdown, recovery, ORM and serverless behavior.
- For SQLite review persistent path, journal, busy timeout, foreign keys, writer contention and backups. For MySQL and PostgreSQL compare instance pools with limits and plans.

BE27. AUTHENTICATION
- Map documented provider, registration, login, logout, session expiration, recovery, email verification, passwords, MFA, library maintenance and audit events.
- Review approved lifecycle test evidence and record what it establishes.

BE28. AUTHORIZATION
- Map roles, permissions, ownership, administrative responsibilities, server policies and policy maintenance.
- Build a role matrix from requirements and match existing approved test results to stated rules.

BE29. SECURE CODING
- Review standards for validation, parameterization, serialization, framework protections, request sizes, file handling, transport, dependency upkeep, errors, throttling and development lifecycle.
- Use approved assessment reports and document responsibility and evidence age.

BE30. SECRETS MANAGEMENT
- Review policies for storage, injection, separation, rotation, CI secrets, access ownership, lifecycle, redaction and existing scanner reports.
- Use templates and redacted records only. Flag missing process evidence.

BE31. DATA PRIVACY
- Inventory categories, purpose, minimization, retention, deletion, export, logs, backups, sharing, analytics, masking, consent and ownership.
- Trace synthetic data through its lifecycle and refer legal decisions to the responsible reviewer.

BE32. RUNTIME PERFORMANCE
- Record available latency, throughput, failures, CPU, memory, query and service time, serialization, startup, jobs and blocking operations. Use bounded local runs only. Report raw timings for small samples. Give p95 or p99 only with justified sample size, method and representative workload.
- Record hardware, build, runtime, dataset, duration, concurrency and warmup. Separate cold and warm runs. For Node inspect event loop, workers, streams, promises and GC. Avoid unsupported extrapolation.

BE33. CACHING
- Map application, database, HTTP, distributed and local cache keys, expiry, invalidation, stale reads, hits, misses, memory, failure and owners.
- Compare reads after create, update, delete, status change, shared change and restart in disposable fixtures.

BE34. SCALABILITY
- Evaluate vertical and horizontal limits, statelessness, sessions, filesystem, storage growth, queues, distribution, connections, provider limits and multi-instance assumptions.
- Model user, dataset, request and job growth separately. Label hypotheses. Avoid unjustified Redis, microservices, Kubernetes or database replacements.

BE35. RESOURCES
- Review allocation, memory growth, files, connections, temporary storage, timers, listeners, tasks, workers, streams, process lifecycle and shutdown.
- Compare resource counts after success, failure, cancellation, timeout and shutdown. Separate retention from measured leaks.

BE36. RESILIENCE
- Inspect failure isolation, timeout, backoff, retry budgets, idempotency, degradation, fallback, circuit breakers, queue recovery, dead letters, restart, liveness and readiness.
- Mock delayed and failed dependencies, duplicate delivery and interrupted jobs. Compare recovered business state with initial intent.

BE37. OBSERVABILITY
- Examine levels, structured events, request and correlation IDs, traces, error and business logs, durations, database, APIs, jobs, metrics, infrastructure, retention, rotation, alerts and dashboards.
- Reconstruct what failed, when, where, duration, affected scope and recovery from sanitized evidence.

BE38. TESTING
- Review unit, integration, API, E2E, contract, database, migration, rule, regression, concurrency, failure and worker tests, mocks, fixtures, isolation, runtime, coverage, flakiness and CI.
- Map assertions to critical outcomes. Flag untested behavior even with high coverage.

BE39. DEPLOYMENT
- Review reproducible builds, dependencies, environment, pipeline, checks, migration sequence, startup, stop, proxy, containers, rollback and persistence.
- For VPS review Ubuntu services, Nginx, PM2, Compose, logs and storage. For serverless review limits, cold starts, ephemeral files, connections and background tasks.

BE40. DISASTER RECOVERY
- Review schedule, retention, isolation, database, uploads, configuration, monitoring, restore validation, RPO, RTO, runbooks and incident ownership.
- Walk through accidental deletion, corruption, server loss, failed release, storage and configuration failure using drill evidence. Distinguish backup success from verified recovery.

BE41. GRACEFUL SHUTDOWN AND LONG-RUNNING JOBS
- Map request drain, worker stop, checkpoint, lease expiry, resource limits and shutdown deadlines. Inspect configured CPU, memory, execution time and queue limits.
- Use existing isolated interruption fixtures or drill records to follow a long-running job through cancellation and resumption. Compare final counts, released resources and unfinished work. Do not stop running services.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
