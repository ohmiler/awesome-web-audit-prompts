# Full web app audit

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
FULL WEB APP AUDIT
Review the current web app project now. Write WEB-AUDIT.md in Thai.

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. Judge security only by reading source and approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

Inspect commands and scripts before running them. Use the project's existing tools with synthetic fixtures and mocked external effects in isolation. Run tools that write files only in a disposable copy. When isolation or tooling is unavailable, continue independent source or document checks and mark the affected runtime cases Blocked.

Persist only the named Markdown report by default. Choose an unused suffix if it exists. Inspect temporary evidence in disposable storage and describe it inline. Only if the user specifies an artifact folder, save sanitized evidence there under a new run ID. Link only retained files. Never overwrite earlier reports or evidence.

PROJECT DISCOVERY
Before choosing tests, identify the product type, release stage, target version, intended users, roles, supported devices, locales and business promises. Use available requirements, route and navigation definitions, forms, APIs, data models, workers, integrations, flags and test inventories. Compare promised features with reachable entry points, including admin tools, background jobs and recovery paths. Keep promised but missing features visible. Mark unknown scope explicitly.
Choose priorities from the actual product. For landing pages follow conversion and attribution. For e-commerce trace payment, stock and refund. For SaaS trace subscription, tenant lifecycle and usage. For learning platforms follow enrollment to access, progress and certification. For dashboards reconcile filters, totals and exports. For CMSs trace publishing to discovery. For bookings check time zones and overlapping reservations. For community products trace posting, reporting and moderation. For Thai stores trace PromptPay, slip checks and tax documents where used. For marketplaces trace payouts, commissions and disputes. For AI products evaluate task quality, cost and fallback. Combine profiles as needed.

COVERAGE MATRIX
Create this table before execution and update it in the final report.
Feature ID | Feature or journey | Role and entry point | Priority and rationale | Module and topic IDs | Required Case IDs | Status | Evidence or gap
Use Critical, High, Medium or Low according to user impact. Map each discovered feature to at least one case, or record why a case cannot yet be specified. Include an explicit row for every unmapped or untested critical feature. Keep this inventory separate from case counts.
Triage all 26 modules. List the selected modules and give a reason for every other module. Always select the security code review when the product has server code, accounts, payments or stored user data. Use N/A only for a documented non-applicable capability. Missing tools or evidence mean Blocked. Time limits or a user exclusion mean Not tested for applicable work. Do not infer absence from an empty search. Run only applicable checks in priority order. Start with the highest-impact end-to-end journey and cover the relevant UI, contract, service, storage, side effects and recovery.
Report feature coverage as fully evaluated applicable features / all discovered applicable features, with counts by priority. Show N/A for an empty denominator. Give the numerator, denominator and remaining Feature IDs. A feature is fully evaluated only when all required cases have Pass or Fail results and no known scope gap remains. Report failed features separately. Never infer whole-product coverage from a sample or high case coverage.

MODULE INDEX
FE = Frontend
BE = Backend
DB = Database
SEC = Security controls
SCR = Security code review
API = API contracts
ARC = Architecture
BL = Business logic
PERF = Performance
QA = Testing and QA
INT = Integration
OPS = DevOps
REL = Reliability and observability
SEARCH = Technical SEO
ACC = Accessibility
PRIV = Privacy
AI = Feature verification (AI-generated code)
AN = Analytics and tracking
LOC = Internationalization and localization
MEDIA = File and media management
MSG = Email and notifications
PWA = PWA and offline
ML = AI-powered features
COST = Infrastructure cost
POST = Post-deployment verification
PROD = Production readiness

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

FULL AUDIT
The module catalog below supplies instructions for this single report. Resolve arrows by reading the referenced topic in this prompt, even if its parent module is skipped. Apply the instructions in the selected context without automatically adding that parent to scope.
Reuse a Case ID and evidence only if requirement, scope, revision, local changes, environment, fixture, method and expected result match. Otherwise create a separate case. Keep frontend and backend scores separate. Security controls, post-deployment and cost reviews use supplied approved records only. The security code review reads project source. Never run live checks.
After each selected module, update a progress table in the same report with completed topics, evidence IDs, pending cases, blockers and the next step. If interrupted, mark coverage partial and list untouched modules. On resuming from a specified report, revalidate the baseline and reuse only matching evidence. Keep the prior report intact.
Evaluate applicable release gates last. A post-deployment observation concerns an existing release. A readiness verdict concerns a proposed release. Keep them distinct. If no release assessment is applicable, lead with an audit conclusion and omit the release verdict. If release readiness is requested but the candidate, mandatory evidence or critical coverage is missing, apply the decision rules below with that gap explicit.

MODULE 1 — FE — FRONTEND
Inventory routes, templates, layouts, overlays, integrations and critical journeys. Produce a route × viewport × state table with outcomes and evidence IDs. Preserve intentional style and separate subjective polish from observed defects.

Basic (default). Inspect one representative route per template at 375, 768 and 1440 CSS px, including a page beyond the homepage where available. Complete the critical journey by keyboard and touch emulation using long Thai text. Check 200% resizing, loading, empty, error and retry states. Inspect full-page and viewport captures, computed styles, console errors, failed requests, layout shifts, focus and scroll.
Extended. Expand for supported targets, high-risk breakpoints, observed failures or an explicit request. Select from 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440 and intermediate widths. Include relevant orientations, browsers, reduced motion, dark mode, high contrast, slow network, offline, limited devices, multiple tabs and interrupted transitions. Distinguish emulation from physical devices. Record exact combinations tested and gaps.

Frontend weights (100). Visual hierarchy and composition 15 (FE01,02,07,08), typography and spacing 10 (FE03,05), UX and navigation 10 (FE09–11,13,14), responsive and visual regression 10 (FE15,18,26), accessibility 10 (FE04,16), functional behavior 10 (FE12,19), performance 10 (FE20), code and architecture 10 (FE21,22), design system 5 (FE06,23), motion 5 (FE17), SEO and reliability 5 (FE24,25).

FE01. VISUAL HIERARCHY
- Identify primary and secondary focal points, reading order, weight, heading levels, competing distractions, CTA prominence and scannability above the fold.
- Inspect the first viewport before scrolling. Record what users can infer about product, value and next action without opening navigation.

FE02. LAYOUT AND COMPOSITION
- Check grid, container widths, columns, grouping, optical alignment, visual balance, density, vertical and horizontal rhythm, negative space, asymmetry, full bleed and transitions.
- Overlay measured edges for adjacent sections at compact and wide widths. Distinguish deliberate composition from unintended drift.

FE03. TYPOGRAPHY
- Inspect family pairing, loading, fallback, weight, modular scale, line height, tracking, kerning, paragraph spacing, measure, wrapping, alignment, truncation, fluid scaling and orphan words.
- Compare fallback and loaded fonts with long Thai headings, tone marks and mixed-language baselines at small sizes. Check clipping and line breaking.

FE04. COLOR SYSTEM
- Map primary, secondary, accent, neutral and semantic colors to text, backgrounds, surfaces, borders, gradients, saturation, distribution and dark mode.
- Measure foreground contrast against the actual composited background in default and interactive states. Check independent cues for color meanings.

FE05. SPACING AND ALIGNMENT
- Compare scale, margins, padding, gaps, section breaks, form rows, gutters, icon spacing, button padding, baseline and responsive alignment.
- Measure equivalent instances and identify the exact rule causing inconsistent spacing or crowding.

