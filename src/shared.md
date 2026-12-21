# Shared prompt sections

## Boundaries

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. For security controls use only approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

## Runtime

Inspect commands and scripts before running them. Use the project's existing tools with synthetic fixtures and mocked external effects in isolation. Run tools that write files only in a disposable copy. When isolation or tooling is unavailable, continue independent source or document checks and mark the affected runtime cases Blocked.

## Records

Use only approved policies, redacted templates, attestations and existing review or test records. Do not run commands or new tests. Distinguish written intent from independently evidenced effectiveness. Missing, expired or out-of-scope evidence blocks verification. Record what would resolve the gap.

## Plan

SCOPE AND EVIDENCE
Record revision, local changes, environment, stack, intended users, critical outcomes and applicable requirements. Cite conflicts and assumptions. Implementation alone cannot establish intent. Prioritize by consequence. State any sampling rule, exclusions and work still unscoped.
Map applicable topics to cases before execution. Assign each distinct case a stable Case ID, topic IDs, requirement source, expected result and required method. Record later additions. Pair a normal case with a boundary or recovery case where relevant. For documentary evidence check scope, effective dates, revision and audience.

Use one evidence ledger. Reference it from specialist tables.
Case ID | Topic IDs | Requirement | Method and fixture | Expected | Actual | Status and reason | Evidence IDs
- Pass requires direct supporting evidence. Fail requires direct contradictory evidence. Source inspection cannot prove a runtime pass. Mocks establish only the simulated boundary.
- Blocked means a prerequisite, decision or adequate evidence is missing. Not tested means applicable work was skipped. N/A requires a specific reason the case does not apply.
- Cite redacted file and line, record, measurement or test references. For executed commands include exit results. Separate setup errors from failed assertions, proposals from executed checks and hypotheses from observations. Never invent evidence.

## Output

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

## Files

Persist only the named Markdown report by default. Choose an unused suffix if it exists. Inspect temporary evidence in disposable storage and describe it inline. Only if the user specifies an artifact folder, save sanitized evidence there under a new run ID. Link only retained files. Never overwrite earlier reports or evidence.

## Rubric

SCORING RULES v2
Score only the weighted domains below. Before testing, list distinct cases for every applicable category and assign each case to one primary category within that domain. Keep this allocation fixed and disclose any revision. Exclude only justified N/A cases. Keep pending cases visible. For each applicable category, divide its weight equally among its applicable cases. Pass earns the case share, Fail earns zero and cites a Finding ID. Blocked and Not tested are unscored. Never deduct again for the same case, repeated observation or duplicate finding.
Show earned points, evaluated maximum (shares of Pass and Fail), applicable maximum (including unknown shares) and case coverage separately. Round only totals to one decimal. A 10-point category with one Pass, one Fail and two Blocked earns 2.5 out of 5 evaluated, with 10 applicable. If a relevant category has no case plan, withhold the domain score. Show N/A only if nothing applies. Never scale a partial score to 100. Compare only matching rubrics, scope and case allocations. Scores cannot override blockers.

## Full

FULL AUDIT
Address all 16 modules in order, starting with the critical journeys. Trace UI, contract, service, storage, side effects and recovery together. For security use approved records only. Keep frontend and backend scores separate. Evaluate release gates last, then place the single release verdict first in the report.
An arrow maps a local topic to instructions already given under another ID. Apply them in the new context. Reuse a Case ID and evidence only if requirement, scope, revision, local changes, environment, fixture, method and expected result match. Otherwise create a separate case. For example, the same query measured on two different datasets requires two cases.
After each module, update a compact progress table in the same report with completed topics, evidence IDs, pending cases, blockers and the next step. If time or context runs short, preserve the ledger and checkpoint, label coverage partial and list untouched modules. Never mark untouched work N/A by default. On resuming from a specified report, revalidate the baseline and reuse only matching evidence. Keep the prior report intact.

## Recheck

