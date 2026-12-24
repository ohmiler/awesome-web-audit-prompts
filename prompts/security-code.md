# Security code review

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
SECURITY CODE REVIEW
Review the current web app project now. Write SECURITY-CODE-AUDIT.md in Thai.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