FE06. VISUAL CONSISTENCY
- Compare buttons, inputs, cards, menus, dialogs, tables, badges, icons, illustration, borders, radii, shadows, surfaces, typography, states and motion.
- Match two equivalent controls across routes and distinguish intentional variants from unintended divergence.

FE07. ART DIRECTION AND ORIGINALITY
- Assess identity, audience, positioning, emotional tone, originality, storytelling, diversity, coherence and polish.
- Review repeated hero compositions, three-column grids, bento layouts, pills, blobs, glows, gradients, glass effects and generic copy only where they weaken the intended outcome.

FE08. ASSETS AND ICONOGRAPHY
- Inspect relevance, resolution, compression, aspect ratio, crop, positioning, srcset, photography, illustration, strokes, icon alignment, SVG rendering, logo placement, broken URLs and licensing records.
- Use local or recorded network responses and rendered sizes under high pixel density. Separate missing attribution evidence from licensing conclusions.

FE09. INFORMATION ARCHITECTURE
- Map grouping, priority, duplication, progressive disclosure, discoverability and cognitive load.
- Trace the shortest supported route to a key task from a deep link and note confusing choices.

FE10. NAVIGATION AND FLOW
- Trace primary and secondary menus, breadcrumbs, active state, external links, history, deep links, redirects, route transitions, scroll restoration and account journeys.
- Refresh mid-flow, go back and resume. Verify context, state and recovery from dead ends.

FE11. INTERACTION DESIGN
- Examine hover, press, focus, touch, cursor, affordances, discoverability, dragging, menus, dialogs, forms, immediate and delayed feedback, undo and recovery.
- Complete interactions by pointer and keyboard. Check touch alternatives and feedback during delayed responses.

FE12. UI STATES
- Cover default, hover, active, focus-visible, disabled, selected, checked, expanded, collapsed, loading, empty, success, warning, error, invalid, offline, read-only, permission denied, partial, failure, timeout and retry.
- Use isolated fixture states and verify transitions back to usable content without stale errors or duplicate actions.

FE13. CONTENT AND MICROCOPY
- Review headlines, product descriptions, supporting text, labels, placeholders, help, validation, confirmations, errors, terminology, translation, grammar, jargon and unsupported claims.
- Trigger a correctable mistake and verify the user can identify what happened, what was retained and how to continue.

FE14. CONVERSION AND CTA
- Review value proposition, action hierarchy, wording, placement, trust signals, social proof, benefits, pricing, forms, friction, registration, purchase and final actions.
- Trace all steps to the last safe confirmation. Label conversion hypotheses separately and identify misleading patterns.

FE15. RESPONSIVE DESIGN
- Check mobile-first rules, containers, breakpoints, text, navigation, sidebars, tables, forms, modals, overflow, wrapping, overlaps, touch targets, sticky positioning, safe areas, dynamic height, virtual keyboards and ultra-wide layouts.
- Sweep intermediate widths and locate the element causing overflow. Avoid masking the problem with global overflow rules.

FE16. ACCESSIBILITY
- Target WCAG 2.2 AA. Review landmarks, headings, names, alt text, labels, descriptions, ARIA, skip links, captions, transcripts, contrast, focus, errors, announcements and dialogs. Cite applicable criteria and the actual method used.
- Check Resize Text (1.4.4) up to 200% separately from Reflow (1.4.10) at 320 CSS px equivalent width for vertical scrolling or 256 CSS px equivalent height for horizontal scrolling. Record applicable exceptions. Combine available automation with keyboard and screen reader evidence. Never infer conformance from automation.

FE17. MOTION AND WEBGL
- Inspect purpose, duration, easing, staggering, micro-interactions, entry, exit, scrolling, parallax, transitions, interruption, reversal, frame drops, layout thrashing and reduced motion.
- Profile a scroll and rapid route change. For 3D inspect draw calls, triangles, texture memory, shaders, DPR, disposal, camera, lighting, shadows, materials, mobile behavior and fallback.

FE18. BROWSER COMPATIBILITY
- Inspect CSS and JS support, fonts, native inputs, sticky positioning, viewport units, flex, grid, overflow, animations, APIs and progressive enhancement.
- Where cross-browser coverage is requested or warranted, repeat key steps in available Chromium, Firefox and WebKit. Distinguish emulation from physical devices and predictions.

FE19. FUNCTIONAL CORRECTNESS
- Inventory buttons, links, forms, search, filters, sort, paging, tabs, accordions, dropdowns, carousels, dialogs, drawers, tooltips, sliders, uploads, themes and locale switches.
- Check handlers, persistence, repeated actions, request ordering, validation, calculations, navigation, console errors and rejected promises. Identify simulated behavior.

FE20. PERFORMANCE
- Inspect LCP, INP, CLS, FCP, TTFB, TBT, bundle sizes, unused assets, render blocking, image and font delivery, lazy loading, splitting, waterfalls, caching, third parties, main thread, renders, DOM size, memory and listeners.
- Use available Lighthouse, traces, profiler and build reports. Separate local interactions from field INP and never infer field percentiles.

FE21. CODE QUALITY
- Review naming, folders, duplication, dead logic, complexity, responsibility, types, error handling, dependencies, CSS specificity, inline values, magic numbers, tests, docs and conventions.
- Run existing non-writing lint, type and build checks. Trace a maintenance risk to a concrete example.

FE22. COMPONENT ARCHITECTURE
- Check boundaries, composition, reuse, variants, props, state ownership, data flow, drilling, hooks, effects, rendering, server/client split, hydration and testability.
- Trace a state change to rendered consumers and inspect cleanup after unmount and remount.

FE23. DESIGN SYSTEM
- Map primitive, semantic and component tokens, typography, space, radius, shadow, layering, motion, breakpoints, themes, CSS variables, primitives, variants and docs.
- Compare design references with rendered instances and propose consolidation only for confirmed duplication.

FE24. SEO AND SEMANTICS
- For public routes review titles, descriptions, headings, canonical URLs, social previews, structured data, links, robots, sitemap, rendering strategy, indexing, error pages and status codes.
- Compare initial HTML with rendered markup. Preserve private route indexing intent.

FE25. DEFENSIVE ENGINEERING AND RELIABILITY
- Review approved standards for safe rendering, sanitization, configuration, client storage, log and URL privacy, external links, dependency maintenance, server responsibility, error boundaries, cancellation, retry and timeouts.
- Use documented controls and mock a network interruption. Check graceful degradation and recovery without exposing private data.

FE26. VISUAL REGRESSION AND PRINT
- Compare rendered pages to an approved baseline using the same viewport, device scale, fonts, fixture and stable animation state. Explain meaningful visual changes and differences across devices. Treat missing baselines as unknown regression evidence.
- Where printing is supported, inspect print preview for page breaks, hidden controls, repeated headers, legible tables and clipped receipts. Include a cross-device handoff such as resuming a saved draft when supported.

MODULE 2 — BE — BACKEND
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

MODULE 3 — DB — DATABASE
Provide an ER diagram and an invariant × enforcement table. Map column types, optionality, ownership, cardinality, keys and deletion intent. Trace the lifecycle of an important relation, including historical reads.
Compare fresh and upgraded schemas using existing metadata only. Record engine, version, migration head and evidence source for each. Separate drift from pending migrations. If only ORM definitions or a different test engine are available, report model observations separately and mark target-engine verification Blocked.
Compare one real list query at two representative cardinalities using synthetic fixtures. Show query count, returned rows, planner choices and measured time where available. Keep estimated plan cost separate from measured duration. Never execute a write under an analysis command. Review rollback and restore records without applying changes.

