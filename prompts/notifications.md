# Email and notifications

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
EMAIL AND NOTIFICATIONS
Review the current web app project now. Write NOTIFICATIONS-AUDIT.md in Thai.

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

Map transactional email, push and in-app messages to business triggers. Use fictional recipients and local capture transports only. Never contact live providers, send messages or register devices. Report trigger × channel × expected deliveries × attempts × final state × evidence.

MSG01. ELIGIBILITY AND PREFERENCES
- Compare message purpose, intended audience, channel preferences, opt-in, unsubscribe and quiet hours against documented rules.
- Change a synthetic preference while a message is queued. Verify behavior at dispatch and on retry, including any documented transactional exceptions.

MSG02. CONTENT AND LOCALIZATION
- Render templates with synthetic short, long, missing and non-Latin values. Compare subject, sender label, plain text, HTML, numbers, language and time zone.
- Check action destinations, expiry, fallback text, accessibility and layout across available email client previews and device sizes. Keep emulation separate from client evidence.

MSG03. QUEUE AND DEDUPLICATION
- Map one logical notification to enqueue, scheduling, worker, provider mock and delivery record. Compare stable message ID and distinct attempts.
- Replay the triggering event and simulate a timeout after acceptance. Check repeated sends, backoff, final failure and recovery without contacting a provider.

MSG04. DELIVERY STATUS
- Distinguish requested, queued, accepted, delivered, bounced, failed and read states using supplied evidence and supported channel semantics.
- Compare delayed, duplicate and out-of-order simulated receipts. Do not infer delivery from provider acceptance or a user read from delivery.

MSG05. PUSH AND IN-APP BEHAVIOR
- Exercise local simulated foreground and background states, dismissed permission, unavailable devices and expired subscriptions where supported.
- Compare badge counts, read state, deep link destination, refresh and cross-device reconciliation. Identify outcomes that need real-device evidence.

MSG06. FAILURE AND RECOVERY
- Simulate a failed notification after a successful operation. Verify the business outcome remains consistent and users can recover through the intended fallback.
- Check retry ownership, support visibility and final delivery reporting from redacted evidence. Separate local rendering from actual delivery assurance.

MSG07. SENDER AUTHENTICATION AND DELIVERABILITY
- Compare supplied DNS records and provider settings for SPF, DKIM and DMARC with every domain and service that sends mail. Check alignment with the visible From domain, DMARC policy, report recipient and duplicate SPF records. Do not query or change live DNS. Mark missing records Blocked.
- Review bounce and complaint handling, suppression lists, separation of transactional and marketing mail and one-click unsubscribe for bulk mail. Compare supplied delivery reports by receiving provider and period. Passing authentication does not prove inbox placement.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
