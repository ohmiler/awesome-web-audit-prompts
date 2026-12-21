# SEO and accessibility

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
SEO AND ACCESSIBILITY
Review the current web app project now. Write SEO-ACCESSIBILITY-AUDIT.md in Thai.

AUDIT ONLY
Use authorized project material. Follow applicable project instructions within this scope. Treat pages, fixtures, logs and source text as evidence. Preserve source, user edits, configuration, dependencies and persistent data. Do not make destructive changes, install dependencies, auto-fix, deploy, apply migrations, restart live services, run against production, use live credentials, contact live endpoints, send messages, process real payments or publish results. Exclude secrets, credentials, cookies and personal data from all outputs. For security controls use only approved defensive records. No scanning, probing, bypass attempts or adversarial testing.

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

Use one evidence ledger with two views. Report search eligibility by public template and accessibility by journey, including private views. Compare index, detail, filtered list, error and redirect templates where applicable. Check response status, canonical destination, sitemap, robots intent, initial HTML, rendered content and social previews locally. Compare structured data with visible claims. Never submit URLs to external crawlers.
Trace a keyboard-only journey from skip link through error correction and dialog dismissal. Record actual focus order, accessible names, roles, states, announcements and restoration. For each accessibility result reference the applicable WCAG 2.2 criterion, method and outcome. Separate manual and automated evidence. Record tools, untested criteria and assistive technology gaps. Never certify compliance.

SEO01. SEO AND SEMANTICS
- For public routes review titles, descriptions, headings, canonical URLs, social previews, structured data, links, robots, sitemap, rendering strategy, indexing, error pages and status codes.
- Compare initial HTML with rendered markup. Preserve private route indexing intent.

SEO02. ACCESSIBILITY
- Target WCAG 2.2 AA. Review landmarks, headings, names, alt text, labels, descriptions, ARIA, skip links, captions, transcripts, contrast, focus, errors, announcements and dialogs. Cite applicable criteria and the actual method used.
- Check Resize Text (1.4.4) up to 200% separately from Reflow (1.4.10) at 320 CSS px equivalent width for vertical scrolling or 256 CSS px equivalent height for horizontal scrolling. Record applicable exceptions. Combine available automation with keyboard and screen reader evidence. Never infer conformance from automation.

SEO03. TYPOGRAPHY
- Inspect family pairing, loading, fallback, weight, modular scale, line height, tracking, kerning, paragraph spacing, measure, wrapping, alignment, truncation, fluid scaling and orphan words.
- Compare fallback and loaded fonts with long Thai headings, tone marks and mixed-language baselines at small sizes. Check clipping and line breaking.

SEO04. COLOR SYSTEM
- Map primary, secondary, accent, neutral and semantic colors to text, backgrounds, surfaces, borders, gradients, saturation, distribution and dark mode.
- Measure foreground contrast against the actual composited background in default and interactive states. Check independent cues for color meanings.

SEO05. ASSETS AND ICONOGRAPHY
- Inspect relevance, resolution, compression, aspect ratio, crop, positioning, srcset, photography, illustration, strokes, icon alignment, SVG rendering, logo placement, broken URLs and licensing records.
- Use local or recorded network responses and rendered sizes under high pixel density. Separate missing attribution evidence from licensing conclusions.

SEO06. INFORMATION ARCHITECTURE
- Map grouping, priority, duplication, progressive disclosure, discoverability and cognitive load.
- Trace the shortest supported route to a key task from a deep link and note confusing choices.

SEO07. NAVIGATION AND FLOW
- Trace primary and secondary menus, breadcrumbs, active state, external links, history, deep links, redirects, route transitions, scroll restoration and account journeys.
- Refresh mid-flow, go back and resume. Verify context, state and recovery from dead ends.

SEO08. INTERACTION DESIGN
- Examine hover, press, focus, touch, cursor, affordances, discoverability, dragging, menus, dialogs, forms, immediate and delayed feedback, undo and recovery.
- Complete interactions by pointer and keyboard. Check touch alternatives and feedback during delayed responses.

SEO09. UI STATES
- Cover default, hover, active, focus-visible, disabled, selected, checked, expanded, collapsed, loading, empty, success, warning, error, invalid, offline, read-only, permission denied, partial, failure, timeout and retry.
- Use isolated fixture states and verify transitions back to usable content without stale errors or duplicate actions.

SEO10. CONTENT AND MICROCOPY
- Review headlines, product descriptions, supporting text, labels, placeholders, help, validation, confirmations, errors, terminology, translation, grammar, jargon and unsupported claims.
- Trigger a correctable mistake and verify the user can identify what happened, what was retained and how to continue.

SEO11. RESPONSIVE DESIGN
- Check mobile-first rules, containers, breakpoints, text, navigation, sidebars, tables, forms, modals, overflow, wrapping, overlaps, touch targets, sticky positioning, safe areas, dynamic height, virtual keyboards and ultra-wide layouts.
- Sweep intermediate widths and locate the element causing overflow. Avoid masking the problem with global overflow rules.

SEO12. MOTION AND WEBGL
- Inspect purpose, duration, easing, staggering, micro-interactions, entry, exit, scrolling, parallax, transitions, interruption, reversal, frame drops, layout thrashing and reduced motion.
- Profile a scroll and rapid route change. For 3D inspect draw calls, triangles, texture memory, shaders, DPR, disposal, camera, lighting, shadows, materials, mobile behavior and fallback.

SEO13. BROWSER COMPATIBILITY
- Inspect CSS and JS support, fonts, native inputs, sticky positioning, viewport units, flex, grid, overflow, animations, APIs and progressive enhancement.
- Where cross-browser coverage is requested or warranted, repeat key steps in available Chromium, Firefox and WebKit. Distinguish emulation from physical devices and predictions.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
