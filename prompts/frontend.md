# Frontend

คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ

```text
FRONTEND
Review the current web app project now. Write FRONTEND-AUDIT.md in Thai.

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

SCORING RULES v3
Score only the weighted domains below. Before testing, list distinct cases for every applicable category and assign each case to one primary category within that domain. Keep this allocation fixed and disclose any revision. Exclude only justified N/A cases. Keep pending cases visible. For each applicable category, divide its weight equally among its applicable cases. Pass earns the case share, Fail earns zero and cites a Finding ID. Blocked and Not tested are unscored. Never deduct again for the same case, repeated observation or duplicate finding.
Show earned points, evaluated maximum (shares of Pass and Fail), applicable maximum (including unknown shares) and case coverage separately. Round only totals to one decimal. A 10-point category with one Pass, one Fail and two Blocked earns 2.5 out of 5 evaluated, with 10 applicable. If a relevant category has no case plan, withhold the domain score. Show N/A only if nothing applies. Never scale a partial score to 100. Compare only matching rubrics, scope and case allocations. Scores cannot override blockers.

Inventory routes, templates, layouts, overlays, integrations and critical journeys. Produce a route × viewport × state table with outcomes and evidence IDs. Preserve intentional style and separate subjective polish from observed defects.

Basic (default). Inspect one representative route per template at 375, 768 and 1440 CSS px, including a page beyond the homepage where available. Complete the critical journey by keyboard and touch emulation using long Thai text. Check 200% resizing, loading, empty, error and retry states. Inspect full-page and viewport captures, computed styles, console errors, failed requests, layout shifts, focus and scroll.
Extended. Expand for supported targets, high-risk breakpoints, observed failures or an explicit request. Select from 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440 and intermediate widths. Include relevant orientations, browsers, reduced motion, dark mode, high contrast, slow network, offline, limited devices, multiple tabs and interrupted transitions. Distinguish emulation from physical devices. Record exact combinations tested and gaps.

Frontend weights (100). Visual hierarchy and composition 15 (FE01,02,07,08), typography and spacing 10 (FE03,05), UX and navigation 10 (FE09–11,13,14), responsive and visual regression 10 (FE15,18,26), accessibility 10 (FE04,16), functional behavior 10 (FE12,19), performance 10 (FE20), code and architecture 10 (FE21,22), design system 5 (FE06,23), motion 5 (FE17), SEO and reliability 5 (FE24,25).

FE01. VISUAL HIERARCHY
- Identify primary and secondary focal points, reading order, weight, heading levels, competing distractions, CTA prominence and scannability above the fold.
- Inspect the first viewport before scrolling. Record what users can infer about product, value and next action without opening navigation.

FE02. LAYOUT AND COMPOSITION
- Check grid, container widths, columns, grouping, optical alignment, visual balance, density, vertical and horizontal rhythm, negative space, asymmetry, full bleed and transitions.
- Overlay measured edges for adjacent sections at compact and wide widths. Distinguish deliberate composition from unintended drift.

FE03. TYPOGRAPHY
- Inspect family pairing, loading, fallback, weight, modular scale, line height, tracking, kerning, paragraph spacing, measure, wrapping, alignment, truncation, fluid scaling and orphan words.
- Compare fallback and loaded fonts with long Thai headings, tone marks and mixed-language baselines at small sizes. Check clipping and line breaking.

FE04. COLOR SYSTEM
- Map primary, secondary, accent, neutral and semantic colors to text, backgrounds, surfaces, borders, gradients, saturation, distribution and dark mode.
- Measure foreground contrast against the actual composited background in default and interactive states. Check independent cues for color meanings.

FE05. SPACING AND ALIGNMENT
- Compare scale, margins, padding, gaps, section breaks, form rows, gutters, icon spacing, button padding, baseline and responsive alignment.
- Measure equivalent instances and identify the exact rule causing inconsistent spacing or crowding.

FE06. VISUAL CONSISTENCY
- Compare buttons, inputs, cards, menus, dialogs, tables, badges, icons, illustration, borders, radii, shadows, surfaces, typography, states and motion.
- Match two equivalent controls across routes and distinguish intentional variants from unintended divergence.

FE07. ART DIRECTION AND ORIGINALITY
- Assess identity, audience, positioning, emotional tone, originality, storytelling, diversity, coherence and polish.
- Review repeated hero compositions, three-column grids, bento layouts, pills, blobs, glows, gradients, glass effects and generic copy only where they weaken the intended outcome.

FE08. ASSETS AND ICONOGRAPHY
- Inspect relevance, resolution, compression, aspect ratio, crop, positioning, srcset, photography, illustration, strokes, icon alignment, SVG rendering, logo placement, broken URLs and licensing records.
- Use local or recorded network responses and rendered sizes under high pixel density. Separate missing attribution evidence from licensing conclusions.

FE09. INFORMATION ARCHITECTURE
- Map grouping, priority, duplication, progressive disclosure, discoverability and cognitive load.
- Trace the shortest supported route to a key task from a deep link and note confusing choices.

FE10. NAVIGATION AND FLOW
- Trace primary and secondary menus, breadcrumbs, active state, external links, history, deep links, redirects, route transitions, scroll restoration and account journeys.
- Refresh mid-flow, go back and resume. Verify context, state and recovery from dead ends.

FE11. INTERACTION DESIGN
- Examine hover, press, focus, touch, cursor, affordances, discoverability, dragging, menus, dialogs, forms, immediate and delayed feedback, undo and recovery.
- Complete interactions by pointer and keyboard. Check touch alternatives and feedback during delayed responses.

FE12. UI STATES
- Cover default, hover, active, focus-visible, disabled, selected, checked, expanded, collapsed, loading, empty, success, warning, error, invalid, offline, read-only, permission denied, partial, failure, timeout and retry.
- Use isolated fixture states and verify transitions back to usable content without stale errors or duplicate actions.

FE13. CONTENT AND MICROCOPY
- Review headlines, product descriptions, supporting text, labels, placeholders, help, validation, confirmations, errors, terminology, translation, grammar, jargon and unsupported claims.
- Trigger a correctable mistake and verify the user can identify what happened, what was retained and how to continue.

FE14. CONVERSION AND CTA
- Review value proposition, action hierarchy, wording, placement, trust signals, social proof, benefits, pricing, forms, friction, registration, purchase and final actions.
- Trace all steps to the last safe confirmation. Label conversion hypotheses separately and identify misleading patterns.

FE15. RESPONSIVE DESIGN
- Check mobile-first rules, containers, breakpoints, text, navigation, sidebars, tables, forms, modals, overflow, wrapping, overlaps, touch targets, sticky positioning, safe areas, dynamic height, virtual keyboards and ultra-wide layouts.
- Sweep intermediate widths and locate the element causing overflow. Avoid masking the problem with global overflow rules.

FE16. ACCESSIBILITY
- Target WCAG 2.2 AA. Review landmarks, headings, names, alt text, labels, descriptions, ARIA, skip links, captions, transcripts, contrast, focus, errors, announcements and dialogs. Cite applicable criteria and the actual method used.
- Check Resize Text (1.4.4) up to 200% separately from Reflow (1.4.10) at 320 CSS px equivalent width for vertical scrolling or 256 CSS px equivalent height for horizontal scrolling. Record applicable exceptions. Combine available automation with keyboard and screen reader evidence. Never infer conformance from automation.

FE17. MOTION AND WEBGL
- Inspect purpose, duration, easing, staggering, micro-interactions, entry, exit, scrolling, parallax, transitions, interruption, reversal, frame drops, layout thrashing and reduced motion.
- Profile a scroll and rapid route change. For 3D inspect draw calls, triangles, texture memory, shaders, DPR, disposal, camera, lighting, shadows, materials, mobile behavior and fallback.

FE18. BROWSER COMPATIBILITY
- Inspect CSS and JS support, fonts, native inputs, sticky positioning, viewport units, flex, grid, overflow, animations, APIs and progressive enhancement.
- Where cross-browser coverage is requested or warranted, repeat key steps in available Chromium, Firefox and WebKit. Distinguish emulation from physical devices and predictions.

FE19. FUNCTIONAL CORRECTNESS
- Inventory buttons, links, forms, search, filters, sort, paging, tabs, accordions, dropdowns, carousels, dialogs, drawers, tooltips, sliders, uploads, themes and locale switches.
- Check handlers, persistence, repeated actions, request ordering, validation, calculations, navigation, console errors and rejected promises. Identify simulated behavior.

FE20. PERFORMANCE
- Inspect LCP, INP, CLS, FCP, TTFB, TBT, bundle sizes, unused assets, render blocking, image and font delivery, lazy loading, splitting, waterfalls, caching, third parties, main thread, renders, DOM size, memory and listeners.
- Use available Lighthouse, traces, profiler and build reports. Separate local interactions from field INP and never infer field percentiles.

FE21. CODE QUALITY
- Review naming, folders, duplication, dead logic, complexity, responsibility, types, error handling, dependencies, CSS specificity, inline values, magic numbers, tests, docs and conventions.
- Run existing non-writing lint, type and build checks. Trace a maintenance risk to a concrete example.

FE22. COMPONENT ARCHITECTURE
- Check boundaries, composition, reuse, variants, props, state ownership, data flow, drilling, hooks, effects, rendering, server/client split, hydration and testability.
- Trace a state change to rendered consumers and inspect cleanup after unmount and remount.

FE23. DESIGN SYSTEM
- Map primitive, semantic and component tokens, typography, space, radius, shadow, layering, motion, breakpoints, themes, CSS variables, primitives, variants and docs.
- Compare design references with rendered instances and propose consolidation only for confirmed duplication.

FE24. SEO AND SEMANTICS
- For public routes review titles, descriptions, headings, canonical URLs, social previews, structured data, links, robots, sitemap, rendering strategy, indexing, error pages and status codes.
- Compare initial HTML with rendered markup. Preserve private route indexing intent.

FE25. DEFENSIVE ENGINEERING AND RELIABILITY
- Review approved standards for safe rendering, sanitization, configuration, client storage, log and URL privacy, external links, dependency maintenance, server responsibility, error boundaries, cancellation, retry and timeouts.
- Use documented controls and mock a network interruption. Check graceful degradation and recovery without exposing private data.

FE26. VISUAL REGRESSION AND PRINT
- Compare rendered pages to an approved baseline using the same viewport, device scale, fonts, fixture and stable animation state. Explain meaningful visual changes and differences across devices. Treat missing baselines as unknown regression evidence.
- Where printing is supported, inspect print preview for page breaks, hidden controls, repeated headers, legible tables and clipped receipts. Include a cross-device handoff such as resuming a saved draft when supported.

REPORT IN THAI
Keep English technical terms. Lead with the conclusion, highest-impact verified outcome and first action. Include scope, requested tables, ledger, limitations and next verification steps.
Show counts by status. Execution coverage = (Pass + Fail) / (Pass + Fail + Blocked + Not tested). Report N/A for a zero denominator. Count each Case ID once across all topics and retries. State what the sample leaves unknown.
Group confirmed findings by root cause. Preserve stable Finding IDs distinct from Case IDs and Evidence IDs. For each give severity, affected journey, business impact, evidence, safe reproduction or record reference, confidence, smallest proposed correction and measurable retest. Prioritize fixes with responsible role, effort rationale, change risk and rollback where relevant. Keep design opinions and optional suggestions separate.
P0 = confirmed release blocker, P1 = major impact, P2 = material friction, P3 = minor polish. Recheck blockers against requirements and repeat safely where possible. Preserve intermittent results with attempt counts. Identify the first observed divergence. Claim regression only with comparable prior evidence.
Reconcile IDs, totals and references. Verify project files and user edits were preserved. Return the report path or the report in chat if writing is unavailable.

Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.
```
