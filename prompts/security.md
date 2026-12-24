# Security controls

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
SECURITY CONTROLS
Review the current web app project now. Write SECURITY-AUDIT.md in Thai.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
