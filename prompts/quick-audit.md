# Quick audit

คัดลอกทั้งกรอบไปใช้ในโปรเจกต์ที่ต้องการตรวจ ถ้ามี ให้ระบุสาขาหรือ commit ที่ต้องการเทียบ เส้นทางสำคัญ ผลที่ควรได้ และเวลาที่มี

```text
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
```
