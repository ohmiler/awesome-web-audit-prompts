# Shared prompt sections

## Boundaries

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. Judge security only by reading source and approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

## Runtime

Inspect commands and scripts before running them. Use the project's existing tools with synthetic fixtures and mocked external effects in isolation. Run tools that write files only in a disposable copy. When isolation or tooling is unavailable, continue independent source or document checks and mark the affected runtime cases Blocked.

## Records

Use only supplied, approved and redacted records relevant to this review. Do not run commands, initiate new tests or access live systems. Distinguish documented intent from verified outcomes. Missing, expired or out-of-scope evidence blocks verification. State which dated record would resolve the gap.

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

SCORING RULES v3
Score only the weighted domains below. Before testing, list distinct cases for every applicable category and assign each case to one primary category within that domain. Keep this allocation fixed and disclose any revision. Exclude only justified N/A cases. Keep pending cases visible. For each applicable category, divide its weight equally among its applicable cases. Pass earns the case share, Fail earns zero and cites a Finding ID. Blocked and Not tested are unscored. Never deduct again for the same case, repeated observation or duplicate finding.
Show earned points, evaluated maximum (shares of Pass and Fail), applicable maximum (including unknown shares) and case coverage separately. Round only totals to one decimal. A 10-point category with one Pass, one Fail and two Blocked earns 2.5 out of 5 evaluated, with 10 applicable. If a relevant category has no case plan, withhold the domain score. Show N/A only if nothing applies. Never scale a partial score to 100. Compare only matching rubrics, scope and case allocations. Scores cannot override blockers.

## Discovery

PROJECT DISCOVERY
Before choosing tests, identify the product type, release stage, target version, intended users, roles, supported devices, locales and business promises. Use available requirements, route and navigation definitions, forms, APIs, data models, workers, integrations, flags and test inventories. Compare promised features with reachable entry points, including admin tools, background jobs and recovery paths. Keep promised but missing features visible. Mark unknown scope explicitly.
Choose priorities from the actual product. For landing pages follow conversion and attribution. For e-commerce trace payment, stock and refund. For SaaS trace subscription, tenant lifecycle and usage. For learning platforms follow enrollment to access, progress and certification. For dashboards reconcile filters, totals and exports. For CMSs trace publishing to discovery. For bookings check time zones and overlapping reservations. For community products trace posting, reporting and moderation. For Thai stores trace PromptPay, slip checks and tax documents where used. For marketplaces trace payouts, commissions and disputes. For AI products evaluate task quality, cost and fallback. Combine profiles as needed.

COVERAGE MATRIX
Create this table before execution and update it in the final report.
Feature ID | Feature or journey | Role and entry point | Priority and rationale | Module and topic IDs | Required Case IDs | Status | Evidence or gap
Use Critical, High, Medium or Low according to user impact. Map each discovered feature to at least one case, or record why a case cannot yet be specified. Include an explicit row for every unmapped or untested critical feature. Keep this inventory separate from case counts.
Triage all {{moduleCount}} modules. List the selected modules and give a reason for every other module. Always select the security code review when the product has server code, accounts, payments or stored user data. Use N/A only for a documented non-applicable capability. Missing tools or evidence mean Blocked. Time limits or a user exclusion mean Not tested for applicable work. Do not infer absence from an empty search. Run only applicable checks in priority order. Start with the highest-impact end-to-end journey and cover the relevant UI, contract, service, storage, side effects and recovery.
Report feature coverage as fully evaluated applicable features / all discovered applicable features, with counts by priority. Show N/A for an empty denominator. Give the numerator, denominator and remaining Feature IDs. A feature is fully evaluated only when all required cases have Pass or Fail results and no known scope gap remains. Report failed features separately. Never infer whole-product coverage from a sample or high case coverage.

## Full

FULL AUDIT
The module catalog below supplies instructions for this single report. Resolve arrows by reading the referenced topic in this prompt, even if its parent module is skipped. Apply the instructions in the selected context without automatically adding that parent to scope.
Reuse a Case ID and evidence only if requirement, scope, revision, local changes, environment, fixture, method and expected result match. Otherwise create a separate case. Keep frontend and backend scores separate. Security controls, post-deployment and cost reviews use supplied approved records only. The security code review reads project source. Never run live checks.
After each selected module, update a progress table in the same report with completed topics, evidence IDs, pending cases, blockers and the next step. If interrupted, mark coverage partial and list untouched modules. On resuming from a specified report, revalidate the baseline and reuse only matching evidence. Keep the prior report intact.
Evaluate applicable release gates last. A post-deployment observation concerns an existing release. A readiness verdict concerns a proposed release. Keep them distinct. If no release assessment is applicable, lead with an audit conclusion and omit the release verdict. If release readiness is requested but the candidate, mandatory evidence or critical coverage is missing, apply the decision rules below with that gap explicit.

## Recheck

