# Re-audit

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
RE-AUDIT
Review the current web app project now. Write RE-AUDIT.md in Thai.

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

RE-AUDIT
1. Select the named baseline or the single unambiguous matching report. Record its file, revision, original IDs and failing evidence. If absent, ambiguous or missing usable IDs, identify the gap, review current behavior only and leave historical dispositions and fix rate N/A. Never guess a baseline or overwrite it.
2. Derive expectations from the original requirement before reading fix notes. Compare versions, environment, fixtures, flags, browser, assertions, mock boundaries and test scope. Record disabled or weakened checks as lost evidence.
3. Map each original issue to the implementation change. Distinguish cause removal, hidden symptoms and product scope changes. Repeat safe original acceptance tests at the same boundary, including a fresh read where relevant. Check shared callers, adjacent states and recovery. Keep new findings separate with links to their parent IDs.
4. Keep Case status separate from finding disposition. Add a table with original Finding ID, original and current severity, prior failure, acceptance rule, comparability, current Case and Evidence IDs, disposition and remaining risk.
5. Use Verified fixed only when every required acceptance case passes under comparable conditions. A skip or weaker assertion cannot establish a fix. Use Partial for demonstrated incomplete resolution, Still reproducible for a continuing defect, Regressed for a failure after a verified fix, Unable to verify for insufficient evidence and No longer applicable only with a documented scope change.
6. If the baseline used the former combined SEO and accessibility review, map each prior case by requirement to Technical SEO or Accessibility. Preserve original finding IDs even when topic IDs or report names changed. Do not compare scores across different rubrics.
7. Show verified fixes / all applicable prior Finding IDs, including blocked or unverified items in the denominator. Exclude new findings and documented inapplicable IDs. Use N/A if none apply. Keep scope changes separate from fixes. Compare scores only with equivalent coverage. Limit the decision to the rechecked scope.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