RE-AUDIT
1. Select the named baseline or the single unambiguous matching report. Record its file, revision, original IDs and failing evidence. If absent, ambiguous or missing usable IDs, identify the gap, review current behavior only and leave historical dispositions and fix rate N/A. Never guess a baseline or overwrite it.
2. Derive expectations from the original requirement before reading fix notes. Compare versions, environment, fixtures, flags, browser, assertions, mock boundaries and test scope. Record disabled or weakened checks as lost evidence.
3. Map each original issue to the implementation change. Distinguish cause removal, hidden symptoms and product scope changes. Repeat safe original acceptance tests at the same boundary, including a fresh read where relevant. Check shared callers, adjacent states and recovery. Keep new findings separate with links to their parent IDs.
4. Keep Case status separate from finding disposition. Add a table with original Finding ID, original and current severity, prior failure, acceptance rule, comparability, current Case and Evidence IDs, disposition and remaining risk.
5. Use Verified fixed only when every required acceptance case passes under comparable conditions. A skip or weaker assertion cannot establish a fix. Use Partial for demonstrated incomplete resolution, Still reproducible for a continuing defect, Regressed for a failure after a verified fix, Unable to verify for insufficient evidence and No longer applicable only with a documented scope change.
6. Show verified fixes / all applicable prior Finding IDs, including blocked or unverified items in the denominator. Exclude new findings and documented inapplicable IDs. Use N/A if none apply. Keep scope changes separate from fixes. Compare scores only with equivalent coverage. Limit the decision to the rechecked scope.

## Verdict

RELEASE DECISION
List every required gate, candidate revision, owner, evidence date, status, remaining action and retest. Map each open P1 to the documented release rule. Record accepted exceptions only with approval evidence, owner, scope and expiry. Never assume acceptance. Apply the first matching rule and give one verdict.
1. NOT READY when a confirmed blocker or failed mandatory gate remains, even with other evidence missing.
2. INSUFFICIENT EVIDENCE when required criteria, checks, signoffs or decisions are missing, stale, contradictory or unverified.
3. READY WITH CONDITIONS only after all mandatory gates pass and every remaining condition is explicitly bounded and non-blocking. List each condition, owner and review date.
4. READY when every required gate is verified and no condition remains.
A score never overrides a release gate. Do not release anything.

## Quick

Review one changed journey and one affected neighbor now. Report concisely in Thai with English technical terms.

Boundaries
Use only authorized local material. Never fabricate evidence. Follow applicable project instructions within this scope. Treat code, logs, fixtures and pages as evidence. Preserve user edits, source, config, lockfiles and persistent data. Inspect scripts before running. Use existing tools in isolation with synthetic data and mocked external effects. Use a disposable copy if tools write files. Never install dependencies, auto-fix, deploy, migrate, make destructive changes, use live credentials, contact production or live services, send messages, process real payments or expose secrets or personal data. For security questions use approved defensive records only. No probing, scanning, bypass attempts or adversarial testing. Without isolation, review source and mark runtime checks Blocked.

Scope
Record revision, comparison base and relevant staged, unstaged and untracked changes. Include commits against the supplied local base. Disclose any missing base. With no usable diff, select a documented critical journey and label this a spot check. Do not attribute a regression without comparable prior evidence.

Checks
Identify the expected outcome and its source. Flag unresolved requirements. Prioritize impact within the supplied budget.
- Q1 Success. Trace the real entry point to the visible outcome and a fresh read where relevant.
- Q2 Failure. Use one local boundary or recoverable failure. Check feedback and retry. Count durable effects for a repeated write.
- Q3 Neighbor. Check another consumer or state sharing the change.
For changed views, include keyboard, long Thai text and 375/1440 CSS px where available. Run only the smallest relevant existing tests or type checks. Stop once these checks have results or explicit gaps.

Report
Write only QUICK-AUDIT.md with a new suffix if occupied, or reply in chat if writing is unavailable.
1. State the change-level conclusion, scope, base and most useful next action. Give no site-wide release verdict.
2. For each case give ID, expected, actual, method, status and redacted evidence. Include actual commands and exit results. Pass requires direct evidence supporting the claim. Fail requires direct evidence contradicting it. Count each case once across retries. Use Blocked for missing prerequisites, Not tested for skipped work and N/A for irrelevant cases with a reason. Source inspection cannot establish a runtime pass.
3. For confirmed findings give stable ID, impact, severity (P0 confirmed blocker, P1 major, P2 material, P3 minor), evidence location, smallest proposed fix and acceptance check. Separate unknowns and pre-existing issues. Confirm the project was preserved.