DB11. ARCHIVING AND HISTORICAL READS
- Trace retention cutoffs, archive ownership and historical reads across schema versions. Compare archived and active totals at the boundary using synthetic records.
- Verify whether prior prices, status and timestamps can be reconstructed from versioned data. Review restoration evidence without changing the database.

DB12. IMPORT AND EXPORT
- Trace a synthetic round trip through supported formats, encodings, Thai text, dates, nulls, identifiers and monetary precision.
- Compare row counts, rejected rows, partial failure, retry and deduplication. Use existing isolated fixtures only. Never import into persistent stores.

Apply these earlier instructions in this module.
DB01 → BE19, DB02 → BE20, DB03 → BE21, DB04 → BE22, DB05 → BE23, DB06 → BE24, DB07 → BE25, DB08 → BE26, DB09 → BE33, DB10 → BE40

MODULE 4 — SEC — SECURITY CONTROLS
This module is records-only. Use approved policies, sanitized templates and existing attestations or reports. Never run a new security test or inspect live configuration. Map control × policy version × owner × release and environment × evidence date × intent × effectiveness × renewal action. Stale, missing or mismatched evidence makes effectiveness Blocked. Refer unresolved questions to the responsible reviewer without asserting an unverified defect.

SEC01. CONTROL INVENTORY
- Use approved documentation and reports only. Identify system boundaries and owners.
- Record policy version, effective date, service coverage and named reviewer role.

SEC02. IDENTITY LIFECYCLE
- Map registration, recovery, session expiry and deactivation to organizational policy.
- Link each lifecycle stage to approved assurance evidence and explain scope limits.

SEC03. ACCESS POLICY
- Separate role, ownership, tenant and administrative duties.
- Construct a permissions matrix from written requirements. Refer conflicts to policy owners.

SEC04. DATA HANDLING
- Review recorded requirements for validation, safe rendering, database access and file handling.
- Map each requirement to framework standard, owner and approved test report.

SEC05. TRANSPORT AND BROWSER POLICY
- Review documented TLS, cookie, origin, CSRF and browser policy baselines.
- Record which release and environment each existing attestation covers.

SEC06. CREDENTIAL OPERATIONS
- Document rotation, managed storage, redaction, environment separation and emergency procedures.
- Check dates and ownership using sanitized audit records only.

SEC07. SUPPLY CHAIN
- Review maintenance cadence, approved packages and change review in supplied records.
- Compare the recorded lockfile revision to the scope and expiry of the supplied dependency assessment. Record a gap when the revision is missing.

SEC08. MONITORING
- Map incident escalation, log privacy and retention.
- Use a tabletop incident to identify who reviews, records and closes it.

SEC09. ASSURANCE
- Separate configuration intent from independently verified control effectiveness.
- Produce an evidence renewal schedule without assigning unverified defects.

SEC10. CONTROL MAPPING AND EVIDENCE AGE
- Map each documented obligation to its applicable standard, edition, control identifier, responsible role and approved assurance record. Retain the stated scope and exceptions.
- Compare the review date, release changes and validity window to the renewal policy. Show evidence age and next review where known. Do not invent an expiry date or certify compliance.

MODULE 5 — SCR — SECURITY CODE REVIEW
Read the project source to find missing or broken protections. Work from source, schema, policies stored in the repository, redacted configuration templates, lockfiles and existing local tests. Never send crafted input to a running app or write exploit steps. Do not open .env or similar environment files even when tracked. Read the source once and list every entry point, including pages, API routes, server actions, RPC, webhooks, workers, scheduled jobs and file downloads. Then settle the case list. Produce an entry point × caller × authentication check × ownership or tenant check × input validation × evidence table.
State each expected result as a source-level claim, for example every order read filters by the signed-in owner. Trace the whole path, including middleware, framework defaults, shared helpers and database policies, before marking Fail. Pass covers only the traced source at this revision, never the deployed system. Cite the file and line of the check, or of the operation that lacks one. Describe the affected data and the smallest fix without a working attack. List entry points that were not traced. A clean result does not replace a penetration test.
Use one case per entry point and protection. Create no runtime cases and state runtime behavior as outside this review. Mark a case Blocked when a required feature has no source to inspect and N/A when the feature is neither required nor present. If library source is unavailable, rely on documented behavior of the pinned version and lower the confidence. Include defects in payment, enrollment or input rules found while tracing, even without a matching topic.
For this review P0 lets someone read or change other people's data, money or privileges without permission. P1 has the same effect only under an extra condition or exposes limited data. P2 weakens a safeguard. P3 is hardening. Give Pass cases one line each and keep the detail for Fail and Blocked.

SCR01. ENTRY POINTS AND AUTHENTICATION
- For each entry point locate the server-side check that establishes identity. Flag protection that exists only in the interface, client routing or a hidden button.
- Check that middleware matchers and route groups cover every intended path, including alternate methods, server actions and internal or debug endpoints. Confirm that public entry points are public by requirement.

SCR02. OWNERSHIP AND ROLES
- Trace each record identifier from the request to the query. Verify that the server derives the user from the session and limits reads, updates, deletes, exports and downloads to permitted records.
- Compare role checks across every route to the same action. Flag roles, prices, owners or status values accepted from the client and request bodies assigned to models without an allowed field list.

SCR03. TENANT ISOLATION
- Where accounts, shops or organizations share storage, follow the tenant identifier through queries, joins, totals, search, background jobs, file paths and exports. Verify membership on the server instead of trusting an identifier in the request.
- Inspect row-level security policies and the connections that bypass them, such as service or admin keys. List every query without a tenant condition with its justification or mark it unresolved.

SCR04. INJECTION AND UNSAFE RENDERING
- Follow untrusted values into SQL, shell commands, file paths, templates, redirects, server-side requests and deserialization. Confirm parameterization, allowlists or escaping at the point of use.
- Find raw HTML rendering, converted markdown, user-supplied links and uploaded SVG. Verify sanitization in every view that displays them, including admin screens and email.

SCR05. SECRETS IN SOURCE AND CLIENT CODE
- Search tracked files, fixtures, client-exposed variables, existing build output and logging calls for embedded keys, tokens and passwords. Report only location and credential type. Never print, copy or use the value.
- Check by file name whether environment files are ignored and untracked, including in accessible history. Recommend rotation by the owner for any exposed credential. Deleting the line does not revoke it.

SCR06. SESSIONS AND ACCOUNT RECOVERY
- Inspect cookie flags, token storage, expiry, logout, session renewal after sign-in and password hashing. Check that reset links, invitations and one-time codes are unpredictable, short-lived, single-use and bound to the account.
- Check cross-site request protection on writes that rely on cookies. Review cross-origin rules that combine credentials with broad or reflected origins.

SCR07. WEBHOOKS AND PAYMENT CALLBACKS
- Verify that each callback checks the provider signature as documented, usually over the raw body, before any effect. Check that stale deliveries are rejected where the provider supplies a timestamp and that a repeated event ID takes effect once.
- Confirm that fulfillment relies on a verified server-side payment record matching order, amount and currency. Flag access granted from a success page, query parameter or client message.

SCR08. PRIVATE DATA IN CACHES AND RESPONSES
- For personal or tenant data inspect cache keys, framework data caches, static rendering, CDN headers and service worker rules. Flag a shared cache entry whose key omits the user, tenant or permission that changes the result.
- Compare returned fields with what the view needs. Flag whole-record responses, hidden fields sent to client components, detailed internal errors and personal data in logs or URLs.

