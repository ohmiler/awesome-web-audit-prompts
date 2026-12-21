# Full web app audit

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
FULL WEB APP AUDIT
Review the current web app project now. Write WEB-AUDIT.md in Thai.

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. For security controls use only approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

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

SCORING RULES v2
Score only the weighted domains below. Before testing, list distinct cases for every applicable category and assign each case to one primary category within that domain. Keep this allocation fixed and disclose any revision. Exclude only justified N/A cases. Keep pending cases visible. For each applicable category, divide its weight equally among its applicable cases. Pass earns the case share, Fail earns zero and cites a Finding ID. Blocked and Not tested are unscored. Never deduct again for the same case, repeated observation or duplicate finding.
Show earned points, evaluated maximum (shares of Pass and Fail), applicable maximum (including unknown shares) and case coverage separately. Round only totals to one decimal. A 10-point category with one Pass, one Fail and two Blocked earns 2.5 out of 5 evaluated, with 10 applicable. If a relevant category has no case plan, withhold the domain score. Show N/A only if nothing applies. Never scale a partial score to 100. Compare only matching rubrics, scope and case allocations. Scores cannot override blockers.

FULL AUDIT
Address all 16 modules in order, starting with the critical journeys. Trace UI, contract, service, storage, side effects and recovery together. For security use approved records only. Keep frontend and backend scores separate. Evaluate release gates last, then place the single release verdict first in the report.
An arrow maps a local topic to instructions already given under another ID. Apply them in the new context. Reuse a Case ID and evidence only if requirement, scope, revision, local changes, environment, fixture, method and expected result match. Otherwise create a separate case. For example, the same query measured on two different datasets requires two cases.
After each module, update a compact progress table in the same report with completed topics, evidence IDs, pending cases, blockers and the next step. If time or context runs short, preserve the ledger and checkpoint, label coverage partial and list untouched modules. Never mark untouched work N/A by default. On resuming from a specified report, revalidate the baseline and reuse only matching evidence. Keep the prior report intact.

MODULE 1 — FRONTEND
Inventory routes, templates, layouts, overlays, integrations and critical journeys. Produce a route × viewport × state table with outcomes and evidence IDs. Preserve intentional style and separate subjective polish from observed defects.

Basic (default). Inspect one representative route per template at 375, 768 and 1440 CSS px, including a page beyond the homepage where available. Complete the critical journey by keyboard and touch emulation using long Thai text. Check 200% resizing, loading, empty, error and retry states. Inspect full-page and viewport captures, computed styles, console errors, failed requests, layout shifts, focus and scroll.
Extended. Expand for supported targets, high-risk breakpoints, observed failures or an explicit request. Select from 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440 and intermediate widths. Include relevant orientations, browsers, reduced motion, dark mode, high contrast, slow network, offline, limited devices, multiple tabs and interrupted transitions. Distinguish emulation from physical devices. Record exact combinations tested and gaps.

Frontend weights (100). Visual hierarchy and composition 15 (FE01,02,07,08), typography and spacing 10 (FE03,05), UX and navigation 10 (FE09–11,13,14), responsive 10 (FE15,18), accessibility 10 (FE04,16), functional behavior 10 (FE12,19), performance 10 (FE20), code and architecture 10 (FE21,22), design system 5 (FE06,23), motion 5 (FE17), SEO and reliability 5 (FE24,25).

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

MODULE 2 — BACKEND
Inventory runtimes, entry points, middleware, services, data owners, workers, schedulers, queues, providers and deployment boundaries. Trace critical workflows from request through validation, domain decisions, transaction, cache, external effects, response and recovery. Include a request × persisted state × recovery table. Draw diagrams where useful and mark inferred edges.
Use existing isolated unit, integration, contract, E2E, lint, type and build checks as applicable. Prioritize one success, validation failure, dependency timeout and duplicate operation. Include relevant Thai, Unicode, precision, optional field, calendar, leap year, time zone and scheduled activation boundaries.
For the highest-impact write, distinguish failure before commit from a lost response after commit. Compare fresh reads, queued jobs and durable effect counts before and after a retry using existing isolated fixtures. Identify the last observed boundary and any simulated part.

Backend weights (100). Architecture 10 (BE01–03), code quality 10 (BE04–09), business correctness 15 (BE10–12), API 10 (BE13–18), database integrity 15 (BE19–26), defensive evidence 10 (BE27–31), performance and scalability 10 (BE32–35), resilience and monitoring 10 (BE36–37), tests 5 (BE38), deployment and recovery 5 (BE39–40).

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

MODULE 3 — DATABASE
Provide an ER diagram and an invariant × enforcement table. Map column types, optionality, ownership, cardinality, keys and deletion intent. Trace the lifecycle of an important relation, including historical reads.
Compare fresh and upgraded schemas using existing metadata only. Record engine, version, migration head and evidence source for each. Separate drift from pending migrations. If only ORM definitions or a different test engine are available, report model observations separately and mark target-engine verification Blocked.
Compare one real list query at two representative cardinalities using synthetic fixtures. Show query count, returned rows, planner choices and measured time where available. Keep estimated plan cost separate from measured duration. Never execute a write under an analysis command. Review rollback and restore records without applying changes.

