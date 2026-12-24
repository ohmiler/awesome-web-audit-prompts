# Business logic

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
BUSINESS LOGIC
Review the current web app project now. Write BUSINESS-LOGIC-AUDIT.md in Thai.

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

Model a critical flow as a state transition table. Link every business invariant to evidence of intent. Show given/when/then cases for ordinary, boundary, duplicate, interrupted and out-of-order events. Compare final totals, record counts and entitlement state. Refer ambiguous rules to the product owner.

BL01. REQUIREMENTS
- Identify authoritative product rules, exceptions, actors, limits and decisions still open.
- Give every rule a source and ID. Never treat current behavior as proof of intent.

BL02. STATES
- Enumerate lifecycle states, permitted transitions and terminal outcomes.
- Build a transition table with actor, trigger, guard, effect and persisted result.

BL03. MONEY
- Check currency units, quantity, tax, discount order, rounding stage and historical price.
- Recalculate a synthetic example independently, including zero and maximum supported discount.

BL04. TIME
- Identify business clock, zone, inclusive boundaries and grace periods.
- Compare just before, at and after expiry with a fixed test clock, including month end.

BL05. CONCURRENCY
- In one disposable environment, have two synthetic actors contend for the same final unit or coupon using an existing deterministic concurrency harness. Both must target the same record.
- Compare accepted operations, remaining stock and durable effects against the documented rule. Record evidence of overlap. If overlap cannot be established, mark concurrent verification Blocked and report sequential replay separately.

BL06. RETRIES
- Map repeated submissions, callbacks and worker retries to one logical operation.
- Compare one delivery with two identical deliveries and check durable effects.

BL07. PARTIAL SUCCESS
- Separate acceptance, settlement, fulfillment, notification and reconciliation.
- Simulate a local notification failure and verify entitlement and accounting remain consistent.

BL08. REVERSAL
- Review cancellation, refunds, correction and historical audit rules.
- Test supported reversal after fulfillment and compare ledger, rights and customer view.

BL09. RECONCILIATION
- Identify how unsettled records are discovered and repaired.
- Compare independent totals and list unresolved states with product decisions.

BL10. SUBSCRIPTION LIFECYCLE
- Where subscriptions exist, trace trial, activation, renewal, plan change, failed collection, grace period and cancellation at period end under a fixed clock.
- Recalculate mid-cycle proration, credits and partial refunds using the documented rounding policy. Reconcile invoice, payment ledger, access rights and visible balance after duplicate or late events.

BL11. ABUSE AND FAIR USE
- List benefits worth gaming, such as trials, coupons, referrals, points, stock holds, reviews and free AI usage. Compare limits per account, payment method and device with the written policy. Include who reviews a suspected case and how a wrongly blocked customer recovers.
- With synthetic accounts repeat one benefit past its documented limit in isolation. Compare granted benefits, records and the message shown. Where no policy exists, record a product decision instead of a defect.

BL12. USER CONTENT AND MODERATION
- Where users publish content, trace submission, visibility, reporting, review, removal, appeal and repeated violations. Include comments, profiles, images, messages and automated or spam accounts.
- Follow one synthetic reported item to its final state. Check that removed content disappears from pages, search, feeds, caches and notifications and that the decision records actor, reason and time.

BL13. THAI PAYMENTS AND TAX DOCUMENTS
- Where used, trace PromptPay QR and bank transfer from order amount and reference through expiry, late, short, excess and duplicate payment. For slip checks compare the transaction reference, receiving account, amount and time with a trusted bank or provider result. An uploaded image alone does not prove payment. One transaction reference must not settle two orders.
- Recalculate VAT-inclusive and VAT-exclusive totals using the rate and document rules supplied by the business. Check numbering, seller and buyer details, reissue and cancellation of receipts and tax invoices (ใบกำกับภาษี), and credit notes (ใบลดหนี้) after refunds. Refer tax questions to the accountant.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