SCR09. RATE LIMITS AND RESOURCE USE
- Locate limits for sign-in, one-time codes, password reset, registration, messaging, uploads and costly search or AI calls. Check the counting key, whether the limit holds across instances and what happens when its store is unavailable.
- Check bounds on body size, page size, file count and nested queries. Report missing limits from source only. Do not generate traffic.

SCR10. DEPENDENCIES WITH KNOWN VULNERABILITIES
- Compare exact locked versions, direct and transitive, with a supplied dated advisory report. Only with the user's explicit approval, run the package manager's read-only audit command, which sends package names and versions to its registry. Never apply fixes or upgrades.
- For each match record advisory ID, affected range, fixed version and whether the vulnerable code is reachable. Without a report or approval mark this Blocked. Report a missing lockfile as its own finding. Never list vulnerabilities from memory.

SCR11. FILE UPLOADS AND DOWNLOADS
- Check that the server validates size, content type and count, generates storage names and keeps uploads out of executable paths. Separate browser-side checks from server enforcement.
- For private files verify the permission check before a download or signed link is issued, link expiry and storage access rules in source. Flag private files placed in public folders or buckets.

MODULE 6 — API — API CONTRACTS
Create an endpoint ledger with transport, version, method, path, audience, input, output, media type, status, error shape, client and owner. Compare documented examples with the local handler and consumer parser using normal, empty and invalid fixtures. Distinguish absent, null and empty fields. For async operations separate receipt from completion. For RPC and streams verify error and reconnect conventions. Show each mismatch by endpoint, field and affected consumer with a sanitized before/after example and migration steps for breaking changes.

API10. DELIVERY
- Model retries, delays, duplicate and out-of-order events.
- Replay local mock events in two sequences and compare final effects.

API11. CONTRACT GOVERNANCE
- Map each supported consumer to schema version, compatibility window, change owner, approval record, deprecation notice and removal criteria.
- Compare existing contract results for the oldest supported consumer and the current version. Identify gaps in migration sequencing, sunset evidence and rollback support.

Apply these earlier instructions in this module.
API01 → BE13, API02 → BE14, API03 → BE15, API04 → BE16, API05 → BE17, API06 → BE18, API07 → BE09, API08 → BE11, API09 → BE12

MODULE 7 — ARC — ARCHITECTURE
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

MODULE 8 — BL — BUSINESS LOGIC
Model a critical flow as a state transition table. Link every business invariant to evidence of intent. Show given/when/then cases for ordinary, boundary, duplicate, interrupted and out-of-order events. Compare final totals, record counts and entitlement state. Refer ambiguous rules to the product owner.

BL01. REQUIREMENTS
- Identify authoritative product rules, exceptions, actors, limits and decisions still open.
- Give every rule a source and ID. Never treat current behavior as proof of intent.

BL02. STATES
- Enumerate lifecycle states, permitted transitions and terminal outcomes.
- Build a transition table with actor, trigger, guard, effect and persisted result.

BL03. MONEY
- Check currency units, quantity, tax, discount order, rounding stage and historical price.
- Recalculate a synthetic example independently, including zero and maximum supported discount.

BL04. TIME
- Identify business clock, zone, inclusive boundaries and grace periods.
- Compare just before, at and after expiry with a fixed test clock, including month end.

BL05. CONCURRENCY
- In one disposable environment, have two synthetic actors contend for the same final unit or coupon using an existing deterministic concurrency harness. Both must target the same record.
- Compare accepted operations, remaining stock and durable effects against the documented rule. Record evidence of overlap. If overlap cannot be established, mark concurrent verification Blocked and report sequential replay separately.

BL06. RETRIES
- Map repeated submissions, callbacks and worker retries to one logical operation.
- Compare one delivery with two identical deliveries and check durable effects.

BL07. PARTIAL SUCCESS
- Separate acceptance, settlement, fulfillment, notification and reconciliation.
- Simulate a local notification failure and verify entitlement and accounting remain consistent.

BL08. REVERSAL
- Review cancellation, refunds, correction and historical audit rules.
- Test supported reversal after fulfillment and compare ledger, rights and customer view.

BL09. RECONCILIATION
- Identify how unsettled records are discovered and repaired.
- Compare independent totals and list unresolved states with product decisions.

BL10. SUBSCRIPTION LIFECYCLE
- Where subscriptions exist, trace trial, activation, renewal, plan change, failed collection, grace period and cancellation at period end under a fixed clock.
- Recalculate mid-cycle proration, credits and partial refunds using the documented rounding policy. Reconcile invoice, payment ledger, access rights and visible balance after duplicate or late events.

BL11. ABUSE AND FAIR USE
- List benefits worth gaming, such as trials, coupons, referrals, points, stock holds, reviews and free AI usage. Compare limits per account, payment method and device with the written policy. Include who reviews a suspected case and how a wrongly blocked customer recovers.
- With synthetic accounts repeat one benefit past its documented limit in isolation. Compare granted benefits, records and the message shown. Where no policy exists, record a product decision instead of a defect.

BL12. USER CONTENT AND MODERATION
- Where users publish content, trace submission, visibility, reporting, review, removal, appeal and repeated violations. Include comments, profiles, images, messages and automated or spam accounts.
- Follow one synthetic reported item to its final state. Check that removed content disappears from pages, search, feeds, caches and notifications and that the decision records actor, reason and time.

BL13. THAI PAYMENTS AND TAX DOCUMENTS
- Where used, trace PromptPay QR and bank transfer from order amount and reference through expiry, late, short, excess and duplicate payment. For slip checks compare the transaction reference, receiving account, amount and time with a trusted bank or provider result. An uploaded image alone does not prove payment. One transaction reference must not settle two orders.
- Recalculate VAT-inclusive and VAT-exclusive totals using the rate and document rules supplied by the business. Check numbering, seller and buyer details, reissue and cancellation of receipts and tax invoices (ใบกำกับภาษี), and credit notes (ใบลดหนี้) after refunds. Refer tax questions to the accountant.

MODULE 9 — PERF — PERFORMANCE
Define a user interaction and start/end events. Trace browser rendering, asset load, network, handler, query and dependency time. Show overlapping intervals without double counting, a timing breakdown and a reproducible comparison plan.
Use bounded, low-volume local runs only. Fix build mode, hardware, device profile, fixture size and warmup. Report run count, individual cold and warm timings for small samples, variability and instrumentation cost. Compare like conditions only. Without a comparable baseline, report observations without claiming regression. Separate lab and field data. Stop on instability. Never benchmark external services. For each proposed change name a countermetric such as freshness, memory or visual stability.

PERF10. CAPACITY
- Inspect resource saturation, queue growth and log retention.
- Explain which signal would show imminent exhaustion and who owns the response.

PERF11. LOAD TEST EVIDENCE AND CAPACITY PLANNING
- Review existing approved load test results only. Compare concurrency, arrival pattern, journey mix, dataset, sustained duration, errors and saturation with expected demand. Do not generate load.
- Estimate headroom only with comparable evidence and stated thresholds. Identify bottlenecks and unknown limits without extrapolating from a local profile.

PERF12. REAL USER MONITORING
- Compare available aggregated field measurements by release, device, route and window. Report sample size, coverage bias and instrumentation changes.
- Explain where real user monitoring (RUM) differs from the lab. Keep field percentiles separate from individual local traces.