Apply these earlier instructions in this module.
DB01 → BE19, DB02 → BE20, DB03 → BE21, DB04 → BE22, DB05 → BE23, DB06 → BE24, DB07 → BE25, DB08 → BE26, DB09 → BE33, DB10 → BE40

MODULE 4 — SECURITY CONTROLS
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

MODULE 5 — API CONTRACTS
Create an endpoint ledger with transport, version, method, path, audience, input, output, media type, status, error shape, client and owner. Compare documented examples with the local handler and consumer parser using normal, empty and invalid fixtures. Distinguish absent, null and empty fields. For async operations separate receipt from completion. For RPC and streams verify error and reconnect conventions. Show each mismatch by endpoint, field and affected consumer with a sanitized before/after example and migration steps for breaking changes.

API10. DELIVERY
- Model retries, delays, duplicate and out-of-order events.
- Replay local mock events in two sequences and compare final effects.

Apply these earlier instructions in this module.
API01 → BE13, API02 → BE14, API03 → BE15, API04 → BE16, API05 → BE17, API06 → BE18, API07 → BE09, API08 → BE11, API09 → BE12

MODULE 6 — ARCHITECTURE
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

MODULE 7 — BUSINESS LOGIC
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

MODULE 8 — PERFORMANCE
Define a user interaction and start/end events. Trace browser rendering, asset load, network, handler, query and dependency time. Show overlapping intervals without double counting, a timing breakdown and a reproducible comparison plan.
Use bounded, low-volume local runs only. Fix build mode, hardware, device profile, fixture size and warmup. Report run count, individual cold and warm timings for small samples, variability and instrumentation cost. Compare like conditions only. Without a comparable baseline, report observations without claiming regression. Separate lab and field data. Stop on instability. Never benchmark external services. For each proposed change name a countermetric such as freshness, memory or visual stability.

PERF10. CAPACITY
- Inspect resource saturation, queue growth and log retention.
- Explain which signal would show imminent exhaustion and who owns the response.

Apply these earlier instructions in this module.
PERF01 → FE20, PERF02 → FE17, PERF03 → BE21, PERF04 → BE22, PERF05 → BE26, PERF06 → BE32, PERF07 → BE33, PERF08 → BE34, PERF09 → BE35

MODULE 9 — TESTING AND QA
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

MODULE 10 — INTEGRATION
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

Apply these earlier instructions in this module.
INT05 → API10

MODULE 11 — DEVOPS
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

MODULE 12 — RELIABILITY AND OBSERVABILITY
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

Apply these earlier instructions in this module.
REL09 → PERF10

MODULE 13 — SEO AND ACCESSIBILITY
Use one evidence ledger with two views. Report search eligibility by public template and accessibility by journey, including private views. Compare index, detail, filtered list, error and redirect templates where applicable. Check response status, canonical destination, sitemap, robots intent, initial HTML, rendered content and social previews locally. Compare structured data with visible claims. Never submit URLs to external crawlers.
Trace a keyboard-only journey from skip link through error correction and dialog dismissal. Record actual focus order, accessible names, roles, states, announcements and restoration. For each accessibility result reference the applicable WCAG 2.2 criterion, method and outcome. Separate manual and automated evidence. Record tools, untested criteria and assistive technology gaps. Never certify compliance.

Apply these earlier instructions in this module.
SEO01 → FE24, SEO02 → FE16, SEO03 → FE03, SEO04 → FE04, SEO05 → FE08, SEO06 → FE09, SEO07 → FE10, SEO08 → FE11, SEO09 → FE12, SEO10 → FE13, SEO11 → FE15, SEO12 → FE17, SEO13 → FE18

MODULE 14 — PRIVACY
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

MODULE 15 — FEATURE VERIFICATION (AI-GENERATED CODE)
Check feature completeness against documented promises, irrespective of authorship. For each claim record intended mode, active flags, reachable entry point, adapter, persistence, test assertions and observed final outcome. Compare demo and intended release paths without invoking live services. A fixture reachable only in a test or demo does not establish simulated release behavior. Mark the claim Unverified if its intended path cannot be established. Never infer authorship from style.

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

MODULE 16 — PRODUCTION READINESS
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
- Map existing approved security, privacy, accessibility and public SEO evidence.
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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

RELEASE DECISION
List every required gate, candidate revision, owner, evidence date, status, remaining action and retest. Map each open P1 to the documented release rule. Record accepted exceptions only with approval evidence, owner, scope and expiry. Never assume acceptance. Apply the first matching rule and give one verdict.
1. NOT READY when a confirmed blocker or failed mandatory gate remains, even with other evidence missing.
2. INSUFFICIENT EVIDENCE when required criteria, checks, signoffs or decisions are missing, stale, contradictory or unverified.
3. READY WITH CONDITIONS only after all mandatory gates pass and every remaining condition is explicitly bounded and non-blocking. List each condition, owner and review date.
4. READY when every required gate is verified and no condition remains.
A score never overrides a release gate. Do not release anything.
```