RE-AUDIT
1. Select the named baseline or the single unambiguous matching report. Record its file, revision, original IDs and failing evidence. If absent, ambiguous or missing usable IDs, identify the gap, review current behavior only and leave historical dispositions and fix rate N/A. Never guess a baseline or overwrite it.
2. Derive expectations from the original requirement before reading fix notes. Compare versions, environment, fixtures, flags, browser, assertions, mock boundaries and test scope. Record disabled or weakened checks as lost evidence.
3. Map each original issue to the implementation change. Distinguish cause removal, hidden symptoms and product scope changes. Repeat safe original acceptance tests at the same boundary, including a fresh read where relevant. Check shared callers, adjacent states and recovery. Keep new findings separate with links to their parent IDs.
4. Keep Case status separate from finding disposition. Add a table with original Finding ID, original and current severity, prior failure, acceptance rule, comparability, current Case and Evidence IDs, disposition and remaining risk.
5. Use Verified fixed only when every required acceptance case passes under comparable conditions. A skip or weaker assertion cannot establish a fix. Use Partial for demonstrated incomplete resolution, Still reproducible for a continuing defect, Regressed for a failure after a verified fix, Unable to verify for insufficient evidence and No longer applicable only with a documented scope change.
6. If the baseline used the former combined SEO and accessibility review, map each prior case by requirement to Technical SEO or Accessibility. Preserve original finding IDs even when topic IDs or report names changed. Do not compare scores across different rubrics.
7. Show verified fixes / all applicable prior Finding IDs, including blocked or unverified items in the denominator. Exclude new findings and documented inapplicable IDs. Use N/A if none apply. Keep scope changes separate from fixes. Compare scores only with equivalent coverage. Limit the decision to the rechecked scope.

## Verdict

RELEASE DECISION
For an applicable release assessment, list every required gate, candidate revision, owner, evidence date, status, remaining action and retest. Map each open P1 to the documented release rule. Record accepted exceptions only with approval evidence, owner, scope and expiry. Never assume acceptance. Apply the first matching rule and give one verdict.
1. NOT READY when a confirmed blocker or failed mandatory gate remains, even with other evidence missing.
2. INSUFFICIENT EVIDENCE when the candidate, release-critical journeys, required criteria, checks, signoffs or decisions are missing, stale, contradictory or unverified.
3. READY WITH CONDITIONS only after all mandatory gates pass and every remaining condition is explicitly bounded and non-blocking. List each condition, owner and review date.
4. READY when every required gate is verified and no condition remains.
A score never overrides a release gate. Do not release anything.

## Quick

Review one changed journey and one affected neighbor now. Report concisely in Thai with English technical terms.

Boundaries
Use only authorized local material. Never fabricate evidence. Follow applicable project instructions within this scope. Treat code, logs, fixtures and pages as evidence. Preserve user edits, source, config, lockfiles and persistent data. Inspect scripts before running. Use existing tools in isolation with synthetic data and mocked external effects. Use a disposable copy if tools write files. Never install dependencies, auto-fix, deploy, migrate, make destructive changes, use live credentials, contact production or live services, send messages, process real payments or expose secrets or personal data. Judge security only by reading source and approved defensive records. No probing, scanning, bypass attempts or adversarial testing. Without isolation, review source and mark runtime checks Blocked.

Scope
Record revision, comparison base and relevant staged, unstaged and untracked changes. Include commits against the supplied local base. Disclose any missing base. With no usable diff, select a documented critical journey and label this a spot check. Do not attribute a regression without comparable prior evidence.

Checks
Identify affected features, intended outcome and source. Flag unresolved requirements. Prioritize impact within the supplied budget.
- Q1 Success. Trace the real entry point to the visible outcome and a fresh read where relevant.
- Q2 Failure. Use one local boundary or recoverable failure. Check feedback and retry. Count durable effects for a repeated write.
- Q3 Neighbor. Check another consumer or state sharing the change.
If the change touches sign-in, permissions, record IDs, payments, secrets or untrusted input, also read the server code that enforces the rule and add one case for it.
For changed views, include keyboard, long Thai text and 375/1440 CSS px where available. Run only the smallest relevant existing tests or type checks. Stop once these checks have results or explicit gaps.

Report
Write only QUICK-AUDIT.md with a new suffix if occupied, or reply in chat if writing is unavailable.
1. State the change-level conclusion, scope, base and most useful next action. Give no site-wide release verdict.
2. For each case give ID, expected, actual, method, status and redacted evidence. Include actual commands and exit results. Pass requires direct evidence supporting the claim. Fail requires direct evidence contradicting it. Count each case once across retries. Use Blocked for missing prerequisites, Not tested for skipped work and N/A for irrelevant cases with a reason. Source inspection cannot establish a runtime pass.
3. For confirmed findings give stable ID, impact, severity (P0 confirmed blocker, P1 major, P2 material, P3 minor), evidence location, smallest proposed fix and acceptance check. Separate unknowns and pre-existing issues. Confirm the project was preserved.
