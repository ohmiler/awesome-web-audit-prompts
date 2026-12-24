# DevOps

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
DEVOPS
Review the current web app project now. Write DEVOPS-AUDIT.md in Thai.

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

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
