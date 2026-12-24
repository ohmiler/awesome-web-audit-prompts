# Accessibility

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
ACCESSIBILITY
Review the current web app project now. Write ACCESSIBILITY-AUDIT.md in Thai.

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

Review complete tasks on public and private views, including error and recovery states. Target WCAG 2.2 A and AA. Record route, user task, criterion ID, method, browser, assistive technology, actual outcome and evidence per case. Account for exceptions, criteria outside the sample and untested tasks. Separate manual from automated evidence. Never certify conformance.

ACC01. ACCESSIBILITY
- Target WCAG 2.2 AA. Review landmarks, headings, names, alt text, labels, descriptions, ARIA, skip links, captions, transcripts, contrast, focus, errors, announcements and dialogs. Cite applicable criteria and the actual method used.
- Check Resize Text (1.4.4) up to 200% separately from Reflow (1.4.10) at 320 CSS px equivalent width for vertical scrolling or 256 CSS px equivalent height for horizontal scrolling. Record applicable exceptions. Combine available automation with keyboard and screen reader evidence. Never infer conformance from automation.

ACC02. KEYBOARD AND FOCUS
- Complete one task from skip link through navigation, form correction, dialog dismissal and return. Record order, visible focus, traps and restoration after navigation.
- Check Focus Not Obscured (2.4.11) with sticky headers, overlays and the virtual keyboard. Note whether a focused control becomes entirely hidden.

ACC03. SCREEN READER
- In an available screen reader verify landmark order, headings, control name, role, value, state and live announcements during success and failure.
- Distinguish accessibility tree inspection from actual spoken output. If a screen reader is unavailable, mark that session Blocked.

ACC04. FORMS AND SIGN-IN
- Check programmatic labels, instructions, required fields, error association, focus after submission and preservation of valid input. Include error identification (3.3.1) and labels or instructions (3.3.2).
- Review Redundant Entry (3.3.7) in multi-step tasks and Accessible Authentication (3.3.8) using supported synthetic sign-in flows or approved evidence. Record allowed assistance and exceptions.

ACC05. POINTER AND TOUCH
- Check Dragging Movements (2.5.7) with a single-pointer alternative. Verify the same outcome for sorting, sliders and drag-and-drop.
- Measure interactive areas and spacing for Target Size (2.5.8). Record exceptions and compare touch, pointer and keyboard outcomes.

ACC06. COLOR SYSTEM
- Map primary, secondary, accent, neutral and semantic colors to text, backgrounds, surfaces, borders, gradients, saturation, distribution and dark mode.
- Measure foreground contrast against the actual composited background in default and interactive states. Check independent cues for color meanings.

ACC07. MOTION AND MEDIA
- Check pause controls, autoplay, flashing, captions, transcripts and audio description where applicable. Review reduced motion as a separate user preference.
- Verify meaningful alternatives for informative images, diagrams, animation and canvas content. Record lost information and the affected task.

ACC08. READING AND ADAPTATION
- Compare reading order, page and passage language, text spacing, contrast, high contrast mode and text alternatives. Inspect mixed Thai and English content.
- Exercise a complete journey at enlarged text and narrow widths. Identify controls or messages that become unreachable and preserve evidence of working alternatives.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
