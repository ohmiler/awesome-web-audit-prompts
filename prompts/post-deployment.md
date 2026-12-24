# Post-deployment verification

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
POST-DEPLOYMENT VERIFICATION
Review the current web app project now. Write POST-DEPLOYMENT-AUDIT.md in Thai.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
