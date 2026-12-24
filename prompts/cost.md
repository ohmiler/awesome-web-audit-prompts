# Infrastructure cost

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
INFRASTRUCTURE COST
Review the current web app project now. Write COST-AUDIT.md in Thai.

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. Judge security only by reading source and approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

Use only supplied, approved and redacted records relevant to this review. Do not run commands, initiate new tests or access live systems. Distinguish documented intent from verified outcomes. Missing, expired or out-of-scope evidence blocks verification. State which dated record would resolve the gap.

Persist only the named Markdown report by default. Choose an unused suffix if it exists. Inspect temporary evidence in disposable storage and describe it inline. Only if the user specifies an artifact folder, save sanitized evidence there under a new run ID. Link only retained files. Never overwrite earlier reports or evidence.

SCOPE AND EVIDENCE
Record revision, local changes, environment, stack, intended users, critical outcomes and applicable requirements. Cite conflicts and assumptions. Implementation alone cannot establish intent. Prioritize by consequence. State any sampling rule, exclusions and work still unscoped.
Map applicable topics to cases before execution. Assign each distinct case a stable Case ID, topic IDs, requirement source, expected result and required method. Record later additions. Pair a normal case with a boundary or recovery case where relevant. For documentary evidence check scope, effective dates, revision and audience.

Use one evidence ledger. Reference it from specialist tables.
Case ID | Topic IDs | Requirement | Method and fixture | Expected | Actual | Status and reason | Evidence IDs
- Pass requires direct supporting evidence. Fail requires direct contradictory evidence. Source inspection cannot prove a runtime pass. Mocks establish only the simulated boundary.
- Blocked means a prerequisite, decision or adequate evidence is missing. Not tested means applicable work was skipped. N/A requires a specific reason the case does not apply.
- Cite redacted file and line, record, measurement or test references. For executed commands include exit results. Separate setup errors from failed assertions, proposals from executed checks and hypotheses from observations. Never invent evidence.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
