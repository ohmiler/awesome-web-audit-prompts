# Reliability and observability

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
RELIABILITY AND OBSERVABILITY
Review the current web app project now. Write RELIABILITY-AUDIT.md in Thai.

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

REL09. CAPACITY
- Inspect resource saturation, queue growth and log retention.
- Explain which signal would show imminent exhaustion and who owns the response.

REL10. SYNTHETIC MONITORING AND DEPENDENCIES
- Match existing synthetic monitoring evidence to a critical business journey, cadence, location, last success, failure window and alert owner. Do not initiate probes.
- Compare user symptoms, dependency health, queue state and provider incident records. Separate a missing telemetry interval from verified availability.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