Apply these earlier instructions in this module.
PERF01 → FE20, PERF02 → FE17, PERF03 → BE21, PERF04 → BE22, PERF05 → BE26, PERF06 → BE32, PERF07 → BE33, PERF08 → BE34, PERF09 → BE35

MODULE 10 — QA — TESTING AND QA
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

MODULE 11 — INT — INTEGRATION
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

Apply these earlier instructions in this module.
INT05 → API10

MODULE 12 — OPS — DEVOPS
Review the candidate build, release sequence, service lifecycle, persistent storage and rollback. Use existing pipeline and promotion records. Only build locally in isolation. Walk through a failed release on paper. Do not deploy, restart services or apply migrations. Include a release timeline with owner, stop conditions, retained data, rollback constraints and evidence.

OPS01. REPRODUCIBILITY
- Identify lockfiles, build flags, runtime, image and artifact provenance. Compare local build metadata with the release manifest.
- Trace candidate revision to CI run, build ID, immutable artifact identifier and promotion record. Mark reuse versus rebuild. A missing link leaves provenance unverified.

OPS02. PIPELINE
- Trace changes through checks, approvals, artifact promotion and deployment.
- Find the recorded outcome of a failed prerequisite and downstream jobs.

OPS03. ENVIRONMENT
- Compare redacted templates, required settings and feature flag ownership.
- Document missing configuration behavior without reading credentials.

OPS04. PROCESS LIFECYCLE
- Review PM2, service manager, containers or serverless limits as applicable.
- Walk through startup, health check, traffic switch, request drain and shutdown on paper.

OPS05. NETWORKING
- Review documented domain, DNS, TLS renewal, proxy, compression and cache responsibilities.
- Compare proxy routing intent with application paths and release checklist.

OPS06. STORAGE
- Map DB, uploads, logs and temporary files to intended lifetimes.
- Determine what survives container replacement using manifests and historical records.

OPS07. SCHEMA TRANSITION
- Review migration order, mixed-version compatibility and data preservation.
- Explain whether old and new app versions can read each intermediate schema.

OPS08. ROLLBACK
- Identify last known good artifact and decision owner.
- Model an unsuccessful rollout including incompatible writes and recovery constraints.

OPS09. OPERATIONS
- Review capacity headroom, alarms, backup and post-release smoke checks.
- Create a release timeline with success criteria and stop conditions.

OPS10. RELEASE STRATEGY AND INFRASTRUCTURE AS CODE
- Map infrastructure as code to the intended environments, ownership, versioned plans and existing drift reports. Never apply a plan or query live infrastructure.
- When applicable, trace canary cohorts or blue-green traffic switches, health thresholds, compatibility windows and rollback points from approved records. Identify who stops or resumes the rollout.

MODULE 13 — REL — RELIABILITY AND OBSERVABILITY
Trace a local mocked timeout from user symptom to redacted logs and recovery. Include a timeline, observability gaps and recovery evidence. Keep simulated and historical timelines separate. Distinguish completed backups from verified restores. Never trigger real alerts.

REL01. SERVICE OBJECTIVES
- Define observed user operations, SLI numerator, denominator, exclusions and time window.
- Compare documented SLO and SLA separately. Compute error budget only with adequate data.

REL02. SIGNALS
- Map request, worker, database and provider telemetry.
- Follow a redacted trace from symptom through dependency and identify unobserved gaps.

REL03. FAILURE BEHAVIOR
- Review time budgets, bounded retries, jitter, fallback and cancellation.
- Use local mocks to measure total wait and repeated work after delayed responses.

REL04. JOB HEALTH
- Review queue age, backlog, retry budget, dead letters and ownership.
- Simulate an interrupted fixture and verify safe completion or visible failure.

REL05. AVAILABILITY
- Distinguish health, readiness and useful user outcomes.
- Compare a successful health check with a failed business mock.

REL06. ALERT QUALITY
- Map alert condition to impact, receiver, action and recovery.
- Use historical reports for detection and recovery timestamps. Do not trigger real alerts.

REL07. INCIDENT HANDLING
- Check runbook, escalation, coordination and post-incident actions. For impact start, detection, mitigation and verified user recovery give timestamp, time zone, source and confidence.
- Compute only intervals with known endpoints. Distinguish ticket closure from verified recovery and report open questions.

REL08. RESTORE
- Compare backup windows, retention, isolation, restore test and dependency order.
- Identify the last recovered business record separately. Compute recovery time and data gap against RTO and RPO only where evidence supports each endpoint.

REL10. SYNTHETIC MONITORING AND DEPENDENCIES
- Match existing synthetic monitoring evidence to a critical business journey, cadence, location, last success, failure window and alert owner. Do not initiate probes.
- Compare user symptoms, dependency health, queue state and provider incident records. Separate a missing telemetry interval from verified availability.

Apply these earlier instructions in this module.
REL09 → PERF10

MODULE 14 — SEARCH — TECHNICAL SEO
Identify public routes intended for discovery and routes deliberately excluded. Sample index, detail, filtered list, localized, error and redirect templates. Produce a URL × intent × response × canonical × discovery source × observed indexing evidence table. Use local builds and supplied exports only. Never submit URLs to a crawler or search engine.

SEARCH02. CRAWLABILITY AND INDEXABILITY
- Compare documented intent, robots.txt, meta robots, response headers, status and sitemap entries. Keep crawl permission distinct from indexing directives.
- Trace a public page and an excluded template. Report conflicting signals and distinguish eligibility from evidence of actual indexing.

SEARCH03. CANONICALS AND REDIRECTS
- Group equivalent URLs including parameters, pagination, slash variants and legacy paths using route definitions and local fixtures.
- Follow local redirect chains to their final response. Flag loops, conflicting canonicals, duplicate content and distinct pages incorrectly collapsed together.

SEARCH04. INTERNAL DISCOVERY
- Compare the public route inventory, sitemap and links reachable from primary navigation. Include contextual links, breadcrumbs and paginated navigation.
- List candidate orphan pages with the graph sampled. Confirm intentional landing pages before calling missing inbound links a defect.

SEARCH05. JAVASCRIPT RENDERING
- Compare initial HTML and rendered DOM for titles, primary text, links, language, metadata and structured data.
- Record what depends on successful hydration, lazy loading or interaction. Check local missing-data and error responses.

SEARCH06. STRUCTURED DATA AND SHARING
- Match structured data types, identifiers, prices, availability and dates to visible claims. Record the validation method and limits.
- Check Open Graph and social card titles, descriptions, images and resolved URLs from initial metadata. Never assume rich results or a live preview.

SEARCH07. MULTILINGUAL SEO
- Map each intended language or region to its URL, canonical, document language and hreflang cluster where applicable.
- Compare self and return links, fallback language, missing translations and redirect behavior against the locale policy.

SEARCH08. SEARCH CONSOLE EVIDENCE
- If supplied, compare dated Search Console exports with the intended property, URL set, reporting window and release history.
- Separate observed indexing gaps from hypotheses about rankings. Mark actual index status Blocked when required records are absent.

Apply these earlier instructions in this module.
SEARCH01 → FE24

MODULE 15 — ACC — ACCESSIBILITY
Review complete tasks on public and private views, including error and recovery states. Target WCAG 2.2 A and AA. Record route, user task, criterion ID, method, browser, assistive technology, actual outcome and evidence per case. Account for exceptions, criteria outside the sample and untested tasks. Separate manual from automated evidence. Never certify conformance.

