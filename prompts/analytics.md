# Analytics and tracking

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
ANALYTICS AND TRACKING
Review the current web app project now. Write ANALYTICS-AUDIT.md in Thai.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
