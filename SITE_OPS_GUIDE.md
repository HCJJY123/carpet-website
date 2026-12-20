# VCARPETS Site Operations Guide

**Site:** https://www.vcarpets.com

**Brand:** VCARPETS

**Legal entity:** Tianjin Vcarpets Global Commercial Carpet Co., Ltd.

**Stack:** Next.js, Vercel, Cloudflare DNS

**Version:** 1.2

**Updated:** 2026-12-20

This file is the repository-level execution contract. It overrides conversational shortcuts such as “do it now”, “restore the old version”, or “deploy directly”. A business request may define the desired result, but it may not bypass the safety process below.

## 1. Permanent site contracts

- Existing product URLs remain under `/products/<category>/<slug>`.
- Existing case and application-guide URLs remain under `/projects/<slug>`.
- Existing article URLs remain under `/blog/<slug>`.
- Published URLs are permanent unless an approved one-to-one redirect map exists.
- The official company identity is VCARPETS / Tianjin Vcarpets Global Commercial Carpet Co., Ltd. (owner-confirmed 2026-09-30).
- Product facts, MOQ, price, availability, certificates, delivery and project claims must come from verified business records.
- AI-generated or third-party images must not be presented as product photos, factory evidence, client projects or engineering evidence.

## 2. Absolute red lines

Do not perform any of the following, even when the request says it is urgent:

1. Bulk-delete or rename indexed URLs.
2. Redirect unrelated old URLs to the home page.
3. Push directly to `main` or skip required checks and Preview before release.
4. Change the domain, nameservers, DNS provider or ownership accounts.
5. Delete or replace robots, Sitemap or canonical generation logic.
6. Add `noindex`, `nofollow`, `index: false` or `follow: false` without explicit approved scope.
7. Commit secrets or expose private values through `NEXT_PUBLIC_*`.
8. Delete `package-lock.json` or perform an unscoped dependency update.
9. Modify D1, visitor collection or lead data without a backup.
10. Modify forms, email delivery or WhatsApp behavior without end-to-end tests.
11. Rewrite Git history or use destructive rollback commands.
12. Copy published content from another owned website.

## 3. Written approval required

The change request must name the affected URL or system before work begins when a task includes:

- a new top-level route or navigation/footer entry;
- global canonical, hreflang, structured-data, robots or Sitemap logic;
- third-party analytics, advertising, chat, heatmap or A/B scripts;
- forms, email, WhatsApp, D1, API routes or tracking;
- dependency, framework, Cloudflare or Vercel configuration changes;
- removing any existing page;
- more than 20 changed files.

Approval must be specific. “Agree”, without the stated scope in the same task context, is not sufficient for a high-risk action.

The written approval threshold is **more than 20 files**, including the scope record and counting both paths of a rename. For 21 or more, record a task-specific reference to the owner's written approval in `largeChangeApproval` and its file limit in `approvedFileLimit`. The independent 260-file ceiling in `ops/site-baseline.json` still applies. Exceeding it also requires a separately authorized `SITE_OPS_APPROVED_LARGE_CHANGE=1` exception. Neither a higher baseline nor an environment flag replaces written approval. Reviewers must check the actual evidence.

## 4. Change and release criteria

### Scope

- Follow the current [six-site rules](https://github.com/HCJJY123/six-sites-ops/blob/main/AGENTS.md) for ownership, duplicate work, locks, approvals and release windows. CG implements. AG reviews independently and handles Semrush. Historical logins do not authorize CG or automated CG tasks to access Semrush. Confirm the clean working scope and current production base before branching as `cg/OPS-YYYYMMDD-XXX-<slug>`. Preserve unrelated changes.
- Use one `ops/change-request.json` per task. Record `taskId`, goal, current authorization source and limits, allowed paths, categories, affected URLs or systems and the rollback commit (verified branch base). Replace historical entries for each new PR. A draft scope, matching paths and passing CI confer no release authority.
- Keep changes focused. Back up live HTML before editing indexed pages. Never rewrite a data file for one record. New pages need metadata, internal links, Sitemap inclusion and `keyword-map.csv` ownership.

### Verification

- Select local checks based on risk. Reuse passing results for the same revision. The PR guard checks scope against the base and runs SEO, links, lint and build checks for site or tooling changes. PRs limited to Markdown documentation and the scope record still require scope checks. Manual verification runs all checks. Keep a Draft PR until all required evidence and approvals are present.
- Before production require passing `npm run ops:check`, SEO and link audits, lint and build with no new errors or warnings. Verify the matching Vercel Preview with `npm run ops:verify -- --origin=https://<preview-host>`, structured data, desktop (1440×900), mobile (390×844) and affected conversion paths. Preview verification is separate from automatic PR checks.
- End-to-end conversion tests must use isolated test recipients and data. Block real deliveries, lead creation in production, advertising conversions and tracking pollution. If isolation cannot be confirmed, hold the affected release. Never submit fake inquiries.
- Require independent review, shared release lock and owner approval of the exact PR head before merging. A new head requires fresh approval. Observe the shared six-site daily limit and existing observation windows.

### Release evidence

- Record deployments and rollbacks once in the append-only `CHANGELOG_OPS.md`, linking the primary record, approved revision, checks and rollback target. Routine edits and draft checks do not need a duplicate entry.
- Verify direct HTTP 200 responses for changed URLs, approved redirects, canonical, H1, indexing, Sitemap counts and affected conversion paths safely. Coordinate independent production review and submit genuinely new URLs only through authorized channels. Record SEO baselines and 14/28-day outcomes in the shared task.

## 5. SEO and conversion protections

- One primary keyword per URL; no duplicate non-empty primary keywords in `keyword-map.csv`.
- Do not create a new page when an existing page already owns the same search intent.
- One visible H1 per page unless a known legacy exception is documented in `ops/site-baseline.json`.
- Every indexable page needs title, description, self-canonical and at least one internal link.
- Visible FAQ content and FAQ structured data must match.
- Product `Offer` data must not invent price or availability.
- Existing inquiry, email and WhatsApp paths have higher priority than cosmetic changes.
- Traffic alone is not success. Qualified inquiries and their source pages are the primary conversion signal.

## 6. Rollback rule

Under the applicable release authorization and locks, use Vercel Instant Rollback for an active outage, then use `git revert <commit>` so history remains auditable. Never use `git reset --hard` or restore an entire old site version to fix one page.

## 7. Required repository records

- `ops/change-request.json`: approved scope for the current branch.
- `ops/site-baseline.json`: protected production URL and Sitemap baseline.
- `keyword-map.csv`: URL-to-primary-keyword ownership.
- `CHANGELOG_OPS.md`: append-only deployment and rollback history.
- `.github/workflows/site-ops-guard.yml`: required Pull Request check.

Resolve conflicts affecting scope, approvals or safety before writing to the affected resource. Continue independent read-only work.