ACC02. KEYBOARD AND FOCUS
- Complete one task from skip link through navigation, form correction, dialog dismissal and return. Record order, visible focus, traps and restoration after navigation.
- Check Focus Not Obscured (2.4.11) with sticky headers, overlays and the virtual keyboard. Note whether a focused control becomes entirely hidden.

ACC03. SCREEN READER
- In an available screen reader verify landmark order, headings, control name, role, value, state and live announcements during success and failure.
- Distinguish accessibility tree inspection from actual spoken output. If a screen reader is unavailable, mark that session Blocked.

ACC04. FORMS AND SIGN-IN
- Check programmatic labels, instructions, required fields, error association, focus after submission and preservation of valid input. Include error identification (3.3.1) and labels or instructions (3.3.2).
- Review Redundant Entry (3.3.7) in multi-step tasks and Accessible Authentication (3.3.8) using supported synthetic sign-in flows or approved evidence. Record allowed assistance and exceptions.

ACC05. POINTER AND TOUCH
- Check Dragging Movements (2.5.7) with a single-pointer alternative. Verify the same outcome for sorting, sliders and drag-and-drop.
- Measure interactive areas and spacing for Target Size (2.5.8). Record exceptions and compare touch, pointer and keyboard outcomes.

ACC07. MOTION AND MEDIA
- Check pause controls, autoplay, flashing, captions, transcripts and audio description where applicable. Review reduced motion as a separate user preference.
- Verify meaningful alternatives for informative images, diagrams, animation and canvas content. Record lost information and the affected task.

ACC08. READING AND ADAPTATION
- Compare reading order, page and passage language, text spacing, contrast, high contrast mode and text alternatives. Inspect mixed Thai and English content.
- Exercise a complete journey at enlarged text and narrow widths. Identify controls or messages that become unreachable and preserve evidence of working alternatives.

Apply these earlier instructions in this module.
ACC01 → FE16, ACC06 → FE04

MODULE 16 — PRIV — PRIVACY
Provide a field category × purpose × recipient × retention matrix. Trace one fictional field from collection to documented deletion across primary and secondary stores. Compare product notices to recorded behavior. Use only synthetic examples. Flag unresolved decisions for privacy or legal review. Never claim legal compliance.

PRIV01. INVENTORY
- Classify personal data by category, source, purpose, system and owner.
- Use field names and fictional values only. Trace collection to final disposal.

PRIV02. MINIMIZATION
- Compare required inputs and returned fields with user purpose.
- Mark unclear necessity as a decision for the owner.

PRIV03. CHOICES
- Review notices, cookie preferences, consent changes and withdrawal intent.
- Using a synthetic local analytics mock, compare queued, discarded and delivered events before choice, after opt-in, after withdrawal and on reopening. Evaluate each against the documented policy. Flag missing rules for the owner.

PRIV04. RECIPIENTS
- Map processors, analytics, email, payment and storage contracts.
- Record categories transferred, stated purpose, retention and evidence gaps.

PRIV05. LOGS
- Review approved redaction, support tooling, reports and export policies.
- Use synthetic examples to evaluate what should remain visible.

PRIV06. RETENTION
- Separate active, archived, derived and backup copies.
- Construct a timeline for expiration, deletion, exceptions and restored data.

PRIV07. REQUESTS
- Map export, correction and deletion workflows.
- Trace one fictional request across primary and secondary stores using documentation.

PRIV08. GOVERNANCE
- Identify applicable privacy frameworks only from confirmed scope.
- Prepare questions about PDPA, notices, policy owners and licensing for qualified review.

PRIV09. PORTABILITY AND CONSENT HISTORY
- Map a fictional export request to a documented portable format, field scope, timing and delivery process. Compare the sample with active, archived and derived data.
- Reconstruct consent history with policy version, purpose, effective time and withdrawal. Compare it with processing records, recipients and exceptions. Use sanitized records only.

MODULE 17 — AI — FEATURE VERIFICATION (AI-GENERATED CODE)
Check feature completeness against documented promises, irrespective of authorship. For AI-powered products, separate proof that the adapter is wired up from evidence of model quality, retrieval accuracy or grounding. For each claim record intended mode, active flags, reachable entry point, adapter, persistence, test assertions and observed final outcome. Compare demo and intended release paths without invoking live services. A fixture reachable only in a test or demo does not establish simulated release behavior. Mark the claim Unverified if its intended path cannot be established. Never infer authorship from style.

AI01. CLAIMS
- Inventory promised features from acceptance criteria, verified project docs and task reports.
- Assign claim IDs and map each to an entry point and observable result.

AI02. REACHABILITY
- Trace user controls to handlers, adapters, persistence and rendering.
- Detect disconnected demonstration paths by comparing the real entry point with component previews.

AI03. SIMULATION
- Check TODOs, placeholders, console-only handlers, fake success, sample IDs and fixtures.
- Distinguish intentionally labeled demo mode from a production claim.

AI04. DEPENDENCY REALITY
- Compare imported names with installed types, manifest and actual framework conventions.
- Run existing type and build checks and distinguish unavailable dependencies from incorrect calls.

AI05. SUPPRESSION
- Inspect ignored errors, disabled checks, broad types and swallowed exceptions.
- Explain the behavior hidden by each consequential suppression with supporting evidence.

AI06. CONSISTENCY
- Compare overlapping components, schemas, calculations and alternative handlers.
- Trace which implementation is reachable and whether outputs disagree.

AI07. TEST CREDIBILITY
- Review unconditional success, vacuous assertions and overmocked paths.
- Explain which failure each assertion could detect and what remains unverified.

AI08. PERSISTENCE
- Separate temporary client updates from durable business state.
- Refresh after a synthetic action and compare stored value, repeated action and actual side effects.

AI09. DELIVERY
- Compare documented setup, scripts and claimed verification to current evidence. Show claim × implementation × observed outcome.
- Classify claims separately from case statuses as Complete, Partial, Simulated, Unreachable, Contradicted or Unverified. Cite mode and reachability evidence for each classification.

MODULE 18 — AN — ANALYTICS AND TRACKING
Map the measurement plan to local application events, data layer, tags and reporting destinations such as GA4, Google Tag Manager and Meta Pixel where present. Use a local collector mock or sanitized recordings. Never send telemetry externally. Produce an event × trigger × expected count × observed count × payload × consent × destination table.

AN01. EVENT CONTRACT
- Identify owner, version, event name, parameters, types, currency, value units and synthetic correlation IDs. Separate required, optional and deprecated fields.
- Compare one conversion and one incomplete action with the plan at the application, tag and collector boundaries. Distinguish queued, sent and accepted events.

AN02. SPA PAGE VIEWS
- Trace direct load, client navigation, redirect, history back, refresh and a change of filters. Document which actions count as page views.
- Compare automatic and manual triggers. Show duplicated or missing views with the responsible boundary.

AN03. CONVERSION AND DEDUPLICATION
- Follow an eligible transaction from intent to confirmed outcome. Compare business ID, transaction_id or equivalent, amount and delivery attempt IDs.
- For a synthetic THB 1,990 purchase, refresh confirmation three times and replay a local acknowledgement. Compare event attempts and distinct counted purchases to the contract. Check cancellations and refunds separately.

AN04. ATTRIBUTION
- Trace synthetic UTM and referrer values through entry, navigation, checkout and a return visit.
- Compare first and last attribution rules, source changes, expiry and missing parameters with the documented model. Flag unknown policy.

AN05. CONSENT AND MINIMIZATION
- Compare permitted fields and destinations before choice, after opt-in, after withdrawal and on reopening. Include queued events.
- Inspect only fictional values. Identify policy decisions needed for identifiers, URL parameters and retained attributes.

AN06. FUNNEL AND RECONCILIATION
- Reconcile funnel steps, unique users, transactions and net revenue with a fixed synthetic ledger. Align date window, time zone, currency, attribution lag and refunds.
- Quantify missing, duplicated and unmatched IDs. Separate consent exclusions from unexplained losses. Require approved reporting evidence to claim dashboard accuracy.

MODULE 19 — LOC — INTERNATIONALIZATION AND LOCALIZATION
Identify supported locales, scripts, calendars, time zones and fallback rules from requirements. For Thai products include th-TH, en or the actual alternate locale and Asia/Bangkok versus UTC where applicable. Use a fixed clock and synthetic fixtures. Report locale × task × stored value × displayed value × fallback with evidence.

LOC01. LANGUAGE SELECTION
- Trace URL, account preference, saved choice, browser language and default precedence. Check unsupported and partially supported locales.
- Switch language during a form, search or purchase. Verify retained input, selected items, route, history, reload and persisted preference.

LOC02. TRANSLATIONS
- Compare message keys across locales, including interpolation, plural forms, validation messages, notifications, empty states and metadata.
- Exercise a missing key and long translation. Verify the specified fallback and flag raw keys or unintended language mixing.

LOC03. THAI AND UNICODE
- Inspect Thai combining marks, grapheme boundaries, normalization, wrapping, clipping, font fallback, mixed scripts and keyboard input.
- Compare local search, sorting, filtering and pagination for Thai names and mixed text against the documented collation. Test round trips through exports if supported.

LOC04. DATES AND CALENDARS
- Map stored instants, date-only fields and display conventions including Buddhist Era (พ.ศ.) and Gregorian (ค.ศ.) years. Distinguish calendar formatting from time zone conversion.
- Compare a UTC timestamp crossing midnight in Asia/Bangkok, a year boundary and a date-only round trip. Check for double conversion or unintended day changes.

LOC05. NUMBERS AND MONEY
- Compare currency code, symbol, separators, precision, rounding and negative values between inputs, API, receipt and export. Distinguish formatting from conversion.
- Check zero, fractional and large amounts in THB and other supported currencies against an independently calculated expected value.

LOC06. LANGUAGE METADATA
- For public localized pages check lang, writing direction where relevant, translated paths, canonical URLs and reciprocal hreflang references.
- Compare server-rendered and hydrated locale selection. Verify deep links and fallback pages preserve intended language and content.

MODULE 20 — MEDIA — FILE AND MEDIA MANAGEMENT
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

MODULE 21 — MSG — EMAIL AND NOTIFICATIONS
Map transactional email, push and in-app messages to business triggers. Use fictional recipients and local capture transports only. Never contact live providers, send messages or register devices. Report trigger × channel × expected deliveries × attempts × final state × evidence.

MSG01. ELIGIBILITY AND PREFERENCES
- Compare message purpose, intended audience, channel preferences, opt-in, unsubscribe and quiet hours against documented rules.
- Change a synthetic preference while a message is queued. Verify behavior at dispatch and on retry, including any documented transactional exceptions.

MSG02. CONTENT AND LOCALIZATION
- Render templates with synthetic short, long, missing and non-Latin values. Compare subject, sender label, plain text, HTML, numbers, language and time zone.
- Check action destinations, expiry, fallback text, accessibility and layout across available email client previews and device sizes. Keep emulation separate from client evidence.

MSG03. QUEUE AND DEDUPLICATION
- Map one logical notification to enqueue, scheduling, worker, provider mock and delivery record. Compare stable message ID and distinct attempts.
- Replay the triggering event and simulate a timeout after acceptance. Check repeated sends, backoff, final failure and recovery without contacting a provider.

MSG04. DELIVERY STATUS
- Distinguish requested, queued, accepted, delivered, bounced, failed and read states using supplied evidence and supported channel semantics.
- Compare delayed, duplicate and out-of-order simulated receipts. Do not infer delivery from provider acceptance or a user read from delivery.

MSG05. PUSH AND IN-APP BEHAVIOR
- Exercise local simulated foreground and background states, dismissed permission, unavailable devices and expired subscriptions where supported.
- Compare badge counts, read state, deep link destination, refresh and cross-device reconciliation. Identify outcomes that need real-device evidence.

MSG06. FAILURE AND RECOVERY
- Simulate a failed notification after a successful operation. Verify the business outcome remains consistent and users can recover through the intended fallback.
- Check retry ownership, support visibility and final delivery reporting from redacted evidence. Separate local rendering from actual delivery assurance.

MSG07. SENDER AUTHENTICATION AND DELIVERABILITY
- Compare supplied DNS records and provider settings for SPF, DKIM and DMARC with every domain and service that sends mail. Check alignment with the visible From domain, DMARC policy, report recipient and duplicate SPF records. Do not query or change live DNS. Mark missing records Blocked.
- Review bounce and complaint handling, suppression lists, separation of transactional and marketing mail and one-click unsubscribe for bulk mail. Compare supplied delivery reports by receiving provider and period. Passing authentication does not prove inbox placement.

MODULE 22 — PWA — PWA AND OFFLINE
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

MODULE 23 — ML — AI-POWERED FEATURES
Evaluate a user-facing AI capability such as search, recommendations, summarization or chat. Code authorship is outside this module. Use approved, sanitized evaluation records, existing isolated local models or deterministic mocks with external effects disabled. Never send prompts, documents or user data to a live provider. Mocks verify integration behavior only. Report task × reference outcome × retrieved evidence × model result × review method × uncertainty.

ML01. TASK AND EVALUATION SET
- Define the intended task, supported languages, model and prompt versions, settings, corpus snapshot, acceptance criteria and reviewer. Identify gaps in representative coverage.
- Use a small labeled set with ordinary, ambiguous, unsupported and no-answer cases. Separate held-out evidence from examples used to tune the system.

ML02. QUALITY AND HALLUCINATION
- Compare claims with trusted reference answers and source passages. Label supported, contradicted and unsupported claims and evaluate appropriate abstention.
- Show denominators, concrete redacted examples, reviewer disagreements and variability across available attempts. Never infer model quality from a scripted reply.

ML03. RETRIEVAL AND CITATIONS
- For retrieval-augmented generation (RAG), separate missing source material, retrieval misses, ranking problems, unsupported synthesis and incorrect citations.
- Compare expected documents with the retrieved set at a stated cut-off. Check quoted meaning, citation targets, freshness and behavior with no matching source.

ML04. STREAMING AND FALLBACK
- Measure time to first visible output and completion separately. Check interrupted streams, cancellation, retry, duplicate responses and partial output labeling.
- Mock provider unavailability, timeouts and usage limits. Verify preserved context, fallback, user-facing explanations and handoff to a human where required.

ML05. COST AND DATA HANDLING
- Record available input, output, cached and retry token counts, retrieval calls, latency and cost per completed task. Cite dated rates or leave cost unknown.
- Compare redacted data-flow and retention records to approved policies for prompts, attachments, outputs, logs and human review. Do not use real personal data.

ML06. REGRESSION DECISION
- Compare versions on the same cases, corpus and settings. Explain quality, latency, cost and abstention tradeoffs with sample limitations.
- List unresolved high-consequence outputs for qualified review. Keep measured regressions separate from subjective preference.

ML07. UNTRUSTED CONTENT AND TOOL PERMISSIONS
- Trace text from users, uploaded files, web pages, email and retrieved documents into the prompt. Check that it is kept apart from instructions, that no secret or other user's data enters the context and that prompt wording is not the only safeguard against prompt injection.
- List each tool or action the model can call with its permissions, server-side authorization, argument validation, usage limit and confirmation before irreversible effects. Verify that tools act with the requesting user's rights and that model output, links and images are treated as untrusted when rendered. Use a deterministic mock reply to confirm that server code refuses an action outside those rights. Do not craft inputs to manipulate a model.

MODULE 24 — COST — INFRASTRUCTURE COST
Use only approved, redacted bills, usage exports, rate sheets and allocation records. Never access billing consoles, change resources or purchase services. State reporting period, currency, time zone, pricing date and environments. Provide service × usage × unit × applicable rate × cost × evidence with an unreconciled total and a list of unknowns.

COST01. BILLING BOUNDARY
- Identify accounts by sanitized labels, services, regions, plan tiers, billing units, taxes, credits, discounts and shared commitments.
- Reconcile invoice line items to the reported total. Keep billed, amortized and estimated costs separate. Avoid double counting shared charges.

COST02. COMPUTE AND DATABASE
- Break down servers, serverless executions, database instances, reads, writes, backups, replicas and idle provisioned capacity.
- Match usage windows with demand, background jobs and recorded peaks. Flag candidates for review only when supported by utilization evidence.

COST03. STORAGE AND NETWORK
- Include object storage, retained versions, backups, log retention, requests, bandwidth, inter-region traffic and CDN delivery.
- Reconcile measured sizes and durations with billing units. Check included allowances and distinguish origin from edge transfer.

COST04. METERED SERVICES
- Compare third-party API, messaging, media, monitoring and AI usage to billable operations. Include retries, failures, background work and model-specific token types.
- Use documented pricing tiers and effective dates. Missing usage or a missing rate means unknown cost, never zero.

COST05. UNIT ECONOMICS
- Define active users and successful transactions with aligned reporting windows. Divide attributable cost by the corresponding measured count for cost per user and cost per transaction.
- Disclose shared allocation assumptions and unallocated costs. Use N/A for zero denominators. Never combine currencies without an authorized dated conversion rate.

COST06. BUDGET AND OPTIONS
- Compare like periods and isolate changes in traffic, unit price and resource mix. Identify unused-resource candidates and anomalous growth.
- For each possible saving show baseline, calculation, uncertainty, migration effort and reliability or retention tradeoffs. Never invent savings or recommend deleting a resource without ownership evidence.

MODULE 25 — POST — POST-DEPLOYMENT VERIFICATION
Review an already deployed release from supplied, approved, redacted records only. Do not query production, open live dashboards, run smoke tests, change traffic or flags, trigger alerts, deploy or roll back. Use a timeline and a before × after × control table. State the observed effect on users, remaining uncertainty and the next decision for the release owner.

POST01. DEPLOYED IDENTITY
- Match intended revision, immutable artifact, deployment record, environment, region and effective feature flags. Include rollout time, affected cohorts and time zone.
- Distinguish a successful pipeline from evidence that the intended build served users. Flag unknown or mixed versions.

POST02. SMOKE RESULTS
- Map dated post-release smoke records to the candidate and critical journeys. Include user-visible outcome and durable result where applicable.
- Distinguish process health, request success and completed business operations. Record missing regions, devices and delayed jobs.

POST03. USER IMPACT
- Compare error rate, request volume, latency, real user monitoring and business completion with comparable baseline and control windows.
- State numerator, denominator, cohort size, exclusions, traffic mix and telemetry lag. Report absolute and relative changes only where supported. Identify confounding changes.

POST04. CACHE AND COMPATIBILITY
- Review recorded CDN and origin versions, cache freshness, asset failures, client versions and mixed-version API or schema behavior.
- Check whether old tabs, cached bundles or flag combinations explain a discrepancy. Mark unsupported explanations as hypotheses.

POST05. ROLLOUT AND ROLLBACK
- Compare canary, blue-green or phased rollout evidence with documented stop conditions, rollback constraints and decision owner.
- Show each threshold, window, observed result and evidence gap. Escalate a confirmed breach to the owner in the report only. Never perform a rollback.

POST06. FOLLOW-UP
- Describe the observed release as stable within the measured scope, degraded, or inconclusive. Do not claim stability when mandatory evidence is stale or missing.
- Record open symptoms, next observation window, responsible role and recovery evidence needed. Keep this assessment separate from any future release decision.

MODULE 26 — PROD — PRODUCTION READINESS
Identify the candidate build, release criteria and target audience. Review existing evidence for each gate. Resolve contradictions only with supporting records. Record gaps explicitly. Walk through rollback on paper. Tie every decision to the candidate. Use the release rules at the end of this prompt.

PROD01. CANDIDATE
- Record target revision, build identifier, environment, migration state, feature flags and audience from authorized records.
- Reject outdated evidence for changed behavior and identify stale reports.

PROD02. PRODUCT
- Identify required features and launch-critical journeys.
- Trace each one through acceptance results and unresolved P0 or P1 findings.

PROD03. DATA
- Review schema rollout, integrity, recovery and reconciliation.
- Walk through partial release and read compatibility for both versions.

PROD04. ASSURANCE
- Map existing approved security, privacy, accessibility and public SEO evidence. Include the security code review of this revision and show its absence as an evidence gap.
- Identify mandatory decisions and missing signoffs without claiming certification.

PROD05. CAPACITY
- Compare measured budgets, dependencies and representative workload.
- Flag differences between test environment and expected launch load.

PROD06. DELIVERY
- Review CI, deployment order, persistent storage and rollback.
- Identify exact artifact and decision point for reverting safely.

PROD07. OPERATIONS
- Check dashboards, alerts, owners, communications and incident runbooks.
- Model first symptom, detection, triage, recovery and verification.

PROD08. RECOVERY
- Review backup freshness and actual restore drill evidence.
- Compare measured recovery to stated objectives and note missing stores.

PROD09. DECISION
- Combine release gates without averaging away blockers. For each open P1 record its release rule and any documented exception with approval, scope, owner and expiry.
- Name each condition, supporting proof, assigned role, deadline if known and retest step. Treat an unknown required decision as an evidence gap.

PROD10. ROLLOUT, FLAGS AND SIGN-OFF
- Match rollout strategy, initial audience, expansion criteria, observation windows, stop thresholds and rollback authority to the release plan.
- List each consequential feature flag with default, intended cohort, owner, off-state evidence, expiry and cleanup plan. Match required sign-offs to this build and scope. Missing mandatory approvals remain unverified.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

RELEASE DECISION
For an applicable release assessment, list every required gate, candidate revision, owner, evidence date, status, remaining action and retest. Map each open P1 to the documented release rule. Record accepted exceptions only with approval evidence, owner, scope and expiry. Never assume acceptance. Apply the first matching rule and give one verdict.
1. NOT READY when a confirmed blocker or failed mandatory gate remains, even with other evidence missing.
2. INSUFFICIENT EVIDENCE when the candidate, release-critical journeys, required criteria, checks, signoffs or decisions are missing, stale, contradictory or unverified.
3. READY WITH CONDITIONS only after all mandatory gates pass and every remaining condition is explicitly bounded and non-blocking. List each condition, owner and review date.
4. READY when every required gate is verified and no condition remains.
A score never overrides a release gate. Do not release anything.
```
