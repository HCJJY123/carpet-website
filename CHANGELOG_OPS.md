# Site Operations Changelog

This file is append-only. Do not delete or rewrite historical entries.

## 2026-11-11 — Office carpet tile renovation RFQ guide candidate

Deepen the existing `/blog/office-carpet-tiles-renovation-cycle-procurement-guide` rather than create a competing carton calculator or office-renovation URL. Preserve its canonical and 2026-08-14 publication date; add a direct answer, zone schedule, transparent net-area/pieces/cartons/retained-stock workflow, occupied-site phase matrix, rolling-chair evidence boundary, comparable supply-scope matrix, copyable 11-field RFQ brief, six FAQs and an article-specific contact prefill. Existing images remain and are labeled illustrative; no generated evidence image is added.

Branch `content/office-renovation-rfq-20261111`; rollback `7f100f21c828a8aff5fd585294d620880ded9e41`. Required Semrush relay returned a 401 expired-login response and the authorized fallback stopped at an empty login form, so no Semrush metrics or AI Visibility result is claimed. GSC connector returned `payment_required`; no current GSC data is claimed. Exact research, evidence boundaries and monitoring are in `ops/office-renovation-rfq-growth-20261111.md`. Local checks, Preview, PR and exact-SHA production approval remain pending at this stage.

Local acceptance completed: Site Ops Guard, ESLint, SEO/link/asset/placeholder audits, `git diff --check`, TypeScript and the 226-page production build passed. Local production HTTP QA passed `ops:verify`; the updated canonical returned 200 with one H1, exact title, self-canonical, no noindex, visible direct answer and arithmetic boundary, original/modified dates, FAQPage data, article-specific CTA parameters and root-sitemap lastmod `2026-11-11T00:00:00.000Z`. No inquiry was submitted. Local Chromium screenshot capture was blocked by the runtime process-socket restriction, so desktop/mobile visual acceptance remains a Preview gate rather than a completed claim.

Draft PR #137 opened with head `d87d8ca078933670ae824d4201b7470376b76adc`. Vercel Preview `dpl_BqJs2wqbeyFvn7wi4NKeFuYiJBxp` reached READY and the GitHub Site Ops Guard run `42937518657` passed. Public Preview `ops:verify`, exact metadata/body/FAQ/CTA/sitemap checks and a browser desktop-width visual check passed. The browser organization blocks DevTools, so an exact 390 px device-emulation visual was not completed; source responsive classes, build and HTTP checks passed, but mobile visual acceptance remains open. PR stays draft and unmerged; production and index notification remain unchanged.

## 2026-11-02 — Carpet tile RFQ and tender-response guide

Owner requested an integrated B2B growth and daily content release. Deepen the existing `/blog/commercial-carpet-tile-rfq-checklist-b2b-buyers` rather than adding a competing tender/submittal URL. Preserve its canonical, original publication date, author and existing illustrations; add a direct requirement/response matrix, explicit response statuses, alternative/deviation workflow, construction-matched evidence boundary, FOB Tianjin supply responsibility table, copyable brief, six FAQs and article-specific contact prefill. Add one contextual reverse link from `/products/carpet-tiles`. Record keyword ownership and notify only this substantively updated canonical after verified production.

Branch `content/tile-rfq-tender-response-20261102`; rollback `74e554e97194295b27c98621c93f7c0676c4bc1f`; exact research, evidence boundaries, image decision, validation plan and monitoring are in `ops/commercial-carpet-tender-response-growth-20261102.md`. No form/tracking behavior, product claim, price, MOQ, sample format, certification or delivery promise changes. Local validation, Preview, PR, merge, production and notification are pending at this stage.

Local acceptance completed: Site Ops Guard, ESLint, SEO/link/asset/placeholder audits, `git diff --check`, TypeScript and the 226-page production build passed. Local production HTTP/semantic checks passed the updated article, category, contact URL and sitemaps, including one H1/self-canonical, indexability, exact dates, six FAQ pairs, rendered evidence links, category reverse link, article-specific CTA and 11 article images. No inquiry was sent. Preview, exact-head PR checks, merge, production and one-canonical notification remain pending.

## 2026-10-23 — Sitewide SEO basics repair (release candidate)

Owner requested execution and production release of the reviewed SEO fixes. Branch `seo/site-basics-20261024`, rollback commit `534dcd9bfc611a95e7acdd3cb950dbd5861fb568`; exact scope is in `ops/change-request.json`. Production responses for 42 affected pages and two sitemap endpoints were captured before editing in the backup manifest. One previously linked target returned 404, as expected.

- Replace four confirmed 404 links with existing, HTTP 200 destinations. Link the 19 previously zero-inbound sitemap pages through product-line cards, Russian and German contextual pages, a wholesale trade guide cluster, Resources and About; add one Resources footer entry and a Solutions-to-Applications link.
- Add visible paths and matching BreadcrumbList markup to Products, its five product lines, Resources and Solutions. Keep Organization/Product/FAQ templates and every indexed URL and canonical intact.
- Record the substantive 14 carpet-tile detail rewrites from the prior release as 2026-10-23 in both root and product sitemaps; refresh dates for changed hubs and broken-link sources in their relevant sitemap endpoints. Correct EcoCore keyword ownership from an unverified PVC-free claim to a PE-backing description. Shorten the About meta description.
- Preserve the current client-side language correction on localized routes; no root SSR layout refactor. Product rich-result Offer/review eligibility is not claimed because verified offer or review data is absent. GSC submission remains unverified because the currently connected GSC property list does not include vcarpets.com.

Local acceptance: `ops:check`, lint, production build, source SEO/link/asset audits and local `ops:verify` pass. Re-crawl: 274/274 sitemap pages HTTP 200, zero orphan pages (was 19), 282/282 distinct internal link targets HTTP 200, no metadata/H1/canonical or JSON-LD parsing gaps, 14/14 revised tile dates match between root and product sitemaps. Forms, tracking, robots, canonical generation, DNS and dependency versions were not changed.

Preview acceptance: Vercel deployment `dpl_FR93G4AdZyq4KJJmW9zNk5P1pdd2` for head `712abb956ad25425cddda697cad0859c81bd9f84` is READY; `ops:verify` passes against its public URL. Twenty scoped Preview pages return 200 with one H1/self-canonical/no noindex; root sitemap has 274 URLs, product sitemap 35, and both carry 14 matching revised tile dates. Browser navigation confirms Products → Office Carpet Tiles → project quote form with the product prefilled, without a test lead submission. Desktop product-directory screenshot shows the visible breadcrumb and product-line cards; responsive grid classes were reviewed, but this browser did not expose a mobile viewport screenshot. GitHub Site Ops Guard run `39996651566` passed. GSC Wizard refuses all calls because its subscription has ended, and the other connected GSC organization does not contain `vcarpets.com`; no GSC submission is claimed. Merge and production verification pending.

Production verification: PR #105 merged as `5397a04c00c42d07f6c99ba777af41dc8a625259`. Vercel production deployment `dpl_DND6fzshtMZ689iZxYe3WxgqaGbU` is READY and aliased to `www.vcarpets.com` and `vcarpets.com`. Live `/products` returns 200, contains the new product-line link, and identifies that deployment. All 42 indexed page responses captured in the pre-release manifest returned HTTP 200 without unexpected redirects; each had one canonical, one H1, no noindex, parsed JSON-LD and the matching deployment marker. Root sitemap returned 274 URLs and product sitemap 35, each with 14 revised tile dates. Production `ops:verify` passed. No real customer lead was submitted. The unavailable GSC property and mobile viewport screenshot remain follow-up verification items; neither is reported as completed.

## 2026-10-08 — Printed broadloom repeat and seam planning

Owner explicitly authorizes publication and requests Vcarpets brand spelling for new content. Add one original buyer guide at `/blog/printed-broadloom-pattern-repeat-seam-planning` and a next-step backlink from the existing printing technology guide. Existing Blog listing and sitemap generation include the new record; no global SEO algorithms changed. Reuse the labeled P08 application illustration, no new generated assets. No product numbers, customer cases, certification or delivery promises added. Uploaded buyer data remains private; it supplies anonymized procurement questions only. Cinema product refresh and Philippine entertainment page remain unpublished pending supply/sample evidence.

Branch `content/pattern-repeat-guide-20261008`; rollback `f23cfa3b6588ebb47209f3f647465747d4cabb48`. Production HTML for existing printing article, Blog index and Blog sitemap backed up before editing. Scope and keyword ownership recorded; checks and Preview acceptance pending. No conversion-system modifications or real inquiry submission.

## 2026-10-04 — Existing tile RFQ procurement guide (local candidate)

Scope: `/blog/commercial-carpet-tile-rfq-checklist-b2b-buyers` only, with its inherited Blog list and existing sitemap metadata. Add quantity-unit/packing and ownership tables, copyablebuyerbrief, accurate form/file-transfer guidance, links back to existing PP/bitumen products and actual descriptionmetadata. No newURL/assets, no forms/tracking or globalSEOchanges. Keep published title/H1/canonical/author and currentimages; reviewdate2026-10-04 applies only to thisguide.

Authorization: owner continuous-growth instruction permits evidence-based localimplementation and preview; no commit/push/productionpermission inferred from priorPR62. Base/rollback9b1cfdad96a280898b03de1c80e06ff7b7028583; branchcontent/tile-rfq-procurement-20261004. Evidence/priority/monitoring in existing `ops/content-growth-20260930.md`; freshsnapshot/evidence under `/Users/haochangjian/Downloads/vcarpets-rfq-growth-qa-20261004/`. Sourceimplemented; localacceptancepending. Notdeployed.

**Local acceptance completed:** Ops scope/runtime, SEO/link audits, lint (zero errors; one unchanged ProductImage warning), production build and diff check pass.58unrelated article exports unchanged; title/H1/URL/images preserved.62internal URLs and25image resources200; Blog59/root261 URL sets retained with only scopedreviewdate updates.375/390/768/1440 table layout passes, actual390/1440 RFQ productprefill and productcard navigation pass; no real inquiry or console error. State: locally verified, awaiting deployment authorization; no commit/push/PR or production changes.

**Release stage authorized 2026-10-04:** Owner explicitly requested deployment after receiving local acceptance. Authorize commit/push, PR/Preview and merge through normal required checks for this scoped candidate. Preserve the prior stage record; production success must be independently verified after ready deployment. No authorization for unrelated pages or tracking.

## 2026-10-03 — Shared image preview click-again close (local only)

Owner requests all existing zoomable images close when the enlarged image is clicked again. Shared ImageProtection capture handler now excludes its own preview; removing the inner propagation blocker lets the enlarged image close through the existing backdrop handler. X and Escape remain, prior inline body overflow is restored on close, original page scroll remains untouched. Existing detail-route eligibility and linked/button image exclusions are unchanged. No content, assets, forms, tracking, navigation or SEO changes.

Base/rollback:7c772df99a9b7966eba1d5e4b74e7975bda3564b. Branch:fix/image-preview-click-toggle-20261003. Local acceptance pending. Not committed, pushed or production deployed; prior release permission does not authorize this new deployment.

**2026-10-04 release authorization:** Owner explicitly requested commit/deployment of this image-toggle fix. Local production build and Ops passed; lint has zero errors and the sole pre-existing ProductImage.tsx:43 warning. EcoCore390/1440 browser checks verify image-click/X/Escape/backdrop close and restored scroll/overflow across four open/close cycles per width. Additional scope and Preview/production acceptance will be recorded with PR release evidence; no claim of live completion before actual deployment.

## 2026-10-03 — PP/bitumen tile product content and owner-image Preview

**Authorization:** Owner explicitly requested repository implementation and PR/Preview. Do not merge or deploy production.

**Scope:** Existing `/products/carpet-tiles/pp-bitumen-backed-office-carpet-tiles`, its product data record and automatic `/products/carpet-tiles` card. Use four owner-provided JPEGs, actual tile stack hero and three application views;12 hashed AVIF/WebP files with full-square composition, append-only responsive entries. No competing product URL, Blog or Qatar page.

**Facts and conversion:** Brand Name and page-localProduct.brand use Vcarpets. No source brands, reviews, unverified certification/antimicrobial/washable/outdoor claims or marketplace numerical promises. Existing project quotation/MOQ/lead-time/availability values and conversion logic unchanged. Product describes layout, sample approval, packing assumptions and RFQ preparation. Gallery and share references derive from one exact product record. All old assets retained.

**Rollback/evidence:** Base36a051b4460416293232e6683430b5310b87c11f; detailed record `ops/pp-bitumen-product-preview-20261003.md`; backups/tests under `/Users/haochangjian/Downloads/vcarpets-pp-bitumen-preview-evidence-20261003/`. Local and Preview acceptance pending; no production completion claim.

**Local acceptance:** Ops/runtime, SEO/link audits and webpack build passed; lint zeroerrors and onepre-existing ProductImage warning. Detail/category200,12newresource hashes matched,76internal targets200;30product sitemapURLs preserved;brandVcarpets/OG/Twitter/Productimage/6visibleFAQ checks passed. Product/category eightviewport checks375/390/768/1440 and category-to-detail, quote/productprefill and sample navigation passed; no real form submission or observedconsoleerrors. Preview pending; owner has not authorized production.

## 2026-10-01 — Hotel submittal evidence review (local / Preview candidate)

- Reuse /blog/hotel-carpet-procurement-documents-checklist instead of adding a competing hotel specification URL. Add a hotel-zone matrix, construction-matched report review matrix, direct answers, missing-evidence workflow and dated primary-source links.
- Correct generic ASTM-certified footer text, shared homepage/company-profile certification badges, the About blanket certification sentence and a positive fire-rating fallback when construction information is absent. Do not alter actual product specifications, pricing, delivery promises or company identity.
- Connect corridor product, certificate review and technical-document hub to the existing guide and existing RFQ/sample paths. Reuse existing images; no new generation or additional deferred assets released.
- Preserve canonical, robots, sitemap and Schema generation logic; existing metadata handles content-review dates. Extend runtime verification without lowering gates. No form, contact, tracking, DNS or dependency changes.
- Authoritative public method/program descriptions explain document review only; they do not establish certification of VCARPETS products. Individual performance reports and numerical claims remain pending source-evidence matching.

**Rollback point:** `a2d04755391fb33e8b71afe2b305ad432a9c3618`

**Status:** Build/TypeScript, lint (one pre-existing warning), source audits and local HTTP QA passed: 11 pages, 103 linked destinations, 78 image URLs, unchanged 261-entry root sitemap and retained About alias redirect. Browser navigation was not executed because automatic approval review failed; no bypass was attempted. Actual mobile/desktop visual and CTA-click checks, PR and public Preview gates remain pending. Not merged or deployed. Exact scope, evidence and dependencies: ops/hotel-document-evidence-20261001.md. Prior PR #58 production records are preserved below.

Final-candidate follow-up: the footer-wrap rebuild passed; a fresh port-3041 server passed the same 11-page / 103-link / 78-image HTTP QA with zero failures and ops:verify. Visual and CTA-click checks remain blocked; no new production deployment is implied.

Visual acceptance follow-up: browser navigation to the public Preview returned a connection reset; the same browser successfully opened the local candidate. A 390px bottom-of-page screenshot exposed overlap between the revised footer badge and the existing floating controls. Add mobile-only bottom clearance in Footer without changing control behavior or desktop spacing. Rebuild and final-candidate acceptance are required; this is not a production release.

Final local acceptance: mobile footer clearance is fixed; corrected production build, source audits and local ops:verify passed. Eleven scoped pages at 390px and 1440px (22 checks) have no document-level overflow or broken images; 262 image elements loaded. Table gesture and 12 actual guide/product/document/quote/sample navigation checks passed after waiting for the existing hash-scroll to settle. Hotel product context reaches the quote form; no inquiry was submitted. Local HTTP regression passed 11 pages / 103 link targets / 78 image URLs. Public Preview browser access still resets; refresh corrected-head CI and public Preview HTTP guard, then seek owner production authorization. Local visual checks are not public Preview or production checks. Evidence: ops/hotel-document-evidence-20261001.md.

## 2026-10-01 — Production verification of content cluster (PR #58)

- Merged validated head d6adbe0068d05bf56f42e06693b013054e05ccd9 through PR #58 as a2d04755391fb33e8b71afe2b305ad432a9c3618; Vercel Production deployment 6772070075 completed successfully. Verified live www.vcarpets.com separately.
- Production QA: 13 pages, 96 internal-link destinations and 100 public image files passed. Root sitemap: 261 entries. No detected changed-page 404, soft-404 signature, missing image, broken link, duplicate title/H1 or JSON-LD parsing/structural error. No accidental noindex or historical enterprise identity in the checked page set.
- Production browser checks: 13 pages at 390px and 1440px (26 checks), no horizontal page overflow, loaded illustrative images, responsive AVIF delivery and internally scrolling mobile tables. Existing RFQ/sample entry points retained; no real inquiry submitted.
- Actual production RFQ click reached the existing quote-form anchor with the project context populated. Supplemental homepage/About/Contact/Privacy/Cookie identity checks passed. No customer details entered or lead submitted; form delivery and lead quality remain untested.
- Full 2026-10-01 delivery ZIP contains matching source bytes for the 12 deployed illustrations. The remaining 31 assets stay deferred; no additional page or image release is implied by receipt of the archive.
- IndexNow production run 36789107690 succeeded; IndexNow and Bing each accepted 260 URLs with HTTP 200. Acceptance does not prove indexing, ranking or AI recommendation. Local Vercel CLI could not access the deployment's owning team; the exact production SHA is evidenced by GitHub deployment records.
- Post-production documentation only; these ledger edits are not part of the deployed application SHA. Evidence and limitations: ops/content-growth-20260930.md and /tmp/vcarpets-cluster-production-qa-20261001.json.

**Rollback point:** `e05f901b4e1ffa82b70d25cf1fe787ac3f99e743`

## 2026-09-30 — Product, application and procurement content cluster

- Retain incumbent URLs for five priority commercial product themes; add project-selection questions, sample/quote links and 12 versioned Accio illustrations across the cluster.
- Publish two explicitly hypothetical Project Planning References and one fiber comparison guide. Expand the existing backing, 50x50 specification, MOQ and RFQ guides instead of creating competing URLs.
- Add bidirectional product → planning reference → guide → existing RFQ/sample paths. Add visible Projects hub entries, consistent Article/Breadcrumb data, native-ratio responsive WebP delivery and existing sitemap integration.
- Set the new planning-reference and changed hotel/hub sitemap dates through the existing static metadata dictionary rather than inheriting the historical default date.
- Extend the existing runtime guard to verify all affected content destinations and their visible illustration/planning labels on Preview and production.
- Do not publish the remaining 31 delivered assets, customer data, invented projects or new performance/price/certification promises. Retain actual product/gallery images and annotate illustrative visuals.

**Rollback point:** `e05f901b4e1ffa82b70d25cf1fe787ac3f99e743`

**Local validation:** Ops scope/runtime guards, build, TypeScript and SEO/link/asset audits passed. Lint has zero errors and one pre-existing ProductImage.tsx warning. Scoped runtime QA passed for 13 pages, 96 internal links and 100 image files; all 13 pages were checked at 390px and 1440px with no page overflow. AVIF/WebP responsive delivery uses the existing manifest, with 44 variants of each format and unchanged global optimizer configuration. Production remains gated on PR, CI and public Preview; subsequent release evidence is recorded in the PR timeline. See `ops/content-growth-20260930.md` for exact mappings and limitations.

## 2026-09-20 `domain-migration-vcarpets-20260920`

**Type:** Public domain migration / technical SEO / redirect preservation

**Scope:** Move the canonical public origin from `www.vishomecarpet.com` to `www.vcarpets.com` while preserving existing paths, query parameters, page content, inquiry flows, email identity and WhatsApp behavior. Add application-level 308 redirects for both old hostnames once those domains are attached to the same Vercel project.

**Changed systems:** Canonical and metadata origin, Open Graph and JSON-LD absolute URLs, hreflang/source URLs, split sitemaps, robots host and sitemap entries, `llms` files, `ai-sources.json`, product-feed generators, IndexNow host, visitor-intelligence origins and production URL references.

**Preserved:** `sales@vcarpets.com`, all published paths, existing page content structure and legacy PDF files. Legacy PDF links remain safe because the old hostnames redirect path-for-path after DNS/Vercel configuration.

**Manual release steps:** Attach `www.vcarpets.com`, `vcarpets.com`, `www.vishomecarpet.com` and `vishomecarpet.com` to the Vercel project; set the new `www` host as primary; configure DNS/HTTPS; verify old-host redirects; update Search Console and Bing properties; perform Change of Address only after redirects are live.

**Rollback point:** `391e9f9`

## 2026-09-22 — Microsoft privacy and tracking compliance hardening

- Split optional consent into independently controlled Analytics and Advertising categories with Accept All, Reject Non-Essential, Cookie Preferences and footer reopening.
- Block Microsoft UET, Google Ads, GA4, Clarity, optional GTM and optional Yandex until the applicable consent category is granted; preserve denied signaling and reload after consent withdrawal so previously loaded optional scripts stop running.
- Remove raw inquiry PII, full URLs, query strings and contact destinations from browser analytics, advertising, UET, Clarity, dataLayer and visitor-beacon payloads while preserving server-side lead delivery.
- Rebuild `/privacy-policy`, add `/cookie-policy`, add prominent global footer legal links and retain adjacent form privacy disclosures.
- Add a server-side visitor-payload allowlist and document remaining provider-account, retention, mailbox and public Preview verification as UNVERIFIED until separately evidenced.

**Rollback point:** `0bebf0b221225a802d84c5bb7c63d5df980cc6c7`

**Release gate:** Preview and Pull Request only. Do not merge or deploy production until the compliance QA matrix has no unresolved P0 failure and the owner approves release.

## 2026-09-21 — Entry-page responsive hero delivery

- Added content-hashed responsive AVIF delivery for the Contact hero, commercial carpet tile landing hero and second homepage carousel slide while retaining a WebP fallback and each source file.
- Preserved the existing layouts, crops, text, URLs, forms, tracking and CTA behavior; only image delivery and next-slide preparation change.
- Added 480px, 960px and desktop AVIF variants. Desktop AVIF sizes are 141,688 bytes for Contact, 219,825 bytes for commercial carpet tiles and 111,769 bytes for the hotel-corridor carousel slide, representing 66.6%, 48.7% and 31.0% reductions from their source WebP files.
- Contact opts into the responsive PageHero renderer, the commercial landing page uses the existing responsive product-image path, and the homepage prepares the next slide during browser idle time at low priority before the four-second rotation.
- Preserved the first homepage slide as the only high-priority carousel image. Fingerprinted derivatives continue to use the existing one-year immutable cache rule.

**Affected URLs:** `/`, `/contact`, `/commercial-carpet-tiles`

**Rollback point:** `fc1e90f7839a3651e8ff04267ed5bf6829269aa0`

**Verification:** Source-versus-optimized visual comparison passed. `npm run ops:check`, full lint, SEO/link/asset audits and `npm run build -- --webpack` passed; lint retains one pre-existing `ProductImage.tsx` `<img>` warning and no errors. `npm run ops:verify -- --origin=http://127.0.0.1:3022` passed. All three changed pages and all 12 generated assets returned local HTTP 200, the asset byte counts matched disk, and fingerprinted assets returned the one-year immutable cache header. Browser validation at 390px and 1440px confirmed responsive AVIF selection, eager/high priority for both page heroes, low-priority idle preparation of the next carousel slide, successful second-slide switching and no horizontal overflow.

## 2026-09-21 — Sample approval illustration refresh (Preview only)

- Scope: `/blog/commercial-carpet-sample-approval-checklist` and its shared cover thumbnails; no new route or changed canonical, inquiry flow, tracking, homepage or Contact image.
- Replaced four existing illustration references using supplied Accio PNGs; retained source PNGs and old delivery files. Actual originals are 1536×1024 (3:2), not the supplier's declared 2048×1152. Full compositions are contained inside the existing 16:9 article containers; optional per-block fit defaults to the previous cover behavior for all other posts.
- Added matching English alt text and explicit AI-generated illustration captions. No images are presented as actual products, factory/client evidence, measurements or certifications.
- Generated content-versioned 640w/1536w AVIF and 1536w WebP fallback assets using a scoped, append-only manifest generator. Preserved the September 10 publication date; updated the modification date to September 21, which the existing sitemap and Article schema consume.
- Delivery report: `docs/performance/sample-approval-images-20260921.json`. Desktop AVIF files are 136–294 KB; texture-heavy comparison/backing images exceed the nominal 180 KB budget to retain yarn detail. Mobile AVIF files are 30–63 KB. WebP fallback is a single full-width asset, not a second responsive size set.
- Base and rollback reference: `ce0a3df47da7d55b8210f7c61cc01841b3718dd3`; live HTML snapshot retained outside the repository before editing.
- Validation and release status will be appended after checks. Owner authorization is required before merging or publishing to production.
- Local validation: scope guard (20 files), lint (zero errors; one pre-existing ProductImage warning), SEO/link/asset audits, diff whitespace check and production build passed. Local production HTTP checks verified all 12 new assets, expected bytes and immutable cache headers; Article publication/modification dates and canonical remain consistent. The blog index lists this guide in compact text cards, so no missing index thumbnail needs adding. At 390px and 1440px viewport settings the article has no document-level horizontal overflow; the first image is eager/high and the three body images are lazy/low with contain fit. No real inquiry was submitted, and no performance score or production release is claimed.

## 2026-09-20 — VCARPETS public brand identity update

- Replaced public VISHOME/Vishome/Vishomecarpet brand references with `VCARPETS` across runtime pages, localized content, shared navigation, footer, forms, metadata, structured data, feeds, AI source files and outreach assets.
- Updated the public legal company name to `VCARPETS Global Commercial Carpet Co., Ltd.` and all public business mail links and displayed addresses to `sales@vcarpets.com`.
- Updated the actual SVG wordmarks and logo accessibility text while preserving the existing V mark, subtitle, colors, layout, paths and responsive structure.
- Regenerated and refreshed all seven public procurement PDFs, including embedded author metadata and visible worksheet labels.
- Preserved old-domain matching only in redirect logic and migration audit tooling; no product, blog, market or download URL paths were renamed.

**Validation target:** Public pages must render VCARPETS identity, `https://www.vcarpets.com` canonical signals and `sales@vcarpets.com`; actual mailbox delivery and third-party recipient settings remain account-level checks.
## 2026-09-20 — Restore Microsoft Advertising UET tag

- Mounted UET tag `97259674` in the root layout so the loader is present on every page and no longer depends on deferred marketing enhancements.
- Always load the UET script with consent defaulted to `ad_storage: denied`; update it to `granted` only after Accept Analytics, while preserving Google Analytics, Google Ads, Clarity, Yandex, attribution, inquiry and WhatsApp behavior.
- Added non-PII UET custom events for successful lead forms, high-intent leads, email, WhatsApp, phone and sample-box interactions.
- Documented `NEXT_PUBLIC_MICROSOFT_UET_TAG_ID=97259674` in `.env.example` for repeatable deployments.
- No URL, layout, redirect, third-party account ID or database table changes.

**Verification:** `npm run ops:check`, `npm run lint` and `npx next typegen && npx tsc --noEmit` pass. Production build requires network access to the existing Google Fonts configuration in the current environment.

## 2026-09-10 `content/uk-education-procurement-wave-20260910`

**Type:** B2B content growth / country procurement / AI-readable discovery / planning tools

**Scope:** Added a UK school and university carpet tile procurement guide, a UK education carpet tile supplier page, a standalone commercial carpet sample approval checklist, a broadloom waste calculator and a hotel carpet project checklist. Reused the existing carpet-tile RFQ calculator for quantity planning instead of creating a duplicate URL.

**Changed URLs:**

- `/blog/uk-school-university-carpet-tile-procurement-guide`
- `/uk/education-carpet-tile-supplier`
- `/blog/commercial-carpet-sample-approval-checklist`
- `/tools/broadloom-carpet-waste-calculator`
- `/tools/hotel-carpet-project-checklist`

**Why:** Close the next verified procurement-intent gaps for education flooring, sample approval and hotel project planning while giving search engines and AI assistants bounded, internally linked sources.

**Rollback point:** `67eef81`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack`. Content uses project-specific confirmation language and does not claim local stock, local entity, named clients, statutory compliance or guaranteed delivery.

## 2026-09-08 `chore/align-sitemap-ops-baseline-20260908`

**Type:** Operations / SEO protection baseline

**Scope:** Align production verification with the existing split sitemap architecture; no public page or UI changes

**Changed URLs:** None

**What changed:** Updated `ops/site-baseline.json` so the Site Ops Guard checks the root sitemap and all published split sitemaps using their current protected minimum counts. The root sitemap intentionally contains seven root-only URLs; product, page, project, resource, blog and market URLs are checked through their dedicated sitemap endpoints.

**Why:** Production verification was incorrectly treating the root sitemap as a legacy 132-URL monolith and failed even though all split sitemaps were healthy.

**Rollback point:** `67eef81`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run build -- --webpack`, and `npm run ops:verify -- --origin=https://www.vishomecarpet.com`. No production content, form, tracking, URL, robots or canonical logic is modified.

## 2026-09-08 `seo/phase-4-discovery-freshness-20260908`

**Type:** Technical SEO / AI-readable discovery / sitemap freshness / indexing support

**Scope:** Refreshed last-modified signals for the updated manufacturer, product, country-market and Singapore pages. Updated `llms.txt` and `llms-full.txt` from the stale 2026-08-31 review date to 2026-09-08 and added direct references to the high-exposure commercial carpet, hotel broadloom, nylon tile, manufacturer and country procurement pages. Added a machine-readable AI source record describing the same official pages and their citation boundaries. No UI styling, public URL, form, analytics, robots policy, canonical logic, image bytes or deployment configuration changed.

**Changed URLs:**

- `/sitemaps/pages.xml`
- `/sitemaps/products.xml`
- `/sitemap-markets.xml`
- `/llms.txt`
- `/llms-full.txt`
- `/ai-sources.json`

**Why:** Make already-published content easier for search crawlers and answer engines to discover as recently reviewed, while giving AI tools a direct, bounded source path for commercial carpet procurement questions.

**Rollback point:** `85523b8`

**Verification:** `npm run ops:check`, `git diff --check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack` passed. Lint reports one existing `ProductImage.tsx` `<img>` warning and no errors.

## 2026-09-08 `content/phase-3-country-procurement-clusters-20260908`

**Type:** Country-market content cluster / local procurement intent / SEO / GEO

**Scope:** Extended existing Philippines, Australia, Bulgaria, Canada and Poland commercial carpet supplier pages from the current production baseline `85523b8`. Added local project triggers, application and climate checks, buyer search wording, sample and technical approval guidance, delivery-access planning and complete RFQ fields. No new URL was created; existing country-market paths, UI styling, product records, forms, analytics, canonical, robots and sitemap logic remain unchanged.

**Changed URLs:**

- Updated `/ph/commercial-carpet-supplier-philippines`
- Updated `/au/commercial-carpet-supplier-australia`
- Updated `/bg/commercial-carpet-supplier-bulgaria`
- Updated `/ca/commercial-carpet-supplier-canada`
- Updated `/pl/commercial-carpet-supplier-poland`

**Why:** Improve local search-to-answer relevance and give commercial buyers a clearer path from country-specific queries to product comparison, sample approval and a qualified project RFQ.

**Rollback point:** `85523b8`

**Verification:** `npm run ops:check`, `git diff --check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links` and `npm run audit:assets` passed. Lint reports one existing `ProductImage.tsx` `<img>` warning and no errors.

## 2026-09-08 `seo/phase-2-procurement-intent-20260908`

**Type:** High-exposure page content / procurement intent / SEO / GEO / inquiry support

**Scope:** Extended the current production baseline `85523b8` with procurement-first decision guidance on commercial carpet tiles, hotel wall-to-wall broadloom, nylon office carpet tiles, the commercial carpet manufacturer page, and the Singapore commercial carpet supplier page. Added buyer-language sections covering application fit, fiber and backing, rolling-chair traffic, replacement stock, pattern approval, subfloor and installation checks, RFQ fields, packing, delivery access and phased handover. Preserved existing URLs, UI styling, forms, analytics behavior, product facts, robots, sitemap and canonical logic.

**Changed URLs:**

- Updated `/products/carpet-tiles`
- Updated `/products/wall-to-wall`
- Updated `/products/carpet-tiles/nylon-office-carpet-tile`
- Updated `/commercial-carpet-manufacturer`
- Updated `/sg/commercial-carpet-supplier-singapore`

**Why:** Improve search-to-answer relevance for high-impression B2B queries such as `50x50 carpet tiles`, `wall-to-wall carpet for hospitality`, `nylon carpet tiles`, `commercial carpet manufacturer` and `commercial carpet supplier Singapore`, while giving qualified buyers clearer paths to samples and comparable RFQs.

**Rollback point:** `85523b8`

**Verification:** `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack` passed. Lint reports one existing `ProductImage.tsx` `<img>` warning and no errors.

## 2026-09-08 `fix/lead-attribution-reliability-20260908`

**Type:** Lead delivery reliability / attribution / conversion measurement

**Scope:** Repaired the inquiry funnel from the current production baseline `85523b8`. Form conversion events now depend on a successful `/api/lead` response and confirmed email delivery. Product CTA clicks, WhatsApp, email, phone, sample and Thank You page events remain measurable as GA4/Clarity micro-events instead of standalone Google Ads lead conversions. First-party funnel signals continue to record locally without requiring analytics consent, and contact CTA source propagation works independently from analytics event collection. No UI styling, content, SEO URLs, WhatsApp destination, email destination, database schema, robots or sitemap behavior changed.

**Changed URLs:**

- Updated `/api/lead` behavior only; no public page URL was added, removed or redirected.

**Why:** Prevent false or duplicate lead conversions, preserve product-to-contact attribution, and show an error when Formspree email delivery fails instead of presenting a false success state.

**Rollback point:** `85523b8`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack`. Validate empty-payload API rejection, successful test delivery through the configured Preview endpoint, product CTA source propagation and conversion-event ordering before PR merge.

## 2026-09-08 `content/uae-hotel-carpet-market-page-20260908`

**Type:** UAE country procurement page / hotel carpet sourcing / SEO / AI-readable sources / image optimization

**Scope:** Added `/ae/commercial-hotel-carpet-supplier-uae` from the current production baseline `cde08b8`. The page covers Dubai and Abu Dhabi hotel procurement intent across guestrooms, corridors, lobbies and ballrooms, with sample approval, technical-submittal, climate, packing and RFQ guidance. Added three UAE-specific illustrative B2B procurement visuals as optimized WebP assets. The images are not represented as customer projects, factory evidence or certification evidence. No existing URL, UI styling, inquiry form, analytics conversion behavior, robots, DNS, email, WhatsApp, database or dependency behavior changed.

**Changed URLs:**

- Added `/ae/commercial-hotel-carpet-supplier-uae`
- Updated `/markets` data output through the shared country-market registry
- Updated `/ai-sources.json`, `/llms.txt`, `/llms-full.txt` and `keyword-map.csv`

**Media:** Added `uae-commercial-hotel-carpet-supplier-hero.webp`, `uae-hotel-carpet-project-sample-review.webp` and `uae-hotel-carpet-shipping-rfq-review.webp` under `public/images/markets/generated/`. PNG source files remain in the Accio media-output directory.

**Rollback point:** `cde08b8`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack`; then validate the UAE URL, canonical, H1, FAQ, CTA, sitemap entry, AI source markers and all three image requests on Vercel Preview before PR merge.

## 2026-08-29 `content/commercial-carpet-tile-cost-guide-20260829`

**Type:** B2B buying guide / total-cost comparison / AI-readable content / image optimization

**Scope:** Added `/blog/commercial-carpet-tile-cost-total-cost-guide` with procurement-safe guidance on material, fiber, backing, packaging, freight, installation, maintenance, replacement stock and RFQ comparison. Added six supplied illustrative images as optimized WebP assets and registered the guide in the official AI source files. No UI styling, inquiry form, analytics conversion behavior, robots, DNS, email, WhatsApp, database or dependency behavior changed.

**Changed URLs:**

- Added `/blog/commercial-carpet-tile-cost-total-cost-guide`
- Updated `/ai-sources.json`, `/llms.txt` and `/llms-full.txt` for source discovery

**Rollback point:** `0b2dac0`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets`, and `npm run build -- --webpack`; validate the new article, six images and AI source markers on the Vercel Preview before PR merge.

## 2026-08-28 `content/poland-bulgaria-office-guides-20260828`

**Type:** Country procurement guide enhancement / image optimization

**Scope:** Updated the existing Poland phased-office-replacement guide and Sofia, Bulgaria high-traffic-office guide with four supplied illustrative WebP images each. The content continues to treat the images as generic B2B guide visuals, not verified customer projects, factory evidence, testing evidence or installation proof. No URL, UI styling, inquiry form, analytics, conversion event, robots, DNS, email, WhatsApp, database or dependency behavior changed.

**Changed URLs:**

- Updated `/blog/phased-office-flooring-replacement-poland-guide`
- Updated `/blog/heavy-traffic-office-carpet-tiles-sofia-fitout-guide`

**Rollback point:** `02ef8f9`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets`, and `npm run build -- --webpack`; validate both updated guides and their eight image paths on the Vercel Preview before PR merge.

## 2026-08-28 `content/commercial-carpet-tile-adhesive-guide-20260828`

**Type:** B2B buyer guide / installation compatibility / image optimization

**Scope:** Added `/blog/commercial-carpet-tile-adhesive-subfloor-compatibility-guide` with procurement-safe guidance on concrete inspection, moisture and pH documentation, backing and adhesive compatibility, mock-up review and RFQ documentation. Added four supplied Accio visuals as optimized WebP assets. No UI styling, forms, analytics, conversion events, robots, DNS, email, WhatsApp, database or dependency behavior changed.

**Changed URLs:**

- Added `/blog/commercial-carpet-tile-adhesive-subfloor-compatibility-guide`

**Rollback point:** `8035e22`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets`, and `npm run build -- --webpack`; validate the article and image paths on the Vercel Preview before PR merge.

## 2026-08-26 `fix/dach-native-localized-route-20260826`

**Type:** International SEO route correction

**Scope:** Registered `/de/gewerbliche-teppichfliesen` as a native localized path in the locale-routing allowlist. No UI styling, inquiry form, analytics, robots, sitemap, DNS or dependency behavior changed.

**Changed URLs:**

- Fixed `/de/gewerbliche-teppichfliesen`

**What changed:** The newly added German page was initially redirected by locale middleware to `/gewerbliche-teppichfliesen`, which does not exist. Added the native localized path allowlist entry so the published German URL returns its own page rather than a 404 destination.

**Why:** Preserve the intended DACH landing page URL, canonical and discoverability after deployment.

**URL mapping:** No URL was removed, renamed or redirected permanently. The existing `/de/gewerbliche-teppichfliesen` URL is restored as its canonical destination.

**Rollback point:** Revert the allowlist addition only if the German landing page itself is removed through an approved URL-change process.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the German URL returns HTTP 200 with its self-canonical after deployment.

## 2026-08-26 `seo/dach-commercial-carpet-tiles-20260826`

**Type:** International SEO / DACH commercial landing page / Sitemap discovery

**Scope:** Added a German-language commercial carpet tile landing page for Germany, Austria and Switzerland, then added all existing localized landing pages to the pages Sitemap. No UI styling, inquiry form, WhatsApp, email, analytics, robots, DNS or dependency behavior changed.

**Changed URLs:**

- Added `/de/gewerbliche-teppichfliesen`
- Updated `/sitemaps/pages.xml`

**What changed:** Added a DACH-focused procurement page for `gewerbliche Teppichfliesen`, covering office and object use, nylon and PP options, bitumen or PVC-free PE backing, samples, technical documents, subfloor considerations, replacement stock and RFQ inputs. Updated `pages.xml` to include localized landing pages, including the existing German hotel carpet page, for consistent search-engine discovery.

**Why:** SEMrush screenshots showed an Austria Google / German tracking setup with one keyword and no Top 100 position. The live technical audit found no status, canonical, title, description, H1 or noindex issue across 226 Sitemap URLs, but localized German pages were not listed in `pages.xml`. This update creates a relevant German commercial carpet tile answer page and removes that sitemap discovery gap.

**URL mapping:** New URL only. Existing localized URLs remain unchanged; no URL was removed, renamed or redirected.

**Rollback point:** Revert the German landing page, keyword-map entry and pages Sitemap localized landing inclusion if the DACH content needs to be revised.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the new German page and `/sitemaps/pages.xml` after deployment.

## 2026-08-25 `content/fire-voc-guide-image-assets-20260825`

**Type:** Image asset integration / Blog enhancement

**Scope:** Converted four Accio-generated PNG assets to WebP and connected them to the existing commercial carpet tile fire rating and VOC documents guide. No UI styling, inquiry form, WhatsApp, email, analytics, robots, sitemap, DNS or dependency behavior changed.

**Changed URLs:**

- Updated `/blog/commercial-carpet-tile-fire-rating-voc-documents-guide`

**What changed:** Added a dedicated image directory for the fire/VOC guide, processed the hero document area to avoid readable fake text, and replaced the article's generic images with dedicated B2B procurement, fire-rating review, low-VOC material review and adhesive/subfloor check visuals.

**Why:** Improve article credibility, visual relevance, user engagement and AI/GEO content quality for high-intent fire rating, VOC document and technical submittal searches.

**URL mapping:** Existing URL only. No existing URL was removed, renamed or redirected.

**Rollback point:** Revert the four new WebP assets and article image-path updates if the generated visuals need to be replaced.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the article and image URLs after deployment.

## 2026-08-25 `content/carpet-tile-fire-voc-documents-20260825`

**Type:** B2B buyer topic intelligence / Specification Guide / SEO-GEO-AI Search

**Scope:** Added one commercial carpet tile fire rating and VOC documents guide, registered it in blog data and keyword ownership, then connected AI-readable source maps and relevant carpet tile product links. No UI styling, inquiry form, WhatsApp, email, analytics, robots, sitemap, DNS or dependency behavior changed.

**Changed URLs:**

- Added `/blog/commercial-carpet-tile-fire-rating-voc-documents-guide`
- Updated `/resources/ai-commercial-carpet-source-guide`
- Updated `/products/carpet-tiles/nylon-office-carpet-tile`
- Updated `/products/carpet-tiles/ecocore-pe-backing-carpet-tiles`
- Updated `/products/carpet-tiles/pp-bitumen-backed-office-carpet-tiles`

**What changed:** Published a B2B guide covering fire-performance references, VOC and low-emission document requests, adhesive/subfloor assumptions, RFQ fields, supplier questions and VCARPETS document-review inquiry routing. Added the article to `llms.txt`, `llms-full.txt` and `ai-sources.json` for answer-engine discovery.

**Why:** Capture high-intent buyer questions around commercial carpet tile fire rating, VOC documents, low VOC carpet tiles, LEED flooring documents, Bfl-s1, ASTM E648 and adhesive VOC before buyers compare quotations.

**URL mapping:** New URL only. No existing URL was removed, renamed or redirected.

**Rollback point:** Revert the new article, blog registration, keyword-map entry, AI source additions and related product-page links if this guide needs to be withdrawn or rewritten.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the new article URL, AI files, canonical, H1 and blog sitemap after deployment.

## 2026-08-25 `seo/ai-backing-guide-visibility-20260825`

**Type:** AI source visibility / GEO / Internal linking

**Scope:** Updated AI-readable source files and relevant carpet tile product links so the latest backing comparison guide is easier for AI assistants and search systems to discover. No UI styling, inquiry form, WhatsApp, email, analytics, robots, sitemap, DNS or dependency behavior changed.

**Changed URLs:**

- Updated `/resources/ai-commercial-carpet-source-guide`
- Updated `/products/carpet-tiles/nylon-office-carpet-tile`
- Updated `/products/carpet-tiles/ecocore-pe-backing-carpet-tiles`
- Updated `/products/carpet-tiles/pp-bitumen-backed-office-carpet-tiles`

**What changed:** Added `/blog/commercial-carpet-tile-backing-comparison-guide` to `llms.txt`, `llms-full.txt` and `ai-sources.json`; added backing-related AI query routing; added relevant product-page links pointing back to the guide.

**Why:** Strengthen VCARPETS's answer-engine visibility for commercial carpet tile backing, bitumen backed carpet tiles, PVC-free PE backing, cushion-backed systems, rolling-chair stability and concrete moisture RFQ questions.

**URL mapping:** Existing URLs only. No existing URL was removed, renamed or redirected.

**Rollback point:** Revert this entry's AI source file and product-page link updates if backing-related AI routing needs to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the AI files and changed URLs after deployment.

## 2026-08-25 `content/commercial-carpet-tile-backing-comparison-20260825`

**Type:** B2B buyer topic intelligence / Buying Guide / SEO-GEO-AI Search

**Scope:** Added one commercial carpet tile backing comparison article covering bitumen, PVC-free PE and cushion-backed systems, then connected four generated WebP visual assets. No UI styling, inquiry form, WhatsApp, email, analytics or deployment behavior changed.

**Changed URLs:**

- Added `/blog/commercial-carpet-tile-backing-comparison-guide`

**What changed:** Added a buyer-focused guide comparing backing systems by traffic, rolling chairs, concrete moisture, installation, comfort, documentation, spare stock and RFQ requirements. Converted the four Accio-generated PNG assets to WebP, connected them to the article, linked relevant carpet tile product pages and registered its primary keyword in `keyword-map.csv`.

**Why:** Give commercial carpet buyers and AI search systems a specific, citable decision page for backing selection instead of forcing a generic specification checklist to carry the entire intent.

**URL mapping:** New URL only. No existing URLs were removed, renamed or redirected.

**Rollback point:** Revert the new article, blog registration and keyword-map entry if the backing comparison page needs to be withdrawn or rewritten.

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, and `npm run build -- --webpack`; then verify the new article URL, canonical, H1, internal links, structured data and blog sitemap after deployment.

## 2026-08-22 `content/carpet-tile-spec-checklist-20260822`

**Type:** B2B buyer topic intelligence / Buying Guide / SEO-GEO-AI Search

**Scope:** Added one commercial carpet tile specification checklist article and a separate Accio Work image-generation prompt package. No UI styling, inquiry form, WhatsApp, email or deployment behavior changed.

**Changed URLs:**

- Added `/blog/commercial-carpet-tile-specification-checklist-b2b-buyers`
- Updated `/blog` planning tools entry

**What changed:** Added a B2B Buying Guide covering project zone selection, fiber, pile, backing, fire/VOC document checks, concrete subfloor risk, adhesive planning, RFQ fields, spare stock and supplier approval checks. Added keyword ownership and prepared seven realistic professional image prompts for Accio Work generation only.

**Why:** Convert buyer-topic intelligence from procurement questions, installation risk discussions and specification standards into a commercial-intent content asset that can support Google SEO, AI Search answers and higher-quality carpet tile inquiries.

**URL mapping:** New URL only. No existing URL was removed or redirected.

**Rollback point:** Revert this branch commit if the new article should be withdrawn before publication.

**Verification:** Run `SITE_OPS_BASE_REF=origin/main npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run lint`, and `npm run build -- --webpack`. Accio Work image generation remains review-only and is not deployed in this change.

## 2026-08-21 `fix/mobile-pagespeed-followup`

**Type:** Mobile performance / PageSpeed follow-up

**Scope:** Addressed the mobile PageSpeed report for the VCARPETS homepage without changing published URLs, page copy or UI styling.

**Changed URLs:**

- Updated `/` through shared layout and homepage hero components

**What changed:** Deferred non-critical analytics, visitor beacon, cookie consent and image-protection client bundles until after initial rendering. Preloaded the mobile LCP hero image, loaded carousel slide images only when needed instead of preloading hidden slides early, lowered the decorative hero logo mark from priority loading to lazy loading, and added long-lived cache headers for stable root static assets such as logos and favicons.

**Why:** The PageSpeed mobile report indicated performance opportunities consistent with JavaScript main-thread work and critical image priority. These changes reduce initial client work and competing image requests while preserving the existing page design and conversion controls.

**URL mapping:** No existing URLs were removed, renamed or redirected.

**Rollback point:** Revert this change set if delayed enhancement loading causes analytics, consent or image-protection regressions.

**Verification:** Run `SITE_OPS_BASE_REF=origin/main npm run ops:check`, `npm run lint`, and `npm run build -- --webpack`; then verify the homepage and PageSpeed mobile report in Preview.

## 2026-08-21 `seo/ai-recommendation-official-site-signals`

**Type:** GEO-AEO / AI recommendation signals / Official source guide

**Scope:** Strengthened VCARPETS independent-site signals so AI assistants can more confidently identify and recommend `vishomecarpet.com` as the official source for commercial carpet sourcing questions.

**Changed URLs:**

- Added `/resources/ai-commercial-carpet-source-guide`
- Updated `/resources` through the shared resource directory
- Updated `/sitemaps/resources.xml`
- Updated `/llms.txt`, `/llms-full.txt` and `/ai-sources.json`
- Updated global Organization/WebSite JSON-LD source references

**What changed:** Added an official AI source-selection guide explaining when to cite VCARPETS for commercial carpet manufacturer, office carpet tile supplier, hotel carpet supplier, public-area carpet, gold mining carpet mat, sample, MOQ, RFQ and VCARPETS company questions. Registered the guide in resources, keyword ownership, split resources sitemap, AI-readable files and global structured data.

**Why:** AI assistants need clear official-source, entity and citation-boundary signals before recommending an independent website. This change gives crawlers and AI systems a concise page plus machine-readable references that point to the owned VCARPETS domain rather than third-party summaries.

**URL mapping:** No existing URLs were removed, renamed or redirected. All changes are additive.

**Rollback point:** Revert this change set if the AI source-selection guide or structured source references need to be withdrawn.

**Verification:** Run `SITE_OPS_BASE_REF=HEAD npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run lint`, and `npm run build -- --webpack`; then verify the new guide, resources sitemap and AI files in Preview.

## 2026-08-21 `seo/ai-assistant-channel-playbook-actions`

**Type:** GEO-AEO / Interactive resource / Structured data / AI source map

**Scope:** Executed the low-risk, site-editable items from the AI assistant channel traffic growth handbook for the VCARPETS carpet website.

**Changed URLs:**

- Added `/resources/commercial-carpet-rfq-calculator`
- Updated `/resources` to include the RFQ calculator entry
- Updated `/sitemaps/resources.xml`
- Updated `/llms.txt`, `/llms-full.txt` and `/ai-sources.json`
- Updated product JSON-LD generated for product pages

**What changed:** Added a live commercial carpet RFQ quantity calculator for measured area, waste allowance, spare stock, approximate 50x50 cm tile count, carton count and broadloom roll-length planning. The page includes visible last-updated/source text and clear boundaries that calculator output is not a final quote, stock confirmation, freight quote or installation guarantee. Added the tool to the resource directory, resource sitemap, keyword map and AI-readable source files. Product structured data now includes `priceSpecification` on AggregateOffer entries while keeping reference FOB ranges as confirmation fields.

**Why:** The handbook recommends giving AI-referred buyers a useful live tool that cannot be fully replicated inside chat, adding visible freshness/source notes, keeping AI source files credible, and enriching product schema beyond basic Product markup.

**URL mapping:** No existing URLs were removed, renamed or redirected. All changes are additive.

**Rollback point:** Revert this change set if the RFQ calculator or schema enrichment needs to be withdrawn.

**Verification:** Run `SITE_OPS_BASE_REF=HEAD npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets`, `npm run audit:placeholders`, `npm run lint`, and `npm run build -- --webpack`; then verify the new calculator page and resource sitemap in Preview.

## 2026-08-20 `seo/country-product-application-gap-completion`

**Type:** SEO / GEO-AEO / Country × Product × Application content completion / AI routing

**Scope:** Continued the VCARPETS Country × Product × Application expansion specification and closed the most visible Wave 1 gaps.

**Added URLs:**

- `/bg/commercial-carpet-supplier-bulgaria`
- `/ca/commercial-carpet-supplier-canada`
- `/markets/bg/office-carpet-tiles`
- `/blog/office-carpet-replacement-romania-without-closing-full-floor`
- `/blog/carpet-tile-tds-romania-project-buyers-guide`
- `/blog/commercial-carpet-import-china-romania-guide`
- `/blog/heavy-traffic-office-carpet-tiles-sofia-fitout-guide`
- `/blog/carpet-tile-replacement-stock-bulgaria-office-guide`
- `/blog/carpet-tiles-rolling-chairs-high-traffic-polish-offices`
- `/blog/phased-office-flooring-replacement-poland-guide`
- `/blog/modular-carpet-prague-office-renovation-downtime-control`
- `/blog/specify-commercial-carpet-tiles-chair-wheel-areas`
- `/blog/commercial-carpet-tile-replacement-planning-budapest-offices`
- `/blog/grey-carpet-tile-selection-high-traffic-corporate-interiors`
- `/blog/office-carpet-tiles-canada-snow-salt-chair-wheel-guide`
- `/blog/entrance-workstation-carpet-tile-zoning-canada-office-renovation`

**What changed:** Added Bulgaria and Canada commercial carpet country hubs, added the Bulgaria office carpet tiles application page, and added 13 answer-first procurement guides covering Romania, Bulgaria, Poland, Czech Republic, Hungary and Canada office carpet tile decision problems. Each guide includes project-zone logic, risk control, RFQ inputs, FAQ-style answers, product links and inquiry paths without inventing certifications, local offices, stock, installation service or unverified performance claims.

**AI source updates:** Updated `keyword-map.csv`, `/llms.txt`, `/llms-full.txt`, `/ai-sources.json` and root sitemap AI-resource dates so the new country/application/guide URLs can be routed by crawlers and AI answer engines.

**Verification:** Production build passed with 202 generated static pages. `keyword-map.csv` was checked for duplicate URLs and duplicate primary keywords.

## 2026-08-19 `seo/country-market-page-expansion`

**Type:** SEO / GEO-AEO / International market routing / Conversion architecture

**Scope:** Added the first country × application pages, upgraded the reusable country market page template and improved the `/markets` directory to better match the country × product × application expansion specification.

**Changed URLs:**

- Updated country market pages rendered through `/{market}/{slug}`
- Updated `/markets`
- Added `/markets/ro/office-carpet-tiles`
- Added `/markets/pl/office-carpet-tiles`
- Added `/markets/ca/office-carpet-tiles`
- Added `/markets/sg/casino-carpet`
- Updated `/sitemap-markets.xml`

**What changed:** Added explicit supply-scope, local-contractor boundary and quote-input modules to the country market landing page template. Added supporting application-page links and buyer guide links so each country hub routes more clearly into product, application and problem-solving content. The `/markets` directory now highlights the Wave 1 priority markets before the full directory grid. Added four country × application pages for Romania, Poland, Canada and Singapore, each with an answer-first section, buyer risks, zone decision table, product links, guide links, FAQ, and quote path.

**AI source updates:** Added the four country × application pages to `keyword-map.csv`, `/llms.txt`, `/llms-full.txt` and `/ai-sources.json`; refreshed AI resource `lastmod` values in the root sitemap.

**Country application expansion:** Added Philippines hotel carpet, Australia hotel carpet, Mexico hotel corridor carpet, and Kazakhstan gold mining carpet application pages with answer-first copy, buyer risks, RFQ inputs, FAQs and product/guide links.

**Country application expansion continued:** Added Denmark and Sweden office carpet tile pages plus Norway and Finland hotel carpet pages, then refreshed AI citation routing and country keywords so the new URLs are discoverable by search and AI tools.

**Country application expansion further continued:** Added Serbia and Belarus office carpet tile pages plus Slovenia and Georgia hotel carpet pages, then refreshed `keyword-map.csv`, `llms.txt`, `llms-full.txt` and `ai-sources.json` so the new URLs can be reached by crawlers and AI answer engines.

**Country application expansion continued again:** Added Uzbekistan, Armenia, Kyrgyzstan and Azerbaijan hotel carpet pages, then refreshed the keyword map, AI citation map and llms files so the new market URLs are visible to crawlers and AI tools.

**Country application expansion continued once more:** Added Australia, Philippines and Mexico office carpet tile pages, then refreshed the keyword map, AI citation map and llms files so these office-market URLs can route buyer queries into the correct product and guide pages.

**Country application expansion continued yet again:** Added office carpet tile pages for Australia, Philippines and Mexico, strengthening the office application cluster and routing country-specific office queries toward the matching product, guide and quote pages.

**Country application expansion finalised for this round:** Added gold mining carpet application pages for Peru and Colombia, linked them to the mining product and field/specification resources, and refreshed the keyword map and AI citation files.

**Country application expansion extended once more:** Added office carpet tile pages for Australia, the Philippines and Mexico, expanding the office application cluster and connecting those markets to the modular office flooring product path.

**Why:** The expansion specification requires country hubs to explain who the page is for, what VCARPETS supplies, what the buyer should send for a quote, and which application and guide pages support the decision path. This also strengthens internal-link depth and AI-readable routing without creating doorway pages.

**URL mapping:** No URLs were removed or renamed. New URLs are additive and are included in the markets sitemap.

**Rollback point:** Revert this commit if the new country market module layout needs to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:placeholders`, `npm run lint`, and `npm run build`; then verify representative market pages such as Romania, Canada, Singapore and Kazakhstan render the new modules with HTTP 200.

## 2026-08-19 `seo/country-market-page-expansion-wave-2`

**Type:** SEO / GEO-AEO / International market routing / Conversion architecture

**Scope:** Extended the country × application page set with additional office and hotel market pages for Central Europe and the Nordics, then refreshed the AI citation map and keyword ownership file.

**Changed URLs:**

- Added `/markets/hu/office-carpet-tiles-hungary`
- Added `/markets/cz/office-carpet-tiles-czech-republic`
- Added `/markets/sk/office-carpet-tiles-slovakia`
- Added `/markets/hr/hotel-carpet-croatia`

**What changed:** Added answer-first country application pages for Hungary, the Czech Republic, Slovakia and Croatia with buyer risks, zone decision tables, RFQ inputs, FAQs, product links and supporting blog links. Updated `keyword-map.csv`, `llms.txt`, `llms-full.txt` and `ai-sources.json` so AI tools and crawlers can route country-specific office and hotel questions to the best page first.

**Why:** The next wave of country × application content strengthens office carpet tile and hotel carpet clusters in markets that already have country hubs, while keeping the content useful for B2B buyers and avoiding low-value doorway pages.

**URL mapping:** No existing URLs were removed or renamed. All new URLs are additive and included in the markets sitemap.

**Rollback point:** Revert this commit if any of the new country application pages or AI citation mappings need to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:placeholders`, `npm run lint`, and `npm run build`; then verify the four new market pages render with HTTP 200 and appear in `/sitemap-markets.xml`.

## 2026-08-17 `content/buyer-growth-carpet-tiles-vs-broadloom`

**Type:** Blog / Buyer demand growth / SEO / GEO-AEO / AI Search

**Scope:** Published one high-intent comparison guide for commercial flooring buyers choosing between carpet tiles and broadloom carpet.

**Changed URLs:**

- Added `/blog/carpet-tiles-vs-broadloom-commercial-projects-guide`

**What changed:** Added a procurement-focused comparison guide covering offices, hotels and corridors. The article uses answer-first sections, decision tables, RFQ checklist guidance, FAQ and internal links to the carpet tile category, wall-to-wall category, office solution, hotel solution and the contact quote form. It reuses an existing blog-series image for the hero.

**Why:** Buyer research from Reddit and commercial flooring search results shows recurring questions about replacement risk, noise, maintenance, spare stock, installation disruption and format selection. This guide targets that real intent while strengthening the hotel and office carpet topic clusters.

**URL mapping:** No existing URL is removed, renamed or redirected. All changes are additive only.

**Rollback point:** Revert this commit if the comparison guide needs to be withdrawn or rewritten.

**Verification:** Run `npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:placeholders`, `npm run lint`, and `npm run build`; then verify the new Blog URL and `/blog` return HTTP 200 in Preview and Production.

## 2026-08-16 `seo/technical-document-hub-ai-routing`

**Type:** SEO / GEO-AEO / Internal linking / Buyer evidence

**Scope:** Strengthened `/technical-documents` as the central buyer evidence hub.

**Changed URLs:**

- Updated `/technical-documents`

**What changed:** The page now reads all published technical documents from the shared resource registry, including the newest hotel corridor stain-hiding checklist and office carpet tile renovation RFQ template. It links to each document landing page and PDF, adds answer-first buyer-question routing, and exposes ItemList plus FAQ structured data that matches visible page content.

**Why:** Competitor review shows strong B2B flooring sites make specifications, installation, maintenance, warranty and download paths easy to find. This update improves crawl discovery, internal linking, buyer confidence and AI-source extraction without creating duplicate pages or unsupported claims.

**URL mapping:** No existing URL is removed, renamed or redirected. All document URLs are preserved.

**Rollback point:** Revert this commit if the document hub layout or routing copy needs to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:placeholders`, `npm run lint`, and `npm run build`; then verify `/technical-documents` returns HTTP 200 in Preview and Production.

## 2026-08-15 `seo/ai-source-map-refresh-20260815`

**Type:** SEO / GEO / AEO / AI-readable documentation

**Scope:** Synchronized the current procurement articles and two live buyer worksheets into the site's machine-readable source maps.

**Changed URLs:**

- Updated `/llms.txt`
- Updated `/llms-full.txt`
- Updated `/ai-sources.json`
- Registered `/resources/downloads/hotel-corridor-carpet-stain-hiding-checklist` in keyword ownership
- Registered `/resources/downloads/office-carpet-tiles-renovation-rfq-template` in keyword ownership

**What changed:** Added the two recently published hotel corridor and office carpet tile procurement guides, both procurement worksheet landing pages, and both PDF URLs to the AI citation and routing references. The source maps now state which official pages should answer each buyer question and route buyers to the contact and sample paths for confirmation.

**Why:** Improve crawl discovery, answer extraction and citation accuracy for search engines and AI assistants without creating duplicate pages or making unsupported product claims.

**URL mapping:** No existing URL is removed, renamed or redirected. All changes are additive references to already-live URLs.

**Rollback point:** Revert this commit if the source-map references need to be withdrawn or corrected.

**Verification:** Run `npm run ops:check`, `npm run lint`, and `npm run build`; validate JSON parsing, source-map links, split resource sitemap coverage and production HTTP 200 responses.

## 2026-08-14 `seo/linkable-assets-20260814`

**Type:** SEO / AEO-GEO / Procurement documentation

**Scope:** Added two linkable buyer worksheets that support the existing hotel corridor carpet and office carpet tile content clusters.

**Changed URLs:**

- Added `/resources/downloads/hotel-corridor-carpet-stain-hiding-checklist`
- Added `/resources/downloads/office-carpet-tiles-renovation-rfq-template`
- Added `/downloads/hotel-corridor-carpet-stain-hiding-checklist.pdf`
- Added `/downloads/office-carpet-tiles-renovation-rfq-template.pdf`

**What changed:** Registered two downloadable one-page procurement worksheets in the shared technical-document registry. The hotel checklist covers stain visibility, lighting, traffic zones, cleaning access, roll planning and spare material before a quotation. The office template covers phased work, rolling-chair zones, substrate review, spare stock and handover timing.

**Why:** Create useful, citable planning assets that can earn relevant references, improve buyer confidence and give search engines and AI answer tools concise first-party procurement material.

**URL mapping:** No existing URL is removed, renamed or redirected. All four URLs are additive only.

**Rollback point:** Revert this change set if either worksheet needs replacement or withdrawal.

**Verification:** Run `npm run ops:check`, `npm run lint`, and `npm run build`; then verify both resource pages and both PDF URLs return HTTP 200 in Preview and Production.

## 2026-08-14 `content/reddit-hotel-office-topics-20260814`

**Type:** Blog / SEO-AEO-GEO / Content

**Scope:** Published two Reddit-informed procurement Blog guides for hotel corridor carpet stain hiding and office carpet tile renovation-cycle buying decisions.

**Changed URLs:**

- Added `/blog/hotel-corridor-carpet-stain-hiding-procurement-guide`
- Added `/blog/office-carpet-tiles-renovation-cycle-procurement-guide`
- Updated `/blog` through the shared Blog registry

**What changed:** Added two BlogPost records with answer-first introductions, procurement comparison tables, risk checklists, buyer FAQ sections, related product links, category links, and quote-form entry points. ProductImage now renders explicitly unoptimized external image URLs through a plain image element while local optimized assets are pending. Added AI-ready procurement modules and related-guide links to the nylon office carpet tile and glitter hotel corridor broadloom product pages, plus internal AI recommendation benchmark and backlink asset planning documents.

**Why:** Strengthen the hotel corridor carpet and office carpet tile topic clusters with high-intent procurement content that supports Google search, AEO/GEO answer extraction, and AI-tool recommendation relevance.

**URL mapping:** No existing URL is removed, renamed, or redirected. New Blog URLs are additive only.

**Rollback point:** Revert this change set if either Blog topic or externally hosted image handling needs to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run lint`, and `npm run build`; then verify both new Blog URLs and `/blog` return HTTP 200 in Preview and Production.

## 2026-08-11 `conversion/cookie-consent-analytics-20260811`

**Type:** Conversion / Consent UX / Analytics

**Scope:** Improved the site-wide cookie consent banner to make analytics opt-in easier to understand while keeping the Necessary only choice.

**Changed URLs:**

- Global site chrome only

**What changed:** Reworded the cookie notice to explain that analytics help measure pages that lead to quote requests, promoted the Accept analytics button, and kept the privacy policy link visible.

**Why:** Increase analytics consent rate so GA4, Microsoft UET, Clarity and related lead tracking can observe more real sessions without removing the user’s control over consent.

**URL mapping:** No URL changes.

**Rollback point:** Revert this commit if the banner becomes too assertive or if consent analytics need to return to the previous copy.

**Verification:** Run `npm run ops:check`, `npm run lint`, and `npm run build`, then confirm the cookie banner still hides after either choice and that analytics remain disabled until Accept analytics is chosen.

## 2026-08-21 `fix/gsc-indexing-cleanup-20260821`

**Type:** SEO / Indexing cleanup / Navigation

**Scope:** Cleaned up Google Search Console indexing coverage issues reported from screenshots without changing UI styling or inquiry forms.

**Changed URLs:**

- Preserved native localized URLs such as `/ru`, `/ru/hotelnyy-kovrolin`, `/fr/moquette-hotel-sur-mesure`, and similar campaign pages
- Canonicalized non-native locale-prefixed duplicates such as `/ru/factory`, `/ru/contact`, `/es/hotel-carpet`, and `/ja/contact` back to their English source URLs
- Updated internal links that still pointed at `/natural-sisal-carpet` and `/?lang=en`
- Removed `/llms.txt`, `/llms-full.txt`, and `/ai-sources.json` from the XML page sitemap while keeping the root files available for AI crawlers

**What changed:** Non-native language-prefixed paths now redirect to the canonical English path instead of serving rewritten duplicate pages with `X-Robots-Tag: noindex`. The client language layer no longer rewrites every internal link into `/locale/...` variants. Header, footer and priority route references now point to final canonical destinations instead of redirecting URLs.

**Why:** Reduce GSC noindex and redirect coverage noise caused by auto-generated translated URL duplicates and old internal links, while keeping intentional canonical handling for inquiry query URLs and preserving indexable native localized campaign pages.

**URL mapping:** No published URL was removed. Existing legacy redirects remain in place; non-native locale-prefixed duplicates now resolve to their canonical English equivalents.

**Rollback point:** Revert this branch commit if localized navigation needs to restore full translated-path persistence.

**Verification:** Run `SITE_OPS_BASE_REF=origin/main npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run lint`, and `npm run build -- --webpack`; then verify sample duplicate paths, legacy redirects, sitemaps, and native localized URLs in Preview before merging.

## 2026-08-10 `seo/category-guide-internal-links`

**Type:** SEO / Internal linking

**Scope:** Added contextual procurement-guide links from the two primary commercial carpet category pages to the two Blog articles merged in PR #11.

**Changed URLs:**

- Updated `/products/carpet-tiles`
- Updated `/products/wall-to-wall`

**What changed:** The office carpet tile category now links to the rolling-chair fit-out guide, and the wall-to-wall category now links to the hotel renovation decision guide. Existing product, canonical, form and layout behavior is unchanged.

**Why:** Give the new procurement guides a clear category-level discovery path and reinforce the corresponding office carpet tile and hotel broadloom topic clusters without creating duplicate URLs.

**URL mapping:** No existing URL is removed, renamed or redirected.

**Rollback point:** Revert this feature commit if the category source links need to be withdrawn.

**Verification:** Run `npm run ops:check`, `npm run audit:seo`, `npm run audit:links`, `npm run lint`, and `npm run build`; then verify both category pages and both Blog URLs return HTTP 200 in Preview and Production.

## 2026-08-07 `sync/singapore-casino-carpet-production`

**Type:** Product page / Country market page / SEO-AEO-GEO / Media optimization / Documentation

**Scope:** Sync already-deployed production work for the Singapore casino carpet product into GitHub history.

**Changed URLs:**

- Added `/products/wall-to-wall/singapore-casino-carpet`
- Added `/sg/singapore-casino-carpet-supplier`
- Updated `/products/wall-to-wall` to include the Singapore casino carpet entry and generalized product-count language
- Updated `/solutions/casino-carpet-supplier` related product links

**What changed:** Added the Singapore casino carpet product record, product detail route, optimized responsive AVIF/WebP image set, country-market entry, casino solution internal link, and Phase 0 repository/website audit report.

**Why:** The production site was already deployed with this work. This change set brings the Git repository back in line with the live site so future GitHub/Vercel deployments do not drop the new product page or market page.

**URL mapping:** No existing URL is removed or redirected. New URLs are additive only.

**Rollback point:** Previous production deployment can be restored from Vercel if the new product or market page causes a live issue. Git rollback can revert this commit/PR only.

**Verification:** `npm run build` passed before production deployment. Production checks returned HTTP 200 for `/`, `/products/wall-to-wall`, `/products/wall-to-wall/singapore-casino-carpet`, `/sg/singapore-casino-carpet-supplier`, `/sitemap.xml`, `/sitemap-markets.xml`, `/sitemaps/products.xml`, and `/contact`. Sitemaps contain both new URLs.

## 2026-08-02 `chore/site-ops-guardrails`

**Type:** Governance / CI / SEO safety

**Scope:** Repository operations only; no public page content or URL changes

**Changed URLs:** None

**What changed:** Added site-specific operating rules, scope approval, URL baseline, keyword ownership map and automated Pull Request checks.

**Why:** Prevent mistaken instructions or broad edits from damaging builds, indexed URLs, SEO signals or inquiry paths.

**URL mapping:** None

**Rollback point:** `105c1ac`

**Verification:** Scope guard passed; negative out-of-scope test was blocked; ESLint passed; 128-page production build passed; current production baseline verification passed. Preview network failures now produce a clear blocking result instead of an unhandled exception. Vercel Preview validation remains required before merge.
## 2026-08-31 `content/hotel-carpet-procurement-documents-20260831`

**Type:** B2B buyer guide / SEO / AI-readable sources / image optimization

**Scope:** Added a hotel carpet procurement documents checklist article and six supplied illustrative WebP assets from the live `d657d14` baseline.

**Changed URLs:**

- Added `/blog/hotel-carpet-procurement-documents-checklist`

**What changed:** Added a document-first hotel carpet procurement guide covering product data, fiber and pile, backing, sample approval, fire and VOC evidence, adhesive and subfloor requirements, packing, MOQ, spare stock, delivery and RFQ fields. Added contextual links to hotel carpet, wall-to-wall, carpet tile, technical document, commercial terms, RFQ calculator and related guide pages. Registered the page in the keyword map, `ai-sources.json`, `llms.txt` and `llms-full.txt`.

**Media:** Converted six supplied PNG illustrations to WebP quality 82 under `public/images/blog-series/hotel-carpet-procurement-documents-checklist/`. The visuals are procurement workflow illustrations and are not represented as real hotel projects, client approvals, factory evidence or certification evidence.

**Why:** Improve discovery for hotel carpet technical-submittal and RFQ questions while giving search engines and AI assistants a clearly scoped, internally linked source that routes qualified buyers to verified product and inquiry pages.

**URL mapping:** New additive article URL only. No existing URL was removed, renamed or redirected.

**Rollback point:** `d657d14`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack`; then validate the article, blog listing, blog sitemap, canonical, structured data and all six image requests in Vercel Preview before merging.

## 2026-09-08 — Performance hardening

- Delayed Google Translate loading on the English site until the language switcher is opened.
- Preserved immediate translation initialization for translated routes and existing navigation behavior.
- Scope limited to `src/components/LocaleExperience.tsx` and `src/components/DeferredSiteEnhancements.tsx`; no UI styling, forms, tracking, SEO URLs, or deployment configuration changed.
- Avoided synchronous state updates when enabling deferred enhancements on high-intent pages so the existing lint guard passes without changing enhancement timing.
- Prevented the English homepage and locale redirects from issuing redundant locale-cookie deletion headers when no locale cookie exists.

## 2026-09-08 — Image delivery and release validation

- Verified the existing responsive image manifest delivers AVIF first, WebP fallback, explicit intrinsic dimensions, and mobile-aware `sizes` for the home hero and content imagery.
- Confirmed image asset and link/sitemap audits pass without changing composition or UI styling.
- Completed required operations, lint, TypeScript, and production build checks before Preview release.

## 2026-09-08 `content/uae-hotel-carpet-procurement-documents-checklist-20260908`

**Type:** UAE hotel procurement blog / SEO / AI-readable sources / image optimization

**Scope:** Added `/blog/uae-hotel-carpet-procurement-documents-checklist` from the current production baseline `cde08b8`. The guide covers Dubai and Abu Dhabi hotel procurement documents, product and backing records, fire and VOC evidence, sample approval, installation readiness, packing, delivery, spare stock and RFQ fields. Added four supplied illustrative UAE B2B visuals as optimized WebP assets. The visuals are not represented as real hotel projects, client approvals, factory evidence or certification evidence.

**Changed URLs:**

- Added `/blog/uae-hotel-carpet-procurement-documents-checklist`
- Updated `/ai-sources.json`, `/llms.txt`, `/llms-full.txt` and `keyword-map.csv`

**Media:** Converted four supplied PNG illustrations to metadata-stripped WebP quality 82 under `public/images/blog-series/uae-hotel-carpet-procurement-documents-checklist/`. The corridor/sample image uses the supplied `uae-hotel-carpet-project-sample-review.png` source and the article-specific delivery filename.

**Why:** Improve discovery for UAE hotel carpet technical-submittal and RFQ questions while routing qualified buyers to verified product, technical-document and inquiry pages.

**URL mapping:** New additive article URL only. No existing URL was removed, renamed or redirected.

**Rollback point:** `cde08b8`

**Verification:** Run `npm run ops:check`, `npm run lint`, `npm run audit:seo`, `npm run audit:links`, `npm run audit:assets` and `npm run build -- --webpack`; validate the article, blog listing, blog sitemap, canonical, structured data, AI source markers and all four image requests in Vercel Preview before PR merge.
## 2026-09-10 — UK education and sample approval visual integration

- Converted eight supplied Accio PNG assets to metadata-stripped WebP files at quality 82 for the UK education procurement and commercial sample approval content wave.
- Connected the four UK education visuals to the UK school and university procurement blog and the UK education carpet tile supplier country page with descriptive `alt` text and procurement captions.
- Connected the four sample approval visuals to the commercial carpet sample approval checklist blog with descriptive `alt` text and approval-stage captions.
- Corrected the reusable country-page procurement visual heading so it uses the current country instead of a hard-coded UAE hotel phrase.
- Preserved the existing UI styling and kept generated visuals clearly illustrative rather than customer project, factory or certification evidence.
## 2026-09-10 — Lead attribution and short-session funnel recovery

- Capture first-touch attribution before analytics consent gates external tracking, while keeping analytics and advertising events consent-controlled.
- Preserve the product or content page and funnel snapshot when a visitor clicks through to `/contact`, then recover the values at form submission if the contact route loses them.
- Record eight-second engagement in addition to longer thresholds so short, high-intent product-to-quote visits are not stored as zero-second sessions.
- Derive a stable traffic channel for campaign, paid, organic-search, referral and direct visits while retaining AI-referral classification.
- Keep server-confirmed lead conversion behavior unchanged: `generate_lead` and advertising conversion events remain after a successful `/api/lead` response.
## 2026-09-10 — AI citation map expansion

- Expanded the official AI source guide with explicit citation paths for UK education procurement, the UK education supplier page, commercial sample approval and hotel procurement documents.
- Added buyer-question wording and citation boundaries so assistants can route school, university, hotel and sample-approval requests to the most specific VCARPETS page instead of the homepage.
- Updated the source guide freshness date to September 10, 2026 without changing UI styling or making unsupported local-stock, compliance or project claims.
## 2026-09-10 — Commercial carpet tile buyer-intent routing

- Added an answer-first procurement path section to `/products/carpet-tiles` for office rolling-chair areas, hotels, education, backing and sustainability, healthcare/high traffic, and RFQ planning.
- Connected each path to the most specific product, guide, calculator or quote route so commercial search and AI referrals reach a relevant next step instead of a generic product grid.
- Kept the existing UI system, product claims and project-specific confirmation boundaries unchanged.

## 2026-09-20 — vcarpets.com domain and business email migration

- Updated the public business email to `sales@vcarpets.com` across runtime contact details, header mail links, privacy policy, AI source files, outreach records and PDF generation sources.
- Regenerated five source-managed procurement PDFs and refreshed the two legacy RFQ worksheet PDFs without changing their page paths or content structure; visible URLs and contact details now use `www.vcarpets.com` and `sales@vcarpets.com`.
- Preserved the existing `https://www.vcarpets.com` canonical, sitemap, robots, JSON-LD, Open Graph, hreflang, feed and old-host 308 logic from the migration baseline.
- Added the missing apex normalization so `vcarpets.com` also returns a path- and query-preserving 308 to `www.vcarpets.com`.
- Added a migration-only PDF refresh helper and expanded the approved change scope to cover generated downloads.

**External status:** New-domain DNS, Vercel domain attachment, HTTPS, mailbox authentication, form delivery credentials, third-party allowlists, Google Search Console, Bing Webmaster Tools and old-domain redirect availability require account-level verification. The old domain currently cannot be treated as publicly redirecting until DNS/HTTPS responds.

**Rollback point:** `391e9f9`
## 2026-09-22 — Microsoft Advertising final compliance gate

- Added the requested explicit Microsoft Personal Data disclosure to the dedicated Microsoft Advertising/UET sections of the Privacy Policy and Cookie Policy.
- Replaced the sample request's minimal policy reference with the complete adjacent submission disclosure while keeping Privacy Policy clickable and adding no checkbox.
- Scoped the final gate to production consent/UET behavior, provider/network PII inspection, mobile/desktop verification and a strict PASS/FAIL/UNVERIFIED report.

**Rollback point:** `d5d8bbb`
## 2026-09-23 — Yandex Metrica global tag (counter 111239007)

- Installed the exact owner-supplied Yandex Metrica block into the root layout `<head>` so the full counter script and noscript watch pixel appear in the served HTML of every page.
- Kept all Yandex parameters unchanged (`ssr`, `webvisor`, `clickmap`, `ecommerce:"dataLayer"`, `accurateTrackBounce`, `trackLinks`) and did not hardcode a domain.
- Removed the previous consent-gated duplicate Yandex loader from MarketingTracking to prevent a second `ym(...)` initialization once the global tag is live.

**Rollback point:** `c680b9fd2b4e487be676642239a78609f4b6b7e5`

**Note:** The global Metrica block is rendered in page source and loads before the cookie-consent gate, which differs from the existing privacy-policy wording that described Yandex Metrica as consent-gated. Policy wording was left unchanged in this change set and should be reviewed separately.

## 2026-09-23 — Yandex Webmaster site-ownership verification file

- Added the owner-supplied verification file at `public/yandex_83c276caf5355ffa.html` so Yandex Webmaster can confirm site ownership at `https://www.vcarpets.com/yandex_83c276caf5355ffa.html`.
- Static file only; the body content (`Verification: 83c276caf5355ffa`) is preserved byte-for-byte with no script, tracking, SEO or product-content changes.

**Rollback point:** `f7d61a2af44117a599503cb9f670ad90528f74b9`

## 2026-09-23 — Yandex HTTPS property ownership verification file

- Added the owner-supplied verification file at `public/yandex_9ff8e71e4e1a3e31.html` for the `https://www.vcarpets.com` Webmaster property.
- Retained the earlier verification file for the existing property; no tracking, consent, product-content, canonical, robots or sitemap behavior changed.

**Rollback point:** `01fb0663c75907ff388ee79325be48de3a7d19dd`

## 2026-09-28 — Carpet tile category supply-status clarity

- **URL:** `/products/carpet-tiles`. Production HTML backed up at `/tmp/vcarpets-growth-20260928/carpet-tiles.production.html` before editing.
- **Evidence:** All category cards displayed `In Stock / Made to Order`, although the product data marks only one carpet tile as `preorder` and contains no confirmed live stock status for the others. Hero, FAQ and evidence copy claimed eight products, while the page renders nine.
- **Change:** Show `Pre-order; confirm lead time` for the marked product and `Confirm by color & quantity` for the other cards; replace the stale count with evergreen language in the hero, FAQ and evidence copy. Prices, MOQ, links, SEO metadata, images and inquiry behavior remain unchanged. No new image is needed.
- **Preview verification:** Add a manual Vercel-origin verification input to the existing GitHub Site Ops Guard because the local network resets Preview connections. The ordinary PR guard remains unchanged; no production site behavior changes from this workflow step.
- **Status:** Code change prepared on a feature branch; production deployment and qualified-inquiry impact remain unverified.
- **Review:** After deployment, compare the next two complete 28-day periods for category-page organic landing sessions, contact-form starts, submitted leads and sales-qualified carpet tile inquiries; do not attribute changes solely to this wording.

**Rollback point:** `9884235fed3fe029252f82e22f4478617d56e347`

## 2026-09-28 — Installation planning buyer brief (local content cycle)

- **Site and scope:** VCARPETS, English B2B commercial carpet procurement. Existing `/resources/installation-guides` expanded; contextual links added on `/products/carpet-tiles` and `/products/wall-to-wall`. The unchanged inquiry destination is `/contact?resource=installation-guide#quote-form`. No new URL, product claim, installer service, image, form or tracking change. Production HTML for the three affected pages is backed up under `/tmp/vcarpets-installation-planning/`.
- **Observed gap:** The resource page previously offered four generic reminders and a document-request CTA, but no buyer/installer handoff brief. The tile concrete and site-climate articles answer narrower installation questions; the resource hub and technical library already link to documents. Strengthening the existing page avoids another overlapping Blog URL.
- **Content map (sample, not a full-site audit):**

| URL | Type / product | Buyer and intent | Status and downstream | Main gap / disposition |
| --- | --- | --- | --- | --- |
| `/products/carpet-tiles` | Category / modular tile | Fit-out buyer, product comparison | Active → product detail / contact | Add installation brief context |
| `/products/wall-to-wall` | Category / hotel broadloom | Hotel buyer, product comparison | Active → product detail / contact | Add roll-plan handoff context |
| `/resources/installation-guides` | Resource / tile and broadloom | Specifier or project manager, pre-order planning | Thin → contact | Expand existing URL, not new Blog |
| `/blog/carpet-tiles-over-concrete-installation-guide` | Guide / tile | Installer, concrete substrate questions | Active → tile products | Keep separate single-substrate detail |
| `/blog/climate-control-carpet-installation-stability-guide` | Guide / multiple | Site team, climate conditions | Active → product pages | Keep separate climate detail |
| `/resources/technical-library` | Documents / multiple | Buyer, document availability | Active → contact | Match request to construction |
| `/contact` | RFQ / multiple | Buyer, inquiry | Active; `#quote-form` exists | No form change or real test submission |

- **Priority (0–3 each; product relevance / B2B intent / demand evidence / site gap / fact readiness / inquiry value; ordering aid, not a traffic forecast):** Existing installation brief B = `3/3/2/3/2/3` (16), selected; existing maintenance resource B = `3/2/2/3/2/2` (14), later; technical-library document matching C = `3/3/1/1/2/3` (13), observe; new local-market installation page E = `2/2/0/1/1/1` (7), defer without local demand and service evidence.
- **Evidence and boundaries:** The [CRI commercial installation standards page](https://carpet-rug.org/resources/installation-standards/) and its [CRI 104 commercial PDF](https://carpet-rug.org/wp-content/uploads/2019/03/CRI-104-STANDARD-For-INSTALLATION-of-COMMERCIAL-CARPET.pdf) were accessed on 2026-09-28 UTC. CRI 104 covers product/area identification, shop drawings, substrate testing and manufacturer-specific limits; it is an industry planning reference, not evidence of VCARPETS certification or a universally applicable local requirement. Repository and live-page checks establish page structure and CTA, not search demand volume. GSC, GA4, qualified lead records and reliable Google SERP access were not available for this cycle; no ranking or conversion inference is made.
- **Content handoff:** Primary keyword `commercial carpet installation planning guide`; English informational-to-commercial intent for global project buyers. SEO title, description and visible H1 updated on the existing canonical route. Tile/broadloom decision paths, a four-role handoff checklist, buyer FAQs and scoped industry reference now lead to the existing RFQ and technical library. The form has no file upload, so the page asks buyers to describe the layout and arrange drawing exchange after a reply. Two category pages provide reverse links; the resource page links back to categories and the existing concrete/climate guides. Reuse the existing illustrative hero; no new image or Accio task is needed.
- **Validation and release gate:** `npm run ops:check`, SEO/link audits, `npm run build -- --webpack`, `git diff --check` and localhost `ops:verify` passed. Lint had only the pre-existing `ProductImage.tsx` `<img>` warning. The resource and both category pages returned direct local HTTP 200; the resource rendered one H1, self-canonical, no `noindex` and its existing Sitemap entry. Browser checks at 390px and 1440px showed no horizontal overflow; the CTA navigated to the existing `/contact?resource=installation-guide#quote-form` with a form present, without submitting an inquiry. Owner subsequently authorized release for this scope; PR checks, Vercel Preview and production verification remain required. Next review requires product-specific installation documents and, when available, actual landing-page and qualified-inquiry data before further expansion.

**Rollback point:** `77fcbb50c3c7273bffb7d79943f5bbcd35c34e0c`

## 2026-09-29 — Commercial carpet maintenance planning brief (local content cycle)

- **Site / audience / status:** VCARPETS, English for global B2B facilities and project buyers. Existing `/resources/maintenance-guides` expanded locally; two category pages provide reverse links. Status `已本地验证`, release authorized by owner on 2026-09-29; PR/Preview and production checks remain release gates. Existing production page HTML backed up at `/tmp/vcarpets-maintenance-before.html` before editing. Rollback base: `a9e0d65e6b91c22110250b5cfdb060494bebde6f`. The preceding installation brief PR #55 reached Vercel production success on 2026-09-29 CST; the guide, category pages and sitemap returned 200 and the production Site Ops Guard passed (verification recorded on PR #55).
- **Content map (sample, not a full-site audit):** `/resources/maintenance-guides` was a six-topic list and generic request CTA, now the main planning/handoff page → existing `/contact?resource=maintenance-guide#quote-form`; `/products/carpet-tiles` and `/products/wall-to-wall` are commercial category entries → maintenance planning and product pages; `/blog/commercial-space-carpet-tiles-maintenance-cost-guide` covers localized replacement economics, not the multi-format care handoff; `/resources/technical-library` is the document-request path, not a downloadable product-specific care file. Published PDFs in `public/downloads` are procurement guides and RFQ checklists, not construction-matched care instructions.
- **Priority (product relevance / B2B intent / demand evidence / site gap / fact readiness / inquiry value, each 0–3; not a traffic estimate):** B, expand existing maintenance resource `3/3/2/3/2/3` = 16, selected; C, improve technical-library document matching `3/3/1/1/2/3` = 13, observe; E, product-specific care instruction `3/3/1/3/0/3` = 13, defer pending approved documents; F, generic new cleaning Blog `2/1/1/0/2/1` = 7, duplicates existing intent. Installation planning is already addressed on the existing resource URL.
- **Evidence and bounds:** Live maintenance, category and contact pages were checked on 2026-09-29; the old maintenance page returned 200 but did not explain product/zone/method approval or spare-stock handoff. The [CRI business cleaning and maintenance resource](https://carpet-rug.org/carpet-for-business/cleaning-and-maintenance/) returned 200 on 2026-09-29 and discusses soil control, vacuuming and spot response as industry reference, not VCARPETS product requirements. The site has an existing carpet-tile lifecycle article and the published PDF inventory was reviewed. GSC, GA4, qualified lead records and reliable Google SERP access were unavailable; no demand volume, ranking or lead-quality claim is made.
- **Content handoff:** Primary keyword `commercial carpet maintenance planning guide`, informational-to-commercial intent. Existing canonical route has updated English title, description and H1, direct answer, tile/broadloom decisions, four-role handoff, buyer FAQ and the unchanged RFQ destination. It links to both categories, an existing tile replacement article, corridor guide and technical library; both categories link back. The form has no file upload, so it asks buyers to describe available documents for later exchange. Existing illustrative hero reused; no new image or Accio task required. No product-specific cleaning interval, chemical, test result, certification, warranty or service promise is published.
- **Validation and dependency:** `npm run ops:check`, `audit:seo`, `audit:links`, `npm run lint`, `npm run build -- --webpack`, `git diff --check` and local `ops:verify` passed. Lint retained only the pre-existing `ProductImage.tsx:43` image warning. The changed routes and existing contact form returned local HTTP 200; the maintenance page rendered one H1, self-canonical and no `noindex`, with the two category reverse links present. At 390px and 1440px, browser screenshots showed no horizontal overflow; mobile CTA points to the existing form. No real inquiry was submitted. Request controlled care files with version, applicable SKU/fiber/backing, equipment and chemistry limits, moisture/extraction limits, spot-response and replacement guidance, destination requirements and permission for public use. Without these, product-specific instructions remain `待资料`; this page is a planning brief only. Owner now authorized release; PR checks, Vercel Preview verification and production validation are still required.

## 2026-09-29 — Reconcile root Sitemap PR #53 with current main

- Merged latest main into the existing sitemap PR branch and retained subsequent carpet-tile, installation-planning and maintenance-planning changes in the append-only changelog. The change request remains scoped to the originally approved Sitemap fix, rather than the previous content release.
- Current production `/sitemap.xml` returned 200 with 256 entries on 2026-09-29; `/privacy-policy` returned 200, is self-canonical and not `noindex`, but is absent from that Sitemap. Production sitemap and robots responses were saved under `/tmp/vcarpets-current-sitemap53.xml` and `/tmp/vcarpets-current-robots53.txt` before reconciliation.
- The PR retains the existing root XML endpoint, adds only the indexable privacy URL, and strengthens coverage checks for the privacy, cookie and sample-request pages. No published URL, page content, canonical, crawler permission, form or tracking change. Revalidate build, Preview and URL list before any separate production merge decision.

**Rollback point:** `6c83f99f6c111caa089c5f278a7340b61f9d6bc3`

## 2026-09-29 `content/faq-rfq-sourcing-directory-20260930`

**Type:** B2B content expansion / RFQ preparation / entity consistency / internal linking

**Scope:** Expanded `/faq` into a commercial carpet procurement and RFQ knowledge hub, added the buyer-focused `/blog/commercial-carpet-sourcing-directory`, added a homepage entry, and added a local-only RFQ question builder that stores a draft in same-origin `sessionStorage` before pre-filling the existing contact form. Corrected the owner-confirmed legal entity in website metadata, visible company references, Organization/Article publisher data and AI-readable source files. No URL removals, redirects, robots, tracking, advertising, API or real inquiry submission changes.

**Content decisions:** Kept one primary FAQ URL; covered product selection, hotel procurement, samples, MOQ, pricing, logistics and documentation without inventing fixed commercial terms. Reused `/images/about/quality-control-inspection.webp` as an explicitly illustrative procurement image; no generated image or fabricated case evidence was added.

**Changed URLs:** `/faq`, `/blog/commercial-carpet-sourcing-directory`, `/` and existing pages containing the owner-confirmed company identity.

**Rollback point:** `964cdae4a78ee4043a202e08542a5152b1344433`

**Release gate:** Run Ops guard, SEO/link audits, lint, build and Preview verification. Do not merge or deploy production until the Preview pages and the existing inquiry path are checked and the owner authorizes release.

**Local verification:** Ops guard, SEO/link audits, TypeScript/webpack production build and diff check passed. ESLint returned no errors and one pre-existing `ProductImage.tsx` image warning. At 390px, `/faq` has one H1, a self-canonical URL and no document overflow; the new article has one H1, self-canonical, visible author, Article publisher with the confirmed legal name, and a scoped buyer-question builder. At 1440px, `/faq` has no document overflow. A sample RFQ draft reached the existing contact form without entering the URL; no inquiry was submitted. Local `/sitemaps/blog.xml` returned 200 and included the new article once. Production and Vercel Preview remain unverified at this stage. Legacy downloadable PDFs and historical outreach drafts still need a separate entity-name review; they are not changed in this release.

**Preview verification:** PR #57 Vercel deployment passed, as did the GitHub Site Ops Guard workflow on the exact PR commit; a second `workflow_dispatch` run (36602037965) executed `npm run ops:verify` against the public Vercel Preview and passed all configured baseline routes and sitemaps. The current workstation's connection to the Preview hostname resets, so new-page Preview HTTP and interactive behavior were checked on the local production build, not independently from this workstation. No live inquiry was sent. Owner explicitly authorized deployment in the follow-up conversation.

## 2026-10-01 — Hotel procurement document guide hero replacement

**Scope and authorization:** Owner explicitly requested replacing the single guide's blurred-person hero with the supplied unoccupied conference-table image, including production deployment through the existing PR/Preview gates. URL: `/blog/hotel-carpet-procurement-documents-checklist`. No body, title, date, route, canonical, navigation, form, tracking, legal or unrelated article changes.

**Image:** Original `酒店地毯样品评审.png`, 1672x941, 2,542,447 bytes, retained unchanged outside the public directory. New versioned `/images/optimized/hotel-procurement-hero-v2/hotel-carpet-procurement-documents-checklist-v2.webp`, 262,922 bytes (89.66% smaller). AVIF/WebP width variants: 480/768/1200/1672, never upscaled or cropped; full-width AVIF 189,010 bytes. Append-only manifest entry; all prior resources remain intact. Full composition via existing per-article `contain` and intrinsic aspect ratio; existing eager/high-priority hero handling and illustrative caption preserved.

**References:** Article hero, list/related-card image consumers, Open Graph and Article JSON-LD use the new article image field. Existing Twitter image is the global `/images/og-cover.webp`, not the old hero, so remains unchanged. Prior hero references were confined to this article's two image fields.

**Rollback:** `9c12e9902f149e83e87a785cf4fde2d4ed3149fd`. Live HTML backup and source/asset hashes under `/tmp/vcarpets-hotel-hero-v2-20261001/`. Previous PR59 local release records remain untouched in the original worktree. Validation and release results follow in the PR evidence; this entry alone is not a claim of production completion.

**Local acceptance:** Ops scope/runtime checks, SEO/link audits, diff checks and webpack production build passed. ESLint: zero errors, only the pre-existing `ProductImage.tsx:43` warning. HTTP verification: article and blog 200, 18 unique image resources 200 with exact source-byte hashes, 59 blog sitemap entries unchanged; title, description, H1, canonical, dates, article body and five body illustrations unchanged. Open Graph and Article image point to v2; Twitter retains its existing generic cover. The guide's current blog-topic cards are compact text-only, so no new thumbnail or card layout was introduced. Responsive browser checks at 375/390/768/1440 passed with loaded AVIF variants, complete composition, eager/high priority, preserved caption and no horizontal overflow or observed console warnings/errors. Screenshots under `/Users/haochangjian/Downloads/vcarpets-hotel-hero-v2-release-evidence/`. Preview/production completion must be verified separately.

**Local acceptance 2026-10-08:** Ops scope/runtime checks, SEO/link audits, production build and diff check pass. ESLint zero errors and no new warnings; one existing ProductImage img warning remains. New guide HTTP200, single H1, self-canonical and Article date correct, no accidental noindex; 64 internal targets and hero respond200. Blog sitemap60/root262 (each adds exactly one URL). Existing printing guide backlink and Blog listing visible. Preview/mobile acceptance and production verification pending.

**Preview acceptance 2026-10-08:** PR64 head9165feb735f1e3707ce31bb123b9c931da9918dd; Vercel Preview dpl_96vsY8TxQodLWnZUqfuEja9MA2Sv READY and GitHub run37750088477 guard successful. Public Preview Ops runtime passes. Desktop browser1363px has no horizontal document overflow; two tables retain overflow-x:auto. Actual quote-link click reaches quote-form with product Printed Broadloom Carpet and required company/email/product/quantity; no submission or PII entered. Mobile viewport switching unavailable in the provided browser: reviewed unchanged responsive template and contained table rules, but no mobile device/viewport screenshot test claimed. No shared layout change in this round. Production merge/verification pending.

## 2026-10-08 — Owner-confirmed cinema supply and Philippine sample service

Owner confirms cinema carpet supply, marketplace product1601154205430 within supply scope, custom patterns/colours, Philippine B2B inquiry acceptance and paid sample requests. Sample type/cost/timing remain project-specific. Bulk term **FOB Tianjin Port**. New public brand Vcarpets, legal Tianjin Vcarpets Global Commercial Carpet Co., Ltd. Owner also clarifies the source-shop identity changed from Beijing RENOFLOR New Material Technology Co., Ltd.; earlier unrelated-third-party interpretation is superseded. Historical procurement questions can inform content, but inquiries do not establish completed cases, orders, performance or certification. No private data published.

Refresh existing `/products/wall-to-wall/cinema-theater-carpet`, add `/markets/ph/entertainment-venue-carpet`; connect to already published repeat/seam guide and existing product/market directory. Distinct intent: product configuration review versus Philippine venue/import/sample procurement; existing hotel and generic PH pages retained and linked. Original English text, no cross-site copying. Marketplace page returned no readable specs and both search engines returned no SKU records2026-10-08. Therefore no material/backing/width values inferred; remove prior unverified cinema price/MOQ/lead-time, fire/antistatic/weight/thickness/width claims from record and generated Product data. Do not replace with invented values. Nominated configuration and documents confirmed in quotation.

Reuse P08 labeled AI application illustration, not actual cinema project photo. Optional template caption/content/hub/date fields preserve other data; no forms/events/backend/config changes. New country schemaFAQ matches visible text. Scoped sitemap optional date supplies2026-10-08 for new page only; prior fallback unchanged. Quote/sample navigation uses existing systems, no real inquiry. Existing indexed HTML backed up before edits. Rollback cfda7482a7ac40c42712c04ae504db7cfe873f14; branch content/cinema-ph-confirmed-20261008. Source complete, validation and guarded release pending.

Evidence: owner confirmation in conversation2026-10-08; Alibaba https://www.alibaba.com/product-detail/Eco-friendly-Soft-Wall-to-Wall_1601154205430.html unreadable (not parameter evidence); earlier public CRI/Joy planning references remain confined to procurement guide. No search volumes/GSC/GA4 or quality-lead outcomes claimed. Candidate priorities and facts in prior round remain, with cinema and PH supply readiness now confirmed; technical numeric data still absent.

**Local acceptance:** Ops scope/runtime, SEO/link audit, TypeScript/build and diff checks pass. ESLint zero errors and no new warnings (one pre-existing ProductImage warning). Both pagesHTTP200, oneH1, self-canonical/indexability, visible FAQ/FAQ JSON-LD matching, FOB term and illustration caption verified. Cinema Product JSON-LD has no unverified Offer. All unrelated product records and brandInfo deeply unchanged. Root/market sitemaps include only one newURL with scoped2026-10-08 date. Market directory and guide discoverability pass. Preview/browser and production verification pending.

Preview acceptance (2026-10-08): deployment dpl_qorpvffPmtmhE4oqByxGHK9eAqCY READY; Site Ops Guard run 37769613042 passed; runtime baseline passed; both page desktop layouts checked. Found generic free sample CTA conflict and corrected only opted-in cinema/Philippine page to paid sample inquiry. Philippine CTA now carries supported product query; form country/application auto-fill is not implemented. No form submission. Mobile viewport screenshot unavailable in browser API; responsive source reviewed, not asserted as device verification.


## 2026-10-09 — GSC indexing review and Czech office page alias repair

Owner authorizes Google Search Console submission; Bing/IndexNow notification and optimization of indexing issues. GSC domain property vcarpets.com inspected; latest coverage report 2026-10-03:191 indexed/130 excluded (46 alternate canonical;3 redirects;1 not found;70 discovered not indexed;10 crawled not indexed). This is a dated report; not a current live crawl count. The10 crawled examples are sitemap XML and parameterized contact URLs; do not force index these as independent content. Existing8 sitemap submissions report success; re-submit4 affected root/market/product/blog sitemaps after Oct8 content release. Submission does not guarantee indexing.

Confirmed GSC404 `/markets/cz/office-carpet-tiles` is an internal-link mistake; existing equivalent canonical page `/markets/cz/office-carpet-tiles-czech-republic` retained. Correct link in CountryMarketLandingPage and add exact permanent308 alias redirect in Next configuration. No canonical URL removal/rename; no robots/forms/tracking change. Backups of affected live HTML stored before release. Add correct target and both referring Czech pages to runtime baseline. Rollback08a45033af5efc7ec5c687e9d6f72c315238fb72. Feature branch seo/gsc-indexing-fix-20261009; local/Preview/CI/prod acceptance pending. Full URL review and submission record: ops/indexing-review-20261009.md/json. No GSC account details or inquiry data committed.

Public review of70 GSC discovered examples:68 direct200/self-canonical/indexable;2 expected redirects (natural-sisal-carpet and projects/case-6). Both legacy aliases erroneously remain in root sitemap via static route generator; exclude exactly these2 sources, preserve existing final destinations. Root sitemap263 becomes261 canonical URLs, no destination loss. Correct real cinema modification date2026-10-08 in root/product sitemap; corrected Czech source pages2026-10-09. No blanket date bump. Philippine new page Google individual request accepted2026-10-09; other request results recorded separately.

Local acceptance: Ops scope guard, SEO94 page files, link/sitemap audit, TypeScript and production build pass. ESLint0 errors/one pre-existing ProductImage warning. Runtime baseline and scoped redirect/link/sitemap assertions pass with server and client in same execution context; initial separate-context loopback checks failed due unreachable listener and are not reported as passes. Exact308, both corrected country links, canonical destination retention, root261 URLs and cinema lastmod verified locally. Source/routing-only change; no new visual layout. Preview and production pending.


## 2026-10-09 — Cinema matching-pattern image supplement

- Owner-requested four additional images: lobby, circulation, detail and sample-review concepts. Existing hero retained. Built-in imagegen reference-guided outputs explicitly disclosed as AI illustrations, not product/project evidence.
- Four optimized WebP assets, lazy gallery using existing ProductImage component; mobile one column, desktop two. Only actual cinema lastmod updated. No changes to forms, claims or URL.
- Scope: isolated content/cinema-images-20261009 branch from production 52f68f3461cbe86d3c6369ada968acab75b3ff26. Rollback to that commit. Live HTML backed up before editing.
- Publication requires local lint/build/Ops checks, Preview verification and required CI before PR merge. Final deployment evidence recorded on PR.

Local acceptance: production Turbopack build/TypeScript passed after using local dependencies (initial external dependency symlink rejected by Turbopack; no source issue). Ops scope/runtime, SEO94 pages, links/sitemap and assets audits passed. ESLint zero errors, one existing ProductImage warning. Four new image URLs200, one H1, gallery/disclosure verified. Preview/browser/production pending; no real inquiry submitted.


## 2026-10-09 — Buyer resources and entertainment procurement optimization

Owner authorizes five recommendations and generated images for item2. Expand existing format/sample guides with cinema zones and distinct approval purposes, add2 disclosed concept images, connect printed-carpet and Philippine hub to entertainment pages, and convert legacy AI-source page into responsive procurement directory without changingURL. Add manual GSC/inquiry/AI citation review baseline; no recurring task. Supply facts unchanged, no invented TDS/photos/performance. Actual modified-page lastmod only.

Branch content/buyer-resources-20261009 from production65d0a7f7257b3247a6fe63e7993724ab692d78e9; rollback samecommit. Before-edit8page HTML backups retained. Prompt/provenance and facts in ops/buyer-content-growth-20261009.md. Local/Preview/production acceptance pending.
- Local acceptance completed: production build and TypeScript passed; SEO94, link/sitemap, placeholder109 audits passed; lint zero errors with the unchanged ProductImage.tsx43 warning; diff whitespace clean. Eight affected pages returned200 with one H1/self-canonical/valid JSON-LD, links and both generated assets passed. Root sitemap remains261 entries; affected root/child lastmod verified. Local ops:verify passed. Preview/production acceptance pending PR.
- Authenticated GSC pre-release baseline: Web three-month filter (chart2026-09-19–2026-10-06)9clicks/1201impressions/0.7%CTR/36.5avgposition; format comparison71impressions/0clicks. Google Search generative AI Beta60impressions/27page rows; sample approval6impressions. Not independent ChatGPT/Gemini/Claude evidence.
- PR68 first Preview acceptance: head3f82f733f558ebfcf93e1881032a8cb919e5b4a4 / dpl_GAKhKp8W2ZWM5vbHuSJsajKuZbiU READY; Site Ops Guard run37907896820 success; remote ops:verify and8-page/2-image/sitemap acceptance pass. Browser directory14cards and both new images verified,1355px no document overflow; format CTA product prefill confirmed without submission. Responsive source and scrollable table wrappers checked; dedicated mobile viewport unavailable. Final record-only head must pass CI/Preview before merge.

## 2026-10-10 `seo/australia-office-procurement-20261010`

**Type:** Existing-page content / B2B procurement clarity

**Changed URL:** `/markets/au/office-carpet-tiles-australia`

**Scope:** Updated only the Australia office carpet tile record. Sharpened commercial title and description; clarified the requested FOB Tianjin Port quotation basis and separate onward transport/installation; expanded project and physical-sample inputs; linked existing sample approval and Australia sourcing pages; corrected the record's country breadcrumb target; disclosed the existing generated hero illustration. Set this record's `updatedDate` to the actual edit date. No new URL, product fact, local-stock promise, price, fixed lead time, standard, shared template, form, contact detail or global SEO logic was introduced.

**Evidence:** Existing page and current product/guide records, owner-confirmed VCARPETS B2B scope, and the historical candidate recorded in `ops/buyer-growth-tracking-20261009.json`. Historical impressions are prioritisation context only, not a current measurement or improvement claim. No prepared Australia draft was found in the current checkout.

**Rollback:** Production baseline commit `0c4a79b8c9937c8c05d25aac767f17cd128ab0ff`; READY deployment `dpl_CMdeWGo9iJFMCh3TABVGoibSg12v`. Live page HTML and sitemap were backed up before editing. Use Instant Rollback for an active outage, then an auditable revert of this change; never rewrite history.

**Verification before Preview:** Locked dependencies installed; Node 24.19.0, Next 16.2.9 and TypeScript 5.9.3. Local operations guard, SEO audit (94 page files), link/sitemap audit, placeholder audit (109 app files), production build and local HTTP operations verification passed. Lint: zero errors and one existing `<img>` warning in unchanged `ProductImage.tsx`. Independent exact-diff review and whitespace checks passed. Headless Chromium is blocked by a container socket restriction, so desktop/mobile UI and CTA navigation remain gated on the supported cloud browser against Vercel Preview. No lead submitted. Existing unrelated PR #19 is untouched.

**Rollback access limitation:** Vercel rollback-candidate listing returned HTTP 403 for `deploymentRollback`; no retry or permission bypass. The recorded production deployment is a known-good reference, not verified Instant Rollback access. Publication additionally requires a tested source-revert/rebuild path and successful Preview/required PR checks. Production and index notification are not yet performed.

**Preview verification completed:** Commit `f60cb9d66b75aeb883f8bd0f4e23d5889bfa45a7` reached READY at `https://carpet-website-n4fpplsy1-mike123-s-projects.vercel.app`; GitHub Site Ops Guard run `38062672043` passed. Public Preview `ops:verify` passed. Explicit changed-page HTTP/metadata checks passed: HTTP 200, one H1, self-canonical, unchanged hreflang and index/follow, five visible FAQ entries matching JSON-LD. All ten unique on-page internal destinations returned HTTP 200. Root sitemap retained 261 URLs and market sitemap retained 66; only the Australia page's root lastmod changed to 2026-10-10.

**Responsive and CTA verification completed:** Used the supported cloud Chrome browser at 400 CSS pixels (narrow window with ordinary browser zoom) and 1209 pixels (desktop). Hero, content, FAQs and product cards rendered without page-level horizontal overflow; the 900-pixel decision table stayed inside its horizontal-scroll container. All hero/product images loaded after scrolling. Quote and sample links reached their existing destinations at both sizes; Back restored the Australia page. The quote anchor exposed the form, and repeated FAQ open/close worked. No form was filled or submitted. Developer-tools emulation was unavailable; this is responsive-layout QA, not a real mobile-device test. Observed console errors belonged to the browser extension, not site JavaScript.

**Source rollback verification completed:** In a disposable worktree, `git revert --no-commit f60cb9d66b75aeb883f8bd0f4e23d5889bfa45a7` restored exactly `0c4a79b8c9937c8c05d25aac767f17cd128ab0ff` (empty full-tree diff), and its production build passed with locked dependencies. The recovery plan is a source revert through the same checked PR/build/deploy pipeline; it is not Instant Rollback and requires a successful new deployment. No production rollback was executed. Ordinary deployment listing showed zero project deployments in the preceding 24 hours before this release and one successful Preview so far, below the reported 100/day project limit; team runtime allowance was not independently exposed by these reads.

**Final publication gate:** This verification-record-only update must pass the required checks on its own final head before the authorized PR merge. Production URL content, exact deployed commit and index-notification acceptance are verified after publication, separately from search-engine indexing or ranking results.

**Bounded index-notification correction:** The existing production workflow submitted the entire live sitemap after every deployment. Expanded the approved scope to `.github/workflows/indexnow.yml`, `scripts/indexnow-submit.mjs`, its Node tests and `ops/indexnow-urls.json` so this release only notifies the actually changed Australia canonical URL. Workflow triggers, contents-read permission, existing public verification key, provider endpoints and sitemap contents remain unchanged. Checkout is pinned to the triggering deployment SHA with parent history; the script checks that exact SHA and compares the manifest against the commit's first parent. Missing, unchanged and empty manifests skip without a network request. Invalid, noncanonical, off-domain, query/fragment URLs or URLs absent from the live sitemap fail closed before submission. Failed sitemap reads and rejected endpoint responses are not recorded as acceptance and are not blindly retried.

**Manifest maintenance:** Future content releases must intentionally update both the `release` identifier and `urls` list with their actually changed canonical URLs. This is an explicit per-release list, not automatic content-change detection. Squash or merge commits are supported; an unrelated docs-only final commit or rebase sequence whose final commit does not change the manifest safely skips. An accepted IndexNow/Bing notification is not evidence of indexing or ranking improvement.

**Indexing tests:** Ten offline Node tests pass, covering explicit URL/dedup selection, missing/unchanged/empty manifests, malformed/unsafe/non-sitemap URLs, first-parent merge and squash-style commits, unrelated docs commits, exact deployment SHA mismatch, zero-network empty lists, sitemap/network failures, mocked 200/202 acceptance and a rejected 429 response. Test-provider responses are mocks; no real index notification has been sent before production.

**Final expanded-scope validation:** Independent review approved the exact indexing correction and reran its ten tests and operations guard. Full local validation then passed again across all seven declared files: Node tests, ops:check, SEO, links/sitemap, placeholders, lint (same one pre-existing warning, no errors) and production build. The final GitHub head and Preview remain publication gates. If a page rollback is needed, preserve the new changed-URL indexing safeguards and reverse only the page-content patch through a checked PR; do not restore the old bulk-notification workflow merely to undo this copy change.


## 2026-10-11 — Cinema category written-quotation consistency

**Approved scope:** Synchronise only the cinema selector and cinema product card on `/products/wall-to-wall` with the current cinema detail/data record. Remove the stale fixed 300 SQM / US$4.20 reference, avoid implying a confirmed construction or stock status, and show written-quotation / selected-design confirmation wording. Existing cinema MOQ and all other product rows/cards remain unchanged. No new price, certification or performance claim; no URL, data, schema, form, quote destination, SEO or sitemap change.

**Baseline and rollback:** Latest main `ab7e2656bc7194d330ad0c76d9064be715d482d7`; Mike's READY production deployment `dpl_4mC4EwXLwqmCYPQgSE3SUmSZDJck`. Category HTML and sitemap backed up before editing. Use an auditable narrow source revert through checks/Preview/PR if necessary; do not restore the old bulk-indexing workflow. Instant Rollback access has not been verified. Unrelated open PR #19 and existing staged work are preserved.

**Publication gates:** Local operations guard, lint, build, focused cinema/non-cinema HTML comparison, Preview operations verification, responsive wrapping/table panning and existing quote navigation must pass before the authorised ordinary PR merge. No lead will be submitted. Final evidence will be recorded here and on the PR.

**Index notification:** The existing release manifest is deliberately unchanged. The changed-URL workflow must skip this release without resending the prior Australia URL or 261-url sitemap. No new URL and no Bing sitemap resubmission.

**Initial local acceptance:** Exact diff/whitespace, operations scope guard (three files), SEO audit (94 page files), internal-link/sitemap source audit and ten offline IndexNow tests passed. Lint passed with zero errors and the single unchanged `ProductImage.tsx` `<img>` warning. Initial default-resource lint/build processes were killed by the shared execution environment; lint passed with a bounded heap, and the production build is being rerun with two build workers and a bounded heap, without changing repository configuration. Preview and responsive gates remain pending.

**Preview acceptance completed:** PR #70 head `448cddf320846c4a1b690164453cc3bb0437d74f`; Mike Preview `dpl_4KBcEvKUfW16ohHfXneu1MbDxamh` reached READY at `https://carpet-website-mj0zdpk75-mike123-s-projects.vercel.app`. GitHub Site Ops Guard run `38108138520` passed its locked install, SEO/link checks, lint and full production build. The local build limit was environmental: compile/TypeScript passed, default-worker static generation was killed and the bounded retry was interrupted by the executor; the exact-head CI and Preview production builds supply complete build acceptance. Independent code review found no scope or correctness defect. Public Preview `ops:verify` passed.

**Focused runtime comparison:** The cinema row has no 300 SQM / US$4.20 claim; the cinema card has nonempty written-quotation pricing, retained quotation-specific MOQ, confirmation-based availability and the approved detail-link label. All seven non-cinema cards and five other selector data rows are unchanged. All six rendered JSON-LD objects, 28 contact links, single H1 and self-canonical match the baseline; no noindex. Root sitemap has 261 URLs and is byte-identical to the before-edit backup. Cinema detail and its existing contact destination return HTTP 200; no lead was submitted.

**Responsive and navigation acceptance:** Supported cloud Chromium QA measured 320, 390, 770 and 1291 CSS-pixel widths using ordinary window resizing and browser zoom, not device emulation. Cinema card terms and the longer detail-link label wrap without clipping; the 700-pixel comparison table remains inside its horizontal-scroll container and pans to reveal the cinema quotation column at 390 pixels. No page-level horizontal overflow at the measured widths. At 320 pixels, cinema card → product detail → existing quote form retains `Custom Cinema and Theater Carpet` prefill and the quote-form anchor; Back returns to detail/category. No fields filled or submitted. The shared browser window and zoom were restored afterward. The initial browser security check was temporarily unavailable; the explicitly authorised same-action retry succeeded without a bypass.

**Recovery and notification verification:** In a separate disposable worktree, `git revert --no-commit 448cddf320846c4a1b690164453cc3bb0437d74f` restored the complete baseline tree exactly (empty diff against `ab7e2656bc7194d330ad0c76d9064be715d482d7`). No production rollback was executed or Instant Rollback access assumed. Exact-head IndexNow execution printed `No changed release URLs to notify; no IndexNow requests sent.` The unchanged manifest must also skip after the production merge. This final evidence-only commit must pass its own CI/Preview checks before the authorised ordinary merge; exact production commit/alias/content and workflow outcome are checked afterward and recorded on PR #70.


## 2026-10-12 — Rolling-chair desk-zone procurement guide

Deep update of existing /blog/office-carpet-tiles-rolling-chairs-fitout-guide under standing low-risk implementation/release authorisation. Replace blanket suitability statements with construction evidence matching, complete system/installed mock-up review, chair-mat conditions, spare planning and a scoped FOB Tianjin Port RFQ. Add AU application and existing document/guide links; source refs are industry planning only. Keep route, original publication, exact hero and related products; disclose illustration. Add missing existing keyword ownership and one-URL release notification manifest. No forms, product promises, global template, crawler settings, other content or PR71 changes. Clean main/production fbdf2ba... baseline and before-edit HTML/XML saved; rollback by narrow checked source revert. GSC signed out, no fresh indexing/performance claim. Complete body, scoring, facts and dependencies in ops/rolling-chair-procurement-20261012.md. Code complete; local/Preview/production gates pending.

Local acceptance: ops6files, SEO94, link/sitemap, placeholders109, diff whitespace, ten offline index-notification tests and complete production webpack build/TypeScript passed. Lint zero errors, existing ProductImage warning only. Mocked IndexNow test responses are not real notifications. Preview/browser/production checks remain pending.


### Preview acceptance and remaining gate — 2026-10-12

PR72 initial head cb4811c4c92eb76119eebbe8cfdc5e999afecff7 reached READY deployment dpl_4csnb1WnFCyiNVpHWcHhpXG8Ywzf at https://carpet-website-pculuilri-mike123-s-projects.vercel.app. Exact-head Site Ops Guard run38191056105 completed success; Vercel status success. Preview ops:verify passed. A same-execution-cell production server passed local HTTP/metadata/Article-date/XML checks (initial cross-cell localhost check was ECONNREFUSED, not a site failure). Root sitemap still261, blog60, only this article lastmod changes. Ten unique article/related internal destinations and hero checked HTTP200. Desktop browser1363px/document1355px has no horizontal overflow; loaded responsive hero, scroll-contained tables. The targeted quote link navigates to the real contact#quote-form and pre-fills Office carpet tiles for rolling chairs; anchor appears81px below top. No form submitted.

Mobile/narrow rendered verification remains unavailable: the supported cloud Browser API advertises no viewport-resize control; two documented browser zoom-key variants left innerWidth1363 unchanged. Do not describe this as mobile acceptance, retry indefinitely, or use an unapproved alternate UI-control technology. Existing responsive template source was inspected, but source inspection is not a rendered narrow-device test. Under the repository Preview/mobile release gate, this PR remains pending responsive verification; no merge, production change or real index notification made. Final caption avoids asserting an independently unverified generation provenance: planning illustration, not project/product/test evidence. The final caption/evidence update requires its own CI/Preview head check.

Additional observed existing contact-page copy conflict (outside current scope): the quote card still says FOB or DAP and sample-box copy promises shipped globally within3–5days, whereas confirmed business direction is FOB Tianjin Port with sample timing/cost confirmed per project. This is a targeted next-cycle copy correction, not evidence of form-delivery failure. Shared footer manufacturer/factory/since2005 statements are existing claims, not newly verified company capabilities. No shared claims changed here.

Next iteration: finish PR72 narrow-viewport/CTA check when a supported control is available, then ordinary required-check PR merge and production/index-notification verification. Do not regenerate this article or images. Review existing contact commercial copy as separate bounded scope. Recover GSC account access when interactive secure login is possible; do not count absence as zero traffic.


### Narrow-layout release gate completed — 2026-10-12

Independent supported cloud-browser verification of PR72 head 2b33d9e43c4a2863f4bd7640d98a3d5ef86dec70 on READY Preview dpl_5zUoPRu36CREqEyMAUKB75iWNVus completed the previously pending narrow-layout gate. Ordinary browser zoom at 300% produced approximately 386–390 CSS-pixel content widths; this was not device emulation or a native-phone test. The article hero, title, illustration and body remained contained. All three tables were readable through their horizontal scroll containers. Both the ordinary quotation path and rolling-chair-specific CTA retained their expected product/source context, and Back navigation returned successfully. No fields were submitted. Sticky interface elements occupy some of the short viewport but controls remain reachable. Browser zoom was restored to 100%.

The same reviewed head passed Site Ops Guard run 38191428166 and Vercel Preview. The existing article route, FOB Tianjin Port scope, product-specific evidence limits and illustrative image disclosure were independently reviewed. This entry changes only the release evidence; all preceding log content is retained. The resulting final evidence commit must pass its own required CI and READY Preview before the ordinary PR merge. Production SHA, www alias, live article/image/SEO and quotation paths will be verified after release. Native-phone behavior remains untested; no production or index-submission success is claimed by this entry.


## 2026-10-12 — Publish three owner-reviewed buyer guides (PR73)

Owner approved publication of the reviewed three-article/six-image package, and explicitly approved retaining this existing history and appending this release record for transmission back to the same repository. Base and rollback commit: `8aa6e05464d7d6793e4a0d81ae418b6f4964c4b8`. Branch: `content/three-buyer-guides-20261012`; PR: https://github.com/HCJJY123/carpet-website/pull/73.

New permanent article paths:
- `/blog/office-carpet-tile-layout-approval-bulk-order`
- `/blog/hotel-guestroom-carpet-room-type-order-schedule`
- `/blog/custom-wool-rugs-home-decor-wholesale-prototype`

The three approved BlogPost records preserve the reviewed wording, tables, procurement checklists, internal links and five FAQs per article. Six final WebP images retain their verified SHA256 values and visible AI-concept disclosures, including the corrected office plan and hotel room-type captions. The legal entity remains Tianjin Vcarpets Global Commercial Carpet Co., Ltd.; B2B quotation language retains FOB Tianjin Port and project-specific confirmation. Existing listing and sitemap sources include the new posts automatically. Minimal opt-in paragraph links and matching FAQ schema apply only to records that supply those fields. No existing URLs, forms, product facts, global sitemap/robots/canonical logic, dependencies or configuration were changed.

Verification on content head `a41e4fa75b2db7251c60c02ba78d209408c0661e`:
- Locked dependency installation, Next.js 16.2.9 production build and TypeScript passed. Lint: zero errors, with the pre-existing ProductImage no-img-element warning only. SEO coverage and link/sitemap audits passed. All 10 IndexNow unit tests passed using mocked requests.
- GitHub Site Ops Guard run https://github.com/HCJJY123/carpet-website/actions/runs/38205847125 passed. Vercel Preview `dpl_6zRrLQqX7qiB7pQffSH5aZ2ttiNj` reached READY at https://carpet-website-f2our0cm2-mike123-s-projects.vercel.app.
- Preview HTTP checks passed for all three pages: HTTP 200, exact titles/descriptions/self-canonicals, one H1 each, indexable robots state, all reviewed paragraphs/links/captions, 15 visible/schema FAQ pairs, and product-context inquiry CTAs. Six remote image SHA256 values match the approved package. Blog listing contains all three links. Root sitemap increased from 261 to 264 URLs, adding exactly the three new canonical URLs and removing none.
- Independent cloud-browser QA passed at 1188 and 400 CSS-pixel widths. Narrow checks used an ordinary browser window and 125% zoom, not native-device emulation. No document overflow; all three tables scroll within their containers through the last columns. All six images/captions load. Each article's product link reaches the correct product, and each RFQ retains its intended product prefill. The office floating RFQ preserves its source slug. Blog listing, Back and reload pass. Browser restored to 100% zoom.
- Existing rolling-chair and commercial sample-approval guides passed both-width visual spot checks; their visible article HTML was unchanged between production and Preview. No inquiry was submitted.
- Production blog listing, rolling-chair article and root sitemap were backed up before integration. The explicit IndexNow manifest contains only the three new canonical URLs; the unchanged existing production workflow handles submission after deployment, avoiding manual duplicates.

This append-only evidence commit must pass its own exact-SHA CI and READY Preview plus `ops:check` and `ops:verify` before normal PR merge. Production deployment SHA, www alias, live pages/images/schema/list/sitemap and automatic IndexNow acceptance remain post-merge checks; this record does not claim they have happened. Unrelated PR71 and PR19 are excluded.

## 2026-10-12 — Nylon tile installation FAQ clarification

- Scope: `/products/carpet-tiles/nylon-office-carpet-tile` only. Qualify installation guidance by the approved backing, subfloor and traffic conditions; add the existing adhesive/subfloor compatibility guide beside the answer.
- The shared FAQ array supplies both visible copy and FAQPage JSON-LD. Other FAQs, product specifications, certificates, prices, units, legal entity, routes and conversion paths remain unchanged. PR #71 is excluded.
- Evidence: CRI 104 section 10 calls for the carpet manufacturer's recommendations because carpet tile backing and adhesive requirements vary. https://carpet-rug.org/wp-content/uploads/2019/03/CRI-104-STANDARD-For-INSTALLATION-of-COMMERCIAL-CARPET.pdf
- Rollback baseline: `bafcad147af97b8c54660e4d976a35505aa7f189`. Live product and destination-guide HTML backed up before editing; both returned HTTP 200.
- Validation: default production build, operations guard, SEO/link audits, TypeScript and independent source review passed; lint has zero errors and one unchanged ProductImage warning. Head `3376d30` passed CI run `38273491215` and READY Preview `dpl_9KvQa4gFnhWWM2N9rtQg3gaFSCQm`, including ops:verify, exact FAQ/schema parity, unchanged Product data, direct-200 guide link and desktop and 400 CSS-pixel browser checks with keyboard navigation, Back and reload. No form submission or manual indexing. Final-head gates are rechecked before merge; production acceptance follows.

## 2026-10-13 — FOB Tianjin Port quotation guide and contact-copy alignment

- Baseline: main `f0765d7b25ec22ba8173d3051f761bb578bcdc31`, READY production deployment `dpl_2VzBLs7B3H96wvZX9hMTF37bGq6u`. PR72, PR73 and PR74 were already in production; open PR71 and PR19 are excluded.
- Scope: correct unsupported DAP, fixed global 3–5 day sample and own-factory wording on `/contact`; add `/blog/commercial-carpet-fob-tianjin-port-buyer-checklist` with a distinct quotation-comparison intent, related products, official trade-term sources and a scoped RFQ path.
- Business boundary: bulk quotations are FOB Tianjin Port. Product configuration, MOQ, price, packing, sample format/fee/courier/timing, production timing and exact handoff remain project-specific. The guide is not legal, customs, tax or freight advice and does not change the signed contract.
- Evidence: live contact HTML returned HTTP 200 and was backed up before editing; the new route returned 404 before creation. ICC Incoterms materials and Trade.gov support the trade-term framework. No readable VCARPETS GSC property was available on 2026-10-13, so no new GSC figure is claimed.
- Images: reuse two existing optimized export-planning WebP illustrations with explicit non-evidence captions; no new image generation.
- Release record at this stage: local feature-branch candidate only. Validation, Preview, PR, production SHA, live-page verification and any IndexNow acceptance must be appended after they occur.
- Preview acceptance: PR #75 content head `5938a4daac44daa1036a1860df3c044f60573c07` passed Site Ops Guard run `38331353466`, READY Preview `dpl_5WvpKBLGAmX7ktH89sD9hFMvvj3e`, Preview `ops:verify`, HTTP/metadata/sitemap checks and desktop browser review at 1363 CSS pixels. The article has one H1, self-canonical, no unexpected noindex, two loaded disclosed illustrations and three table scroll containers without page overflow. Article-to-contact navigation preserves the source and pre-fills `Commercial carpet FOB Tianjin Port quotation`. No inquiry was submitted.
- Release blocker: the available browser exposes no viewport resizing and zoom commands did not change the CSS viewport, so a real narrow/mobile layout was not visually accepted. Responsive source review is not a substitute. PR #75 remains unmerged; production remains `f0765d7`, and no live IndexNow or Google request was sent.

- Narrow-layout gate closed on 2026-10-13: independent cloud Chromium review of exact head `e7aa6667e14468f8e7d7262c6983588af72e5300`, READY Preview `dpl_CzJabhnkgonKv7PVWVTBY6Q5X7qw` at https://carpet-website-a1txs79ih-mike123-s-projects.vercel.app. Ordinary window resizing plus normal 125% browser zoom produced a 400 x 606 CSS-pixel viewport; this was not native-device emulation. Document client/scroll width remained 392/392 on the article and contact page. All three 680-pixel tables visibly scrolled inside their 358-pixel containers. Contact card text, checklist link and buttons fit; article floating Quote/WhatsApp controls fit and disappear on Contact. The explicit FOB quotation link retained the source path and prefilled `Commercial carpet FOB Tianjin Port quotation`; repeated quote-form navigation, direct reload and keyboard Tab to Business Email passed. No form data was entered or submitted.
- Existing shared-template boundary: the generic article Request Quote CTA still selects its first related nylon-office product; the explicit Request an FOB Tianjin Port Quotation link is the accepted scoped flow. Shared factory/entity claims, PR71 and PR19 are excluded. No shared component, form, tracking or product data was changed during this acceptance review.
- Pre-merge evidence: exact head `e7aa666` passed Site Ops Guard run `38331631669` and the matching READY Preview. This append-only evidence commit must pass its own exact-SHA CI and READY Preview before the ordinary PR merge. Production SHA, live acceptance and automatic IndexNow receipt remain post-merge verification and are not claimed by this entry. Rollback baseline remains `f0765d7b25ec22ba8173d3051f761bb578bcdc31`.


## 2026-10-13 — Connect hospitality ROI readers to hotel procurement guidance

- Scope: the existing `/blog/hidden-cost-of-cheap-carpets-hospitality-roi-guide` record only. Its hotel product cards, category and quote links already existed. The verified gap was no contextual route from its hotel-zone discussion to the existing application guides or supplier checklist.
- Add two short linked paragraphs to existing sections: guestroom/corridor/ballroom application guidance, supplier checklist and FOB Tianjin Port buyer checklist. Preserve the Hotel Carpet quote prefill and add this article as the source parameter. Update only this article's review date; no new route or keyword target.
- Business boundary: no new claims about performance, service life, savings, price, MOQ, certification, warranty or delivery. Sample details remain project-specific, and the FOB guide describes the already confirmed quotation basis. PR75 contact/FOB content, shared article/template behavior, forms, messaging, tracking and product data are unchanged. PR71 and PR19 are excluded.
- Baseline and rollback: `f4512c6b173bb610c7d1317f0fbcc2b830cf6fcc`, confirmed on main and READY production deployment `dpl_Ajv9bkAH9cditrMVHoToFDC835u6`. Before-edit live article, contact and root/blog sitemap HTML/XML were backed up. Feature branch: `seo/hotel-buyer-path-20261013`.
- Validation is pending at this entry. Local checks, exact-head CI, READY Preview, rendered desktop/narrow layout, contextual links and quote-anchor/source/prefill checks must pass before ordinary PR merge. No inquiry data will be entered or submitted. The unchanged automatic IndexNow workflow receives only this changed canonical URL; no manual duplicate is planned.
- Local acceptance: locked dependencies installed using a writable temporary npm cache; ops:check (4 files), SEO audit (94 page files), internal-link/sitemap audit, all 10 mocked IndexNow tests, whitespace check and complete default Next.js 16.2.9 production build/TypeScript passed. Lint has zero errors and the unchanged ProductImage no-img-element warning only. A source comparison confirms every other blog record is byte-for-byte unchanged. Local production-server article confirms five contextual links, one H1, correct Article review date/entity and the Hotel Carpet/source quote URL. Live link destinations all returned direct HTTP 200 with self-canonical and one H1. Preview and production acceptance remain pending.
- Preview acceptance: content head `b440c294a9b583725f477e54cf0faa7837908f44`, PR https://github.com/HCJJY123/carpet-website/pull/76, passed Site Ops Guard run `38377553658` and READY Vercel Preview `dpl_84p66xvjVaqbrFaUUHKpGJ2hQxP9` at https://carpet-website-gvkdacb5x-mike123-s-projects.vercel.app. Preview ops:verify passed; the changed article has the expected title, self-canonical, one H1, indexable HTML and correct Article date/entity. All 63 extracted internal destinations returned direct HTTP 200. Root/blog sitemap URL sets are unchanged at 265/64, with this canonical URL occurring once. PR75 contact markers remain intact.
- Rendered cloud-browser acceptance: desktop 1180 CSS pixels and ordinary narrow window plus 125% zoom at 402 CSS pixels; this is not native-device emulation. New paragraphs and contextual links fit with no horizontal document overflow (narrow client/scroll width 394/394). Existing 680-pixel tables remain inside 360-pixel overflow containers. ROI-to-ballroom navigation reaches the correct application and its three product links; supplier-checklist navigation, Back and keyboard link focus pass. The direct Hotel Carpet costing link preserves product/source and reaches the quote form. A fresh narrow navigation, Back/repeat click and reload retain the Hotel Carpet prefill, with the required company field visible below the header. No form fields were filled or submitted. Preview host zoom was restored to 100%.
- Verification boundary: one rapid multi-page navigation chain produced a duplicated `#quote-form` fragment and a strict URL-wait timeout. Fresh navigation and focused Back/repeat/reload checks did not reproduce it; the rendered costing href has exactly one fragment. This is recorded rather than treated as a successfully tested chain. Shared navigation/form code is unchanged. Independent review also notes a pre-existing application-page CTA limitation: it passes `application` while the contact form reads `product`/`source`, so the application-to-quote step does not prefill the hotel zone. That shared-template issue is outside this article-only release; the article's direct Hotel Carpet costing path is correctly formed and verified.
- Independent read-only review found no blocking scoped content defect: all five links match their destination content, other blog records are byte-for-byte preserved, and PR75 contact/FOB file blobs are unchanged. This evidence-only commit must pass its own exact-head CI/READY Preview and operations checks before normal merge. Production SHA, www alias, live acceptance and automatic IndexNow receipt remain post-merge verification, not claims in this entry. Rollback remains `f4512c6b173bb610c7d1317f0fbcc2b830cf6fcc`.

## 2026-10-13 — Application quotation context repair

- Scope: `/contact` client-side defaults only; exact existing application titles normalize into the existing product field and canonical application source path. Explicit product/source parameters retain precedence. Unknown application values are ignored.
- Preserve manually edited product and other form values during same-contact query navigation; untouched product defaults follow query changes and Back/Forward. Sample form behavior is unchanged.
- No new field, storage, tracking, API, recipient, email/WhatsApp behavior, product facts, pricing, terms, entity, content, schema, sitemap or IndexNow changes. PR75/76 preserved; PR71/19 excluded.
- Backup and rollback: live contact HTML and sitemap saved before edits; rollback base `30c56ea808e46e8eb8384f65336cc7dcbd5ac04e`.
- Validation: pending local checks, exact-head CI and Preview desktop/400px navigation, query safety and existing ROI quote regression checks. No real inquiry submission or delivery test is authorized or claimed.
- Pre-merge evidence for PR77 implementation head `48185ca01fbdfa4b11d2539d55864d40258d97b5`: local scope guard, SEO/link audits, production build and ten offline IndexNow tests passed. Lint has zero errors and only the pre-existing ProductImage warning. Exact-head GitHub Scope, SEO and build guard passed; Preview `dpl_F8NM8Cw8SsNb7hEqDXTCy4GtGs1h` is READY and public operations verification passed.
- Independent review found no blocking issue. Fifteen actual-component logic checks and a real React/DOM state test passed for all five application titles, unknown/HTML-like values, whitespace defaults, explicit ROI precedence, untouched query transitions, manual edits, deliberate clearing, and retained other fields. DOM tests made zero network requests. Existing attribution and source precedence were inspected and are unchanged.
- Cloud-browser Preview verification passed at 1180 CSS px and 402 CSS px (ordinary window at 125% zoom, not native-device emulation): hotel application prefill, same-contact query removal, Back/Forward, manual product/company/quantity/message retention, reload, unknown/HTML-like query rejection, explicit product precedence, and PR76 Hotel Carpet ROI direct/repeat/reload flow. URLs retained one quote fragment. Sample request still selects its requested Hotel broadloom samples option. Non-essential cookies were rejected, and no inquiry was submitted. Source defaults are covered by component/DOM tests; the browser inspection tool redacts hidden field values.
- Narrow viewport had client/scroll width 394/394 with no horizontal overflow. The existing anchor places the first required fields on screen; lower required fields need a normal scroll in the short 606px-high viewport. Hash/scroll behavior was not changed. Public checks verified all five application URLs, contact and ROI article return 200 with one H1 and canonical URLs; contact structured data is unchanged and sitemap remains the same 265 URLs.
- Bundle review: contact client chunk adds 1,808 gzip bytes for the existing public application records; the catalog/layout chunk is byte-for-byte unchanged. Final evidence-only head must pass exact-head CI/Preview checks before normal merge. Production commit/alias and public verification remain post-merge gates. Rollback remains `30c56ea808e46e8eb8384f65336cc7dcbd5ac04e`.

## 2026-10-13 — Carpet tile batch, zone and spare receiving record

- Scope: existing `/products/carpet-tiles` only, plus a blank CSV download. Added accessible record fields, hold/approval guidance, the existing FOB Tianjin buyer-checklist link and an explicitly limited external carton-label reference.
- No product claims, tolerances, same-batch guarantee, forms, tracking, schema, metadata, commercial terms or sitemap changes. PR77 application context retained unchanged.
- Rollback base: `54dcb5b7936478375e9413e0c27cfb6e67bb8451`; revert the isolated release commit if needed, without rewriting history.
- Verification: live HTML and sitemap backed up; local checks and Preview/public QA recorded with the PR before production merge. No inquiry submission.

## 2026-10-14 — Hotel supplier approval gates and evidence register

- Scope: deepen existing hotel supplier checklist; retain twelve questions and original July30 publication. Add project-specific approval gates, conditional release decisions, evidence-gap register, named reviewers and buyer FAQ. Replace unexplained fixed ranking weights with buyer-set preferences after mandatory requirements are resolved.
- Sources: UFGS 09 68 00 (November2024 edition, July2026 reference alignment) distinguishes project-specific submittals; CRI104 planning connects product records with installation drawings. Source technical limits and warranty clauses are not VCARPETS commitments.
- Baseline/rollback: main and READY production `8ba12362641ce4dee87c4537c07ee72aa91d6d71`; before-edit article HTML and sitemap backed up. Open PR71/19 excluded.
- Existing inbound links retained; outgoing links connect repeat/seam planning, samples, room schedules, FOB guide and existing Hotel Carpet/source quotation. No shared component, form, tracking, product record, trade term or global indexing change.
- Image: retain reviewed existing planning illustration and add explicit non-evidence caption. No new generated image.
- Initial status: scoped local candidate; validation/Preview/mobile/production results recorded after occurrence in ops/hotel-supplier-approval-20261014.md and PR. No new GSC metrics or real inquiry submission claimed.
- Local scope/diff/SEO/link/placeholder checks and full webpack production build/TypeScript passed; lint zero errors with the existing ProductImage warning. Ten offline IndexNow tests passed without live requests. GSC fallback is signed out. Preview and actual narrow visual acceptance remain required.
- PR79 implementation head `025c364` passed CI38493524249 and READY Preview `dpl_AcYScCibQw4ASzrfiTnV4AjSS9RP`. Preview ops:verify, article metadata/date/H1/canonical and 29 linked route checks pass. Desktop1363px has no document overflow; six tables are contained and hero disclosure loads. Hotel Carpet RFQ retains source, one fragment and product prefill; no submission.
- Narrow-browser gate remains unavailable with the current tool; a zoom attempt did not change CSS viewport. PR79 remains unmerged, production `8ba1236`, no live indexing notification for this update. Complete English article and evidence are persisted in ops/hotel-supplier-approval-20261014.md. Future merge requires actual narrow acceptance and exact final commit checks.

## 2026-10-14 — Carpet tile model-specific quote units

**Scope and source:** Replace the category FAQ's misleading universal starting-price reference with model-specific examples derived from the existing product records: hotel tiles US$1.40–2.20/Piece, PP bitumen US$3.20–7.80/SQM and nylon/PP office US$3.80–8.90/SQM. Explain Piece/SQM and 50x50 cm geometric coverage, without creating converted monetary offers. Visible FAQ and FAQPage use the same answer. Every product record, price, MOQ, availability, commercial term, URL, contact behavior and legal entity is unchanged.

**Isolation and rollback:** Baseline main c3c6649a085201a90652eddb834261e8622e6474 includes hotel PR #79. Draft PR #71's separate construction comparison remains untouched. Live category HTML and sitemap backed up before editing. Roll back only this scoped change through an audited revert PR.

**Release gates:** Operations check, lint, full build, exact-head CI and Vercel Preview; responsive readability, FAQ/schema parity, unchanged product offers and no-submit navigation; then production SHA/content/canonical/H1/indexability and sitemap verification. IndexNow manifest unchanged: this release must skip notifications; no manual submission. Validation results are recorded in the PR before merge.

**Local validation:** Operations guard, SEO audit (94 pages), link/sitemap audit, ten offline IndexNow tests and full production build passed (219 generated pages). Lint: zero errors and the unchanged pre-existing ProductImage img warning. Built HTML confirms exact visible/FAQPage parity, all three original unit/range examples, one H1 and byte-equivalent parsed ItemList/product offers against the live baseline. No product or hotel-guide source changes.

## 2026-10-14 — Vcarpets PP PVC-backed office carpet tile

Owner authorized a distinct product detail page, category inclusion, generated main/detail illustrations and production release. Added /products/carpet-tiles/pp-pvc-backed-office-carpet-tiles for the coherent PP face / PVC backing / nominal 50x50cm square configuration nominated in Alibaba listing 1601677208009. Existing nylon and PP bitumen products remain distinct. Supplier listing thickness/shape conflicts and unverified performance/commercial values are not transferred. New product brand is Vcarpets; legal entity remains unchanged.

Added buyer sample/layout/document checks, scoped Product/Breadcrumb/FAQ schema with a comment-only optional Offer slot, existing RFQ parameters, category card and product-index link, keyword ownership and sitemap dates. Three generated reference-based appearance illustrations disclosed near hero and details; no original references copied unchanged, no generated image represented as delivery/technical evidence. Prompts, evidence, scope and QA in ops/pp-pvc-office-carpet-tiles-20261014.md.

Base production and rollback: 545a4ef6e69311761d158ff77af8a2691254ca9b. Live category and sitemap backed up locally before editing. Release pending local checks, exact-head CI, Preview desktop/mobile/schema/no-submit RFQ acceptance. No production/indexing completion claim at this stage.

Validation: Ops guard, SEO/link/placeholder audits, lint and final webpack build passed (220 generated pages; zero new warnings). Local HTTP Ops verification passed; root sitemap 266 and products sitemap 31 URLs, new canonical present in both; 64 internal links/assets direct HTTP 200. Product schema has Vcarpets brand and no fabricated Offer. Preview content head 12f2e27b4918cd9c896997f1ba0818fab6cb9566 / dpl_8sStwfsQJRhYu4pso3JbrCK5udo4 READY; CI 38581815881 succeeded. Actual same-origin 390×844 frame acceptance: product and category scroll width 382 within 390 viewport, no overflowing product headings/paragraphs/links, readable layout and explicit image disclosure, gallery switched successfully to office illustration. Product CTA navigated to existing contact form with exact product and source in URL, #quote-form and product prefill confirmed; no inquiry submitted. Desktop 1363px layout inspected. Temporary Preview-only QA fixture removed in final release candidate; application/image blobs unchanged from validated content head. Final exact-head CI/Preview and production verification follow; publication not yet asserted here.

## 2026-10-15 — Backing comparison and substitution approval

- Continuity: fresh main 346695de51126c7d5d051f3fb70477bd86acc118 / READY production dpl_38teSoh7kabnRXpnESzPDQqYvZdD confirms PR81 published; prior phase-specific pending entries are historical, not current release status. PR81 records actual production and one new-URL IndexNow/Bing acceptance at 2026-10-14T14:45:12Z. Do not repeat that product notification today.
- Verified content gap: existing backing guide's PVC paragraph/related paths and RFQ options lag the independently listed PP/PVC product. Deepen that existing Blog with exact sourcing paths, six approval gates, a deviation record and a hypothetical substitution example; add reciprocal guide card to PVC product. No duplicate article URL or other product/country rewrite.
- Article publication date retained; current review date applied in source and targeted enhancement. Four existing image captions clarify generated illustration/evidence boundaries. Reuse existing visuals; no new generation needed. Product facts, schema, images, entity, trade terms, forms and tracking unchanged.
- Primary sources are CRI104 and Interface APAC installation guide, accessed Oct15, explicitly limited to industry context and manufacturer-specific example. GSC connector lacks target property and browser is signed out; no fresh traffic/index totals or effect attribution.
- Scope, scored candidates, content metadata, links, evidence, image decisions and review dates recorded in ops/backing-buyer-growth-20261015.md. Clean checkout/isolated branch; live HTML backups retained before edits. Rollback 346695de51126c7d5d051f3fb70477bd86acc118. Validation pending; temporary Preview-only frame fixture must be removed before final exact-head checks and merge. Only materially updated backing Blog is selected for the normal production IndexNow workflow.
- Local acceptance: Ops guard, SEO/link/placeholder audits, lint and full webpack build passed (220 generated pages; zero errors, one unchanged ProductImage img warning). Local HTTP Ops passed; updated Blog 200/single H1/self-canonical, published Aug25 and modified Oct15, old no-PVC-product sentence absent. Root sitemap count unchanged at266; 65 extracted article internal destinations returned direct200; reciprocal product resource link present. Only one date property differs in shared blog-data, preserving other article records. Complete English body and links appended to the existing scoped report. Preview/production checks still required.
- Preview acceptance: d4c941c58eb4997dc60d462ee4de6ec73f4e432d / READY dpl_3ZYfSKreykhNgYHi5FnaK2ZdJseC passed exact-head CI38664771078 and public HTTP Ops. Desktop1363px has no overflow and loaded hero; five image paths200. Real390×844 same-origin article/product frames scroll width382; six680px tables remain inside350px overflow-auto containers. Gate table visibly readable; quote click reaches existing contact with comparison product prefill, exact source URL and one quote hash; no submission. Temporary fixture removed in final candidate. Four image alts now explicitly match already-disclosed generated illustration captions. Sampled production baseline seven key pages200/singleH1/self-canonical/no indexing exclusion and sitemap266; not a full-site or Google-index audit. Final checks, production result and notification receipt to be recorded in PR82; do not infer publication from Preview alone.

## 2026-10-16 — Traceable sample approval and product-to-guide path

- Deepen existing /blog/commercial-carpet-sample-approval-checklist with sample origin/representation, partial approval, retained-reference/change control, a copyable request/record and matching buyer FAQ. Preserve September10 publication and existing image files; review date October16. Same intent/URL; no duplicate article.
- Correct its sample CTA source from generic /blog to the exact article path; only existing link data changes, no form/handler/tracking changes. Add one reciprocal resource card to the PP/PVC product; existing facts/brand/images/schema/quote unchanged.
- Evidence: five public pages direct200/oneH1/selfcanonical/no meta-noindex, root266. Public UFGS and Missouri buyer records support distinct sample/data/installation reviews; their dimensions, performance, warranty and project quantities are not supplier promises. Workflow and hypothetical example are clearly distinguished from actual projects. GSC unavailable in current connector/session; no current metrics or Google submission claimed.
- Baseline/rollback 9afae120e6a2508a9754c61e50b7a97f42cdde47 (PR82), READY production dpl_9nBzFQoPcL4rkM65DZaEqmNPJTkW. Before-edit live HTML/XML backed up outside repository; open PR71/19 excluded. Feature branch content/sample-approval-20261016.
- Full English body, metadata, evidence, priorities, internal-link mapping and observation plan in ops/sample-approval-growth-20261016.md. Initial stage: local content candidate, required checks/Preview/390px visual/no-submit RFQ acceptance and production verification pending. Temporary QA fixture must be removed before merge. Only materially changed Blog goes to IndexNow after production, not the recently submitted product.
- Local acceptance: locked dependencies, scope/SEO/link/placeholder audits, lint and full webpack production build/TypeScript passed; zero new warnings (existing ProductImage img warning only). Ten mocked IndexNow tests pass, no live notification. Local HTTP Ops and metadata/visible-schema FAQ checks passed. Actual Preview desktop/390px and exact final-head gates remain required.
- PR83 content head6904415 passed CI38833908004 and READY Preview dpl_9Z9uifducAYF2qqL99JcE4dMPGrT. Preview HTTP Ops and current article metadata/date/visible-schema parity passed. Desktop1363px has no overflow; actual390x844 same-origin frames show guide/product client=scroll382, with five680px tables inside348px scrolling containers. Existing hero/disclosures loaded. Product→sample guide→explicit RFQ retained product/source and a single fragment; contact fields visible with no floating quote overlay. No inquiry submitted. Hidden source field is browser-redacted; URL and unchanged component mapping reviewed.
- Temporary Preview fixture removed and allowed scope narrowed. Final evidence-only candidate requires its own CI/READY Preview/HTTP gate; production and actual indexing receipt are not claimed by this pre-merge entry. Existing shared footer identity/history claims were not reverified and remain outside this content-only scope.

## 2026-10-16 — Heathered gray product local preparation

- Add /products/carpet-tiles/heathered-gray-modular-carpet-tiles with four main and three detail design illustrations; native category record and listing; canonical metadata and factual Product/BreadcrumbList JSON-LD.
- Add product/source-prefilled existing contact links and sample-approval checklist link. No form or tracking logic changes.
- Preserve PR83 sample-approval changes and existing taupe directional hotel tile product. No size, material, ratings, MOQ, price, stock or lead-time assumptions.
- Local validation: ops guard passed (18 scoped files); lint zero errors and one pre-existing ProductImage raw-image warning; production webpack build and TypeScript passed; built HTML/schema/category/sitemap/RFQ query assertions passed. All previous product records and PR83 protected files verified unchanged. Browser viewport checks and real inquiry submission remain pending; no remote writes, Preview or production deployment. Rollback base: 0f176bc298223cfc592994cf76ebbd239f31ff71.

- Publication preparation authorized 2026-10-16: scoped feature PR/Preview workflow; temporary responsive fixture removed before staging the release tree. IndexNow manifest selects only new product and materially updated category; no notification or indexed outcome claimed before production.

## 2026-10-17 — Format comparison and commercial category decision path

- Deepen existing /blog/carpet-tiles-vs-broadloom-commercial-projects-guide; preserve URL, primary keyword and August17 publication. Put the general answer first, retain cinema coverage, replace format-based comfort/performance assumptions with construction-specific checks, add zone decisions, comparable installed-scope worksheet, hypothetical quantity/repair examples, copyable RFQ and six matching FAQ. Review date October17.
- Turn plain product paths into contextual links and preserve the existing related products. Explicit recommendation link now carries the exact article source. Add one buyer-comparison link inside the existing carpet tile category procurement section; category metadata, product cards, prices, FAQ and schemas unchanged.
- Evidence: live source and repository agree on the displaced answer and generic claims; last actual GSC checkpoint is Oct16 (article86/category99 impressions, zero clicks in displayed Sep19–Oct14 window). This does not establish a title/CTR cause or current ranking. Oct17 GSC browser is signed out and connector payment_required; no new data or Google request claimed. CRI104 planning reference reviewed as industry context only.
- Reuse both reviewed images; clarify hero illustration scope. No new generation or claimed product/project proof. Category trade copy corrected to owner-confirmed FOB Tianjin Port at hero and snapshot; remove unsupported24-hour price/sample/response copy. No forms, tracking, product facts, shared rendering, global index logic or route changes. PR84 product preserved; PR71/19 excluded.
- Clean baseline and rollback ea1d60ddba9bfbcb097146d4cbae996e0b0ec580 / READY production dpl_4NKsgTx79dwPG7HDZ7vusSYrr94A. Before-edit live article/category/contact and sitemap backups saved outside repository. Scope, candidate scores, complete English body and review plan in ops/format-selection-growth-20261017.md.
- Stage: local candidate. Required local checks, exact-head CI/READY Preview, desktop and actual390px same-origin frame acceptance, no-submit RFQ verification and final fixture removal precede PR merge. Only materially updated Blog selected for automatic production IndexNow; recently submitted category and Oct16 submissions are not repeated. Publication and receipt must be recorded after occurrence.
- Local acceptance: final scope/lint/SEO/link/placeholder audits and complete webpack/TypeScript build passed; only existing ProductImage warning. HTTP Ops/custom checks confirm five pages200/singleH1/selfcanonical, six matching FAQ, publication/review dates,66 internal destinations/assets200, preserved category schemas and unchanged sitemap267/blog64/products32. Two new draft hrefs corrected to existing canonical slugs during HTTP testing.
- PR85 implementation494f764 passed CI38989435398 and READY Preview dpl_3kN91WXosvDUt3VbQTxpQcoUEaJw. Desktop1363px no overflow, both illustrations loaded. Actual390×844 same-origin frames: guide/category width382, four680px tables contained348px; category→guide and guide→explicit RFQ work. Product prefill, exact source and one quote fragment confirmed; first required form fields visible, no floating quote overlay or submission. Temporary fixture removed before final checks; final exact-head gates and production receipt recorded in PR85 after occurrence.

## 2026-10-17 — Linear Accent Commercial Carpet Tiles

- Added a distinct gray/red linear design product with four main and three detail illustrations, visible AI disclosure, sample-first specifications and matching Product/Breadcrumb/FAQ structured data. No invented price, availability, ratings or reviews.
- Added category discovery and contextual sample-guide and office-planning-reference links; reused existing RFQ prefill without changing form handling.
- Preserved all existing URLs and records. Rollback base: `ea41126`. Validation and Preview review pending; no production release claimed.

- Acceptance: local production/TypeScript build and Ops guard passed; lint has zero errors and one unchanged ProductImage warning. Preview HTTP checks passed for one H1, canonical, five matching FAQ entries and seven image assets. Independent source/assets review passed. Actual 390×844 CSS-pixel iframe review passed: no horizontal overflow, gallery swaps, details, FAQ and product/source-prefilled RFQ with required fields visible; no inquiry submitted. Temporary QA frame removed from final candidate. Final exact-head CI/Preview and production verification remain release gates.


## 2026-10-18 — Concrete underlay/site-readiness content candidate

- Base/rollback ad5ff73b752b325b924c92293fb62f71d59d76fb (PR86); new Linear Accent product retained. Targeted deep update of existing concrete guide; no duplicate URL. July28 publication retained, Oct18 substantive modification. Add underlay/preparation distinctions, procurement brief, separate product/site approvals and seven parity FAQs; source references scoped to their own systems.
- One contextual PP/PVC product paragraph; no product facts, schema, gallery, forms, tracking, global index logic or deployment configuration changes. Existing hero reused with explicit editorial/non-evidence disclosure.
- GSC Oct18 signed out / connector payment_required. Historical Oct17 seven-impression query is a lead, not page attribution, current volume or a trend. Connected GA4 returned only an old-domain row, not VCARPETS conversion evidence.
- IndexNow manifest limited to material concrete update and newly published Linear Accent URL: PR86 actual notification step explicitly skipped unchanged manifest; no duplicate format-guide notice. Submission acceptance remains to be verified after production.
- Full copy, evidence, priorities, dependencies and next review dates: ops/concrete-readiness-growth-20261018.md. At this checkpoint: candidate, not production. Preview/CI/production closeout to be recorded with exact SHA/time in PR. Temporary390px QA frame removed before final release.

- Local acceptance: webpack build, lint0 errors/one pre-existing raw-img warning, ops guard, SEO/link/placeholder audits and10 IndexNow mock tests passed. Local production HTTP:29 linked URLs/assets200, root268/blog64/products33 sets unchanged, sevenFAQ parity and product schema preservation checked. Awaiting actual Preview/browser/CI.

- Preview acceptance: be2be3f1b60b3dd412c21d17f3d44b9ba4ce5853 / dpl_G7y1ewBoJyFfFT1jp8NzrKiwSyxs READY, CI39085256004 success, public Preview ops:verify and29 links/assets passed. Desktop and actual390px CSS-frame reading/RFQ prefill verified; product link navigated desktop/keyboard, narrow tables scroll inside container, no page horizontal overflow. No real lead or personal data submitted.
- Temporary QA HTML removed before final tree. Remaining final changes are records/removal only; final CI/Preview and production/notification closeout still required. PR87 is authoritative for subsequent stage and exact release receipt.


## 2026-10-20 — Owner-provided VCARPETS GA4 stream candidate

- Owner screenshot explicitly shows web stream for https://www.vcarpets.com, property544103330, stream15191882499 and measurement G-WBRQWMXJ7R; install request names misspelled vcarepts, resolved to established vcarpets.com project. Base/rollback edb68877b8b626fcdfce7e240ce010598666138d (PR87).
- Replace old GA4 G-T2VYHXTK1F and remove automatic legacy Google tag GT-NMDDTW67 fallback; explicit optional environment override retained. One existing consent-aware tracker, no raw second snippet in layout. Deduplicate optional same-ID config; analytics-only loads G-WBRQWMXJ7R and advertising-only uses existing AW loader.
- Existing consent UI/categories, event names/sanitization, Google Ads ID, Clarity/UET/Yandex, forms and SEO/content remain outside mutation scope. No GA4/Ads account links, key-event settings, budgets, audience or data-collection extensions. Vercel environment metadata has no GA4/Google-tag/GTM override; no environment variables changed.
- Interrupted browser connection on Oct18 made no source changes; fresh clone recovered remote main Oct20. Live home/category/contact HTML backed up before edits. Candidate only at this checkpoint; required checks/Preview/browser/production evidence to follow in PR closeout.

- Local acceptance: webpack production build, lint0 errors/one pre-existing raw-img warning, ops guard, SEO/link/placeholder audits passed. Five isolated consent/target initialization scenarios passed without live measurement requests; no additional tracker configured before consent and no same-ID duplicate config. Local production HTTP ops passed; URL inventory baseline268/64/33 retained for comparison. Preview/browser/production remain pending at this checkpoint.

- Preview acceptance:6fc3e439 /dpl_FzTCBW5caHoDs8R9Qy5HMVa68Utp READY; CI39355914667 success; Preview ops/HTTP checks passed with268/64/33 unchanged sitemap sets. Browser necessary-only0 Google tags; analytics-only1 new GA4 loader/init, route transition retained1; consent withdrawal reload removed Google tags; advertising-only1 existing AW loader/config and analytics denied. No personal data or sales enquiry submitted.
- Final change after this acceptance is records only. Exact final CI/Preview and production target-ID/consent checks remain required. PR89 closeout is authoritative for final deployment SHA/time and validation boundary. GA4 backend Realtime/DebugView receipt not yet verified.

## 2026-10-20 — Nylon commercial carpet tile procurement clarity

- Scope: existing nylon-office tile page plus category/backing-guide contextual links. No new URL, asset, performance claim, analytics or conversion-system change.
- Evidence: Semrush US desktop snapshot 2026-10-19 lists “nylon commercial carpet” position 52 (volume 90, KD 3; dated 2026-10-15), an estimated search opportunity rather than actual visits.
- Update: search-intent metadata, 50x50 cm module math, qualified layout/backing review, sample and B2B FOB Tianjin brief, visible/schema-matched FAQ, precise inbound anchors. Existing listed TDS/prices are labeled sourcing references rather than new promises. Removed unverified plank/free-sample/cleaning promises from page prose; left shared catalog and analytics untouched.
- Dates: only changed category/product lastmod values in the existing sitemap maps; backing-guide dateModified updated. No generation or indexing logic change.
- Validation: local ops guard, lint/build, Preview layout/SEO/link/FAQ checks and production SHA verification are recorded in ops/nylon-commercial-procurement-20261020.md.
- Rollback: d8dcfccac3e08e6b1dbd3a8a1a797f3132f32d2a. Revert the scoped PR if needed; no history rewrite.

## 2026-10-20 — Clarity contact-path conversion candidate

- Reviewed authenticated Last30days Clarity dashboard and home/contact/category heatmaps. Production-visited cohort93 sessions/32 users, quote clicks10/email4/WhatsApp2 sessions; these overlap and include possible staff/QA, not qualified leads. Mobile home28 pageviews:10% depth11; contact mobile5 pageviews. Full evidence/limitations/priorities in ops/clarity-contact-paths-20261020.md.
- Fix conclusive WhatsApp detour: shared existing caller helper now opens configured wa.me destination directly with context; saved legacy contact bridge remains functional as an anchor. Compact contact hero/intro and expose email/chat before form. Add direct WhatsApp and linked email address to existing conversion panel.
- Preserve PR90/main9fb9c4f4, all form fields/submission/delivery/success logic, GA4/Ads/Clarity consent and tracking; no real sales inquiry/message. No new images, routes or index-policy changes. Rollback baseline9fb9c4f4d57e929814a40358ac747b886b65c289. Feature PR/required checks/Preview/production gates remain required; this entry does not claim release.

- Acceptance: webpack/TypeScript, lint0 errors/one existing ProductImage warning, scope/SEO/link/placeholder audits and3 helper regression tests passed. CI39422799210 success/READY Preview dpl_KXeqJsgpi3RWDdBwJc1tbfLJteGB for head9393198. Public Preview ops:verify passed; actual desktop/390px contact, legacy bridge and category→RFQ/product prefill checked without submitting. Native WhatsApp handoff cannot be observed by cloud browser; no message receipt claim. Temporary QA fixture removed; final exact-head CI/Preview/production gates remain.

## 2026-10-20 — Office layout pattern decision guide candidate

- Follow PR91 production bccd7d0; preserve direct WhatsApp/contact improvements and PR90 nylon procurement changes. Deep-update existing office-carpet-tile-layout-approval-bulk-order URL, retaining Oct12 publication/keyword ownership. Add clear orientation/offset comparison, two original SVG schematics, zone/approval decisions, separated quantity assumptions, hypothetical arithmetic and source/product-aware RFQ, eight matching FAQs. Full English source and evidence in ops/layout-pattern-growth-20261020.md.
- Replace one keyword-list paragraph on GrayLine product with a useful layout approval guide entry. No product facts, claims, images, URL, form/tracking/consent or global index mechanism changed. New SVGs are geometric planning illustrations, not installations or product permissions. Existing AI illustration disclosures retained.
- Primary sources: Interface EMEA PDF revision27Apr2023/page11 visually verified; Shaw product-scoped installation bulletin; CRI commercial installation context. GSC connector payment_required, no current rankings/search volume/Google requests claimed. Prior Clarity counts do not establish layout-query demand or effective leads.
- Feature branch content/layout-pattern-decisions-20261020. Rollback bccd7d007199a2c2f6c57acbac88f5b9968e6a07. Initial candidate; required local, Preview, final CI and production acceptance to follow. IndexNow manifest only materially updated guide, no live receipt yet. Temporary mobile QA frame removed before final tree.

- Local acceptance: webpack production/TypeScript build, lint0 errors/one existing raw-img warning, Ops/SEO/link/placeholder/diff checks and10 IndexNow mock tests passed. Eight FAQ entries match visible source, Oct12 publication preserved, both original SVGs XML/visual checks pass. Successful live baseline backups captured before release; Preview/CI and production still pending.

- Initial exact head5a3dd69/CI39425484000 and READY Preview dpl_Hwu6xAVyrJdibb99i61DZxUCsPz4 passed; ops:verify and HTTP/FAQ/date/canonical/assets/internal anchors/sitemap inventory checked. Actual desktop1355px and390px iframe widths have no page overflow; comparison tables scroll in their own containers; both original SVGs load and image preview opens/closes. Product→guide→article-specific RFQ prefill checked without submission. Temporary QA file removed. Final app/assets identical to reviewed candidate; final exact-head checks and production/IndexNow receipts are authoritative in PR92 closeout, not implied by this pre-release record.

## 2026-10-21 — Raised-floor carpet tile procurement guide candidate

- Baseline/rollback4ac5341 (PR92); fresh remote recovery after workspace pruning. New distinct buying guide /blog/carpet-tiles-raised-access-floor-procurement-guide and one category entry, original three-record planning SVG, new keyword ownership and existing registry/sitemap mechanism. No global index or conversion behavior change; preserve PR90/91/92 and exclude draftPR88.
- Complete English source and evidence/decision/link/image map in ops/raised-floor-growth-20261021.md. Interface EMEA section3.4, Tarkett and Shaw scoped documents; no product compatibility/performance/certification/price/lead-time invented. Browser tool unavailable and cloud session blank; no fresh GSC/Semrush figures. Reddit summaries only, full retrieval failed; not performance evidence.
- Candidate only: local/Preview/CI/production acceptance pending. Temporary QA fixture removed before release; IndexNow manifest only new canonical guide. No live index notice or indexing claim.

### Local acceptance — Oct21
Full production webpack/TypeScript build passed. Lint0 errors/one unchanged ProductImage.tsx43 raw-img warning. Scope guard10 files, SEO/link/sitemap/placeholder/diff checks and10 offline IndexNow tests passed; no live notification sent by tests. Original SVG1200×675 Sharp rendering visually inspected; existing pictures untouched. Live baseline backups successful. Candidate still requires exact-head CI/READY Preview, actual desktop/390px UI, quote prefill, final fixture removal and production checks.

- Initial8af4196/CI39525042662 success; READY Preview dpl_AAP81MCwkM8ovmQyoY74jCWmEFB9. Ops and scoped HTTP/FAQ/category-schema/canonical/links/image/sitemap checks passed, expected Preview noindex header retained. Actual1355px desktop and390px iframe tested; no outer overflow, independent table scroll, originalSVG loaded. Category→guide→product-aware RFQ verified via pointer/keyboard without real submission. Temporary QA removed; application/asset blobs unchanged. Final exact-head and production/IndexNow closeout to be recorded in PR93, not implied by this checkpoint.


## 2026-10-21 — Owner-selected office acoustics and natural sisal blogs

Owner selected topics 2 + 4. Added two distinct English B2B guides with three original high-resolution concept images each, category entry links, visible FAQs, topic-prefilled inquiry links and exact IndexNow URL manifest. Rollback baseline: ae856495984cbb62b5b662ebff1a3f28001a692e. No global SEO, product facts, form, tracking, dependency or domain changes. Validation and release evidence: ops/blog-open-plan-sisal-20261021.md (pending at implementation).

Pre-production verification passed for PR94: release Preview direct-200 pages; 3 original images and 6 matching FAQs each; 20 internal targets; six image-byte hashes; Blog/category links; main sitemap 271 URLs; desktop and 390px browser review; both quote topics prefilled. Required PR checks passed at application commit 1526ef0. Evidence-only follow-up leaves application source/assets unchanged. Production and IndexNow remain to be verified after merge.

## 2026-10-21 — Gradient accent office carpet tile product

- Scope: new `/products/carpet-tiles/gradient-accent-office-carpet-tiles`, product catalog/category listing, seven edited visuals, buyer guides and an explicitly labeled planning reference. Preserve all existing product URLs.
- Source: exact Alibaba listing 1600066903386 inspected on 2026-10-21; PP loop pile, bitumen, 500×500 mm, pile weight 420 g/m². Owner separately confirmed the supplied gradient design is available as 50×50 cm squares. No inferred nylon blend, numeric thickness, certification, numeric price or delivered-project claim.
- FOB price: Request a project quotation. Port: Tianjin Port, China. No Offer/AggregateOffer structured data for this quotation-only product.
- Base/rollback: `e286217cda6d639386779ed691e942ab35b63718`. Production category HTML backed up before edits.
- Validation: baseline build passed; one pre-existing lint warning in ProductImage.tsx. Final ops:check and build pass; lint has no new warnings or errors. All 38 local semantic, asset HTTP, internal-link, category and sitemap assertions pass. Preview, independent visual QA and production verification pending; evidence will be updated before merge.

Pre-production verification passed for PR95 application commit9647ba576c07f27da4b1a0fc3883f8278d8ca480: Preview READY; required CI success; full Preview ops:verify and38 semantic/asset/link/category/sitemap assertions passed. Independent desktop1180px and supported narrow-window approximately500px content review passed product layout, four-image switching, full color board, FAQ, quote-prefill and category-card navigation. This is narrow desktop responsive QA, not390px emulation or mobile-UA testing. No browser policy bypass. Production verification and webmaster submissions follow merge.

## 2026-10-21 — Enrich gradient office carpet tile product title

- Owner requested a fuller search-friendly title for the just-published product.
- Name now states 50×50 cm, commercial PP loop pile, bitumen backing and office application; gradient distinction remains visible in supporting copy.
- Permanent URL, seven images, verified specifications and quotation-only FOB terms preserved; no nylon/bestseller claims.
- Category name, product options, Product schema source and RFQ prefill aligned. Preview review required before merge.
- Local validation: ops:check, lint, build, 39 HTTP/semantic checks and ops:verify passed; no new lint warnings.
- Owner requested first main-image scene revision: updated to a clearly different reception visualization, preserving gray/green carpet style. Versioned asset avoids stale cache; other six images unchanged. Final-head Preview QA required.


## 2026-10-21 — Balance polypropylene carpet tile product

- Added an independent Balance collection product page and visible image/title category card.
- Preserved existing products and URLs; reused the established quotation route.
- Added edited-image disclosure, buyer guides, labelled planning reference, FOB quotation wording and Tianjin Port.
- Verification and release details: `ops/balance-product-20261021.md`.
- Rollback baseline: `bf8b5de7bd6154e4e99aee54cbcf2301d255d641`.

Pre-production validation on application commit `33eba6658fad2e9b08287f3e6d003f7b24ea51d4`: Vercel Preview READY, required CI success, public Preview ops:verify and 21 HTTP/asset/link/sitemap checks passed. Independent browser checks passed four-image switching, seven image loads, FAQ expand/collapse, full product quotation prefill without submission, back navigation and category-card return. Desktop 1180 CSS px and ordinary narrow window approximately 502 CSS px had no horizontal overflow; this is narrow desktop-browser QA, not mobile-UA emulation.

## 2026-10-21: Homepage PageSpeed and accessibility

- Scope: homepage image-manifest payload, color contrast and carousel touch target sizing. No content, lead flow, consent, analytics or indexing changes.
- Baseline official PSI: mobile 83/93/100/100; desktop 99/93/100/100 (performance/accessibility/best-practices/SEO).
- Rollback: 8b4c1b7f189dfa89560304148cef89b9686ca5b0. Validation and Preview are pending; production has not been changed by this branch.

- First Preview (58b732ee459d7ac3df27bfdce02a88601e67907b, dpl_2qqbUQ2aXfRzeNKk3w7s5VBPRjxg) passed required CI, ops:verify and desktop carousel, inquiry-navigation and cookie-preferences checks without submitting a lead. Official mobile filmstrip showed intact layout. PSI Preview mobile 80/97/100/100 and desktop 96/97/100/100: touch-target failures resolved, but contrast remained and performance was not improved on this run. These are Preview lab scores, not production results.
- Second pass fixes the remaining reported contrast nodes. The floating inquiry receives only server-projected product/category identities instead of importing the whole catalog; exact inquiry href and tracking identity equivalence passed on 33 routes. Initial homepage JavaScript falls from 784,473 to 715,988 raw bytes versus first Preview; the unused homepage monospace font is no longer preloaded. Font availability, inquiry behavior, consent and all trackers are unchanged.
- Current local scope guard, lint (zero warnings/errors), 224-page production/TypeScript build, SEO/link/sitemap/placeholder audits and diff checks pass. Exact-head Preview and final UI checks remain required before merge. Production remains unchanged at this checkpoint.

- Second-pass application commit 300367eac36d91b6f63a80d083ebd46d80d5d23a: READY Preview dpl_EZNERZvTePLKUvPC2HwmSTB4U8uk and required CI passed. Preview ops:verify passed. Actual 1180px desktop review has no horizontal overflow; loaded hero images, 44px indicators, navigation expand/collapse, necessary-only consent choice, category/product floating inquiry identity and product-name prefill all passed without sending a lead. Official mobile final screenshot was reviewed with intact logo/navigation, hero and three cookie controls.
- Official second Preview PSI: mobile 88/100/100/100 (LCP 3.8s, TBT 40ms, CLS 0.017); desktop 100/100/100/100 (LCP 0.8s, TBT 0, CLS 0.026). Report https://pagespeed.web.dev/analysis/https-carpet-website-4qls927ca-mike123-s-projects-vercel-app/jifgq254bo. Mobile performance is still below 100; no all-device 100 or production score claim. No CrUX field data available. This evidence-only checkpoint changes no application code/assets; final exact-head checks and production verification follow.

- Release checkpoint: the owner explicitly confirmed moving this optimization PR to review and merging after successful tests on 2026-10-21. No further image-quality experiments or application changes are included in this release. Revalidate the exact final head and Preview before merging; retain the original rollback commit above.

## 2026-10-22 — Carpet tile delivery inspection and site-storage guide

- Added a distinct B2B guide at `/blog/carpet-tile-delivery-inspection-site-storage-checklist` covering controlled order records, carton labels, quantity, visible condition, hold/release authority, site storage and installer handoff.
- Added one contextual reverse link from `/products/carpet-tiles#batch-zone-spare-record`; preserved all existing product and Blog URLs.
- Added one original 1200×675 procurement-process SVG, explicitly labelled as a planning diagram rather than product, factory, delivery, certificate or client-project evidence.
- Primary sources inform the procurement controls but their numeric conditions and proprietary systems are not stated as VCARPETS specifications. No price, MOQ, lead time, certification, factory, product-performance or universal acclimation claim was added.
- GSC connection did not expose the VCARPETS property, and no Semrush report, fresh Clarity sample or qualified-lead dataset was available. No current rank, volume, index count, traffic or conversion claim is made.
- Index notification manifest contains only the new canonical guide; no prior URL is repeated. Verification and release evidence is recorded in `ops/carpet-tile-receiving-growth-20261022.md`.
- First Preview review found FAQ schema without visible FAQ output in the shared route. Added six matching visible FAQ answers inside this article rather than expanding release scope to the shared Blog template; exact-head Preview revalidation is required.
- Exact application head `20ca895ce7ed63ceab12a0c793f6699a5275fc2a` passed Site Ops Guard run 39704811012. READY Preview `dpl_5knoJGiCNisBZYgP7AMqC7QBZiy2` passed HTTP/SEO/FAQ/link/CTA-prefill and 1363px desktop review without submitting a lead. A 390px emulator was unavailable; the shared responsive template is unchanged and both tables retain their existing horizontal overflow containers.


## 2026-10-22 — Product evidence copy, batch 1 of 2

- Owner request: rewrite existing product pages with a conclusion of at most 50 English words, H2 evidence sections, a third-block sourced supplier comparison, final long-tail FAQ answers under 80 words, and factual wording.
- Scope: 15 existing hotel broadloom, public-area, nylon-office and PP/PVC tile routes; two dedicated server-rendered product-copy/template modules. Existing URLs, source product records, images, global indexing, forms, tracking infrastructure and dependencies remain unchanged. The remaining 12 routes are a separate batch.
- Evidence: original production HTML for all 27 detail routes backed up from immutable deployment dpl_DXb2K2f8iT8q6K6oDeJBvQQR2Kc5 (main bdab5270a61ef91c3513dc17bc9cf3832acee2aa). Public competitor facts are attributed at the table row; own dimensions are catalog references, not lab verification.
- Copy: distinct construction/application details per SKU; separate Axminster, printed/tufted, sisal, rugs and miners-moss matting; no invented performance results, stock promises, free samples, fixed current prices or universal production deadlines. Paid sample and written-quote wording uses existing owner policy. Product/FAQ/Breadcrumb JSON-LD matches rendered copy; quotation-only Product has no invented Offer.
- Validation: copy checks report 35–46 words per opening and 49–57 words maximum per FAQ answer across 27 prepared profiles. Local ops guard, lint (zero errors/warnings), production build, and rendered-HTML checks passed for 15 routes: HTTP-independent prerender checks cover H1/canonical, third-block table order, every H2 having a data point, FAQ/schema equality, image existence, fragment targets and inquiry destinations. Exact-head Preview/CI remains the release gate. Existing view_item and quote/contact events for the two instrumented products retain their SKUs and event names.
- Rollback: bdab5270a61ef91c3513dc17bc9cf3832acee2aa; use a normal revert or prior production deployment if required.


## 2026-10-22 — Product evidence copy, batch 2 of 2

- Completes the same owner-approved rewrite for the remaining 12 carpet-tile detail routes, using the dedicated template and SKU profiles from batch 1. All 27 existing English product detail routes now share the requested content order while retaining distinct construction and application facts.
- Scope: 12 existing route files and two operations records. No new route, source price/MOQ/schedule record, asset, form, tracking infrastructure, global SEO or dependency changes. Original HTML is retained from dpl_DXb2K2f8iT8q6K6oDeJBvQQR2Kc5.
- Content: conclusions under 50 words; H2 sections with catalog data or explicit review counts where no specification exists; third-block supplier table links to Victoria Linen and Curran Ridge Tile sources; final six long-tail FAQs with matching JSON-LD. Unknown dimensions on Linear Accent/Heathered Gray remain unknown.
- Validation: local ops guard, lint and production build passed; all 27 rendered pages passed H1/canonical, opening limits, third-block comparison, per-H2 data, 162 FAQ/schema pairs, image paths, final FAQ and inquiry destination checks. Exact-head CI and public Preview are the remaining release gates. Preserve canonical URLs, sitemap counts, quote/contact destinations and image evidence labels.
- Rollback: prior batch 1 production; use an ordinary revert for this route-only follow-up.

## 2026-10-23 — Hospitality construction guide and broadloom category alignment

- Deeply updated the existing `/blog/axminster-vs-wilton-vs-tufted-hospitality-guide` instead of creating a duplicate. Preserved the June23 published date; Oct23 records the substantive review. Full English comparison covers structure versus colouring, hotel zones, evidence, pattern/seam review, comparable quotations, alternative-approval records and six visible matching FAQs.
- Updated `/products/wall-to-wall` to use the reviewed product names/summaries, contextual construction-guide entries and FOB Tianjin Port quotation wording. Removed stale category-wide price/MOQ/lead-time/stock/CIF/DAP promises and unsupported cost/speed generalizations. The original guestroom event identity remains intact.
- Replaced the guide’s unverified durability-chart role with an original labelled 1200×675 procurement SVG. No generated photo or technical cross-section is presented as product evidence.
- Evidence: CRI business selection, Bloomsburg weave structures and Tarkett DESSO Gravure pages read Oct23. No competitor specifications transferred. GSC property/session and fresh Semrush/Clarity data were unavailable; no rankings or conversion change claimed.
- Rollback: `c0da0a585954cce480170007f48aa5451d75e190`. Existing live HTML backed up before editing. Research, link map, dependencies, checks and release receipt: `ops/hospitality-construction-growth-20261023.md`.
- At this checkpoint: content implemented; local checks, Preview, PR and production verification pending. Submission manifest contains only the two materially updated canonical URLs.
- Local acceptance: 9-file guard, zero-warning lint, 224-page production/TypeScript build, SEO/link/asset/placeholder and diff checks passed. Seven HTTP resources and 57 internal targets passed; six visible FAQ/schema pairs match, old published date remains, category event identity remains, sitemap remains 274 URLs and both changed pages are included. Original SVG rendered and visually inspected. Preview and production remain pending.
- PR103 application commit `88088e44d41f8d5f175c9eb0d51a511a95e5a57b`: required CI run39883175444 passed; READY Preview `dpl_6BUXtuKNhB6Dxo3zVxBj5tkgtLUk` passed ops:verify and the same seven-resource/57-link assertions. Actual1363px desktop review passed guide/table/image/category/FAQ/product navigation and topic/source-prefilled contact without submitting a lead. Mobile emulator unavailable; official mobile PSI returned429, so no mobile score or emulated-device acceptance claimed. Evidence-only follow-up leaves application/assets unchanged; final checks and production closeout follow.

## 2026-10-24 — Office carpet tile evidence and procurement copy

- Owner requested continuation of the competitor recommendations and product copy format: conclusion within 50 English words, H2 sections with verifiable data, third content block as supplier comparison, and final long-tail FAQ answers within 80 words.
- Refines fourteen existing carpet-tile detail pages through a tile-only copy module and conditional server rendering. Replaces prior comparator rows with named Interface On Line and Judong Thunderclap product references checked Oct24. Distinguishes 25×100 cm plank and 50×50 cm square formats without claiming equivalent performance or price.
- Rewrites openings and six FAQs per tile; retains catalog-reference limitations. Adds five document checks separating dimensions/material from fire, acoustic, rolling-chair and emissions evidence. Unconfirmed Linear Accent and Heathered Gray dimensions remain unconfirmed. Existing design images remain labelled; no new image or performance claim.
- Replaces directory-order related tiles with explicit material/backing/design groups and links existing commercial category, office requirements, fiber guide and technical-document pages. Preserves all 27 product URLs, original catalog records, assets, conversion destinations, tracking, global SEO and dependencies.
- Fourteen production HTML pages backed up before editing at `/workspace/scratch/29fa4f5d9a82/office-tile-backup-20261024`. Rollback commit: `a9f4686070952100c01e335ceed3f585f6ef6fb6`. Full source and verification record: `ops/office-tile-evidence-20261024.md`.
- Implementation checkpoint: lint passed with no errors or warnings; local production build, complete rendered checks and exact-head Preview/CI validation are required before merge. No Google ranking or AI citation result is claimed.
- Local acceptance: six-file scope guard, zero-error/warning lint, production/TypeScript build and all27 rendered product checks passed. Fourteen revised tile openings contain32–42 English words; all84tile FAQ answers are60 words or fewer, with matching visible/schema text. Third-block comparisons, per-H2 data, five-document records, unknown-format handling, internal destinations and subjective-word checks passed. All13non-tile profile outputs are unchanged against starting main. Preview/UI and exact-head CI remain the release gates.
- First application head `d3f08ac1a36936b91ed6d250fead06c7db7b8fb8`: CI run39986021621 and READY Preview `dpl_7PnpZyatYHGFucXYC2NPYrYXG5xa` passed; Preview ops:verify passed. Actual1363px desktop review confirmed table/source readability, FAQ expansion and product-prefilled contact navigation without submitting a lead. Preview exposed a sticky-header overlap on product anchors; tile-only scroll offsets and a corrected FAQ topic sentence address it. Revalidate the final head before merge. Narrow-device emulation is unavailable in the current browser surface; responsive overflow containers were reviewed, with no device-test claim.


## 2026-10-23 — Crawler exclusions and Organization schema correction

- Bounded AI-discoverability repair: repeat the existing `/api/` and `/admin/` exclusions for the named crawler group, because specific user-agent groups do not inherit wildcard rules. Preserve every existing user agent and public `Allow: /`, including all existing training-crawler choices. This is crawler guidance, not an authentication or security control.
- Remove the unsupported `Manufacturer` class from the shared organization `@type`; retain `Organization`, the stable entity ID, all existing entity fields, product manufacturer relationships and visible manufacturer wording.
- Scope: two runtime files and the two required operations records. No URLs, visible copy, product facts, consent, API, forms, tracking, security, billing, dependency or sitemap changes.
- Evidence: live home HTML and robots backed up before editing. Official references: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec and https://schema.org/manufacturer .
- Rollback baseline: `31ed9798340fae5e9c5611d26a72a2d2a089fb5d`. Local checks, one exact-head Preview, independent review and required CI are the release gates; production verification and GSC/Bing submission follow normal merge. No ranking or AI-citation gain is claimed.
- Local acceptance: four-file Site Ops Guard, SEO audit for 99 page files, link/sitemap audit, zero-error/warning lint, 13 existing offline tests and the 224-page production/TypeScript build passed. Focused source/rendering assertions verify all 20 user-agent entries, unchanged public access/host/sitemap, and the three global JSON-LD objects with only the intended Organization type difference. Exact-head Preview, independent review, CI and production checks remain pending.

## 2026-10-24 — Commercial carpet quote comparison guide (release candidate)

- Preserve the existing pricing/MOQ/lead-time article URL and original publication date. Remove five numeric price, MOQ and fixed lead-time rows that lack current product-matched quotation evidence; replace them with a complete comparison framework for product scope, quantity, sales unit, approval, packing, schedule milestones and FOB Tianjin Port handoff.
- Add six concise buyer FAQs, product and procurement links, and a project-prefilled contact path. Add one reverse link from Commercial Terms and record both keyword owners and 2026-10-24 sitemap dates.
- Reuse existing procurement-planning images; no generated asset or product/factory/case evidence added. No product records, forms, tracking, global schema, robots, canonical logic, dependencies, URL or customer contact changed.
- Evidence and priority: `ops/commercial-quote-comparison-growth-20261024.md`. Rollback baseline: `151632fdb2ef2e74d1f858807d0a1d398b996e79`. Local full-repository build is unavailable because the public Git source cannot be cloned in this runtime; required CI, Vercel Preview and production checks remain release gates. No ranking, index or inquiry gain is claimed.



## 2026-10-24 — Concise concept-image notices (Preview review)

- Shorten existing shared and Australia concept captions to “AI-generated concept · Not a product or project photo.”
- Keep the planning reference's hypothetical status in a short plain sentence; remove its alert-like border and duplicate AI explanation.
- Set project and country image notices to readable 12px regular text, 1.4 line height and 4px top spacing. No new labels on genuine photography.
- Preserve image assets, ratios, commercial terms, technical content, SEO/schema, forms and consent. Base and rollback: `611756a9f9aaff395e4b636fb42902214e67765a`.
- Validation: local Ops Guard, ESLint, production build (224 static pages) and diff whitespace checks passed. Normal Vercel Preview review is required before merge. Representative pre-change production HTML retained locally. No production merge in this change record.


## 2026-10-24 — E3 carpet tile replenishment guide

- Owner selected E3: dye-lot records, reserve stock and later replacement. Added one English answer-first guide with four distinct AI-generated planning images and compact provenance captions.
- Added existing category, delivery guide, sample guide and clearly labelled office planning-reference links; no invented product specifications, prices, universal reserve percentage or matching guarantee.
- Blog index, keyword ownership and existing sitemap data updated; global generation logic, robots, forms, tracking and production settings unchanged.
- Rollback source: e84181af3663b00542daf78cfd6a379c307951aa.
- Added an opt-in compact caption flag on this article only (12px, normal weight/case, 4px spacing); existing articles retain their rendering.
- Local validation: Site Ops Guard passed (11 scoped files), ESLint passed, Next.js 16.2.9 production build passed (224 static pages). Generated assets are distinct by file and pixel hash. Batch/zone/spare anchor exists in the category source.
- Preview and independent desktop/mobile validation are pending; do not merge before acceptance.


## 2026-10-25 — Commercial carpet supplier verification guide

- Add one answer-first English guide for importers, distributors, contractors and project buyers verifying a commercial carpet supplier before a bulk order.
- Separate legal counterparty, supplier role, nominated product, technical evidence, sample control, quotation scope, payment controls and inspection planning; no supplier audit, compliance guarantee or universal price/MOQ/lead-time claim.
- On the carpet-tile category, replace category-level manufacturer/factory-price wording with the verified B2B supplier/wholesale role and add one reverse link from the existing RFQ-planning path.
- Reuse existing sample-approval planning illustrations with explicit non-evidence captions; no new generated image or product/factory/case claim.
- Evidence and priority record: `ops/supplier-verification-growth-20261025.md`. Rollback baseline: `0ad7f69c97c93e0e57dec265f4d36cbd0cd7ede1`.
- No product specification, offer, rating, form, tracking, robots, global schema, dependency, URL or deployment configuration change. Required CI, Vercel Preview, visual review and production verification remain release gates.

## 2026-10-25 — 500 m² office carpet tile specification guide

- Added one user-selected English article with four original AI-generated concept images and explicit illustration captions.
- Added existing-template listing, related product links, unique keyword ownership and pending IndexNow URLs; existing sitemap derives the new article from blog data without logic changes.
- Hypothetical 500 m²/50 cm calculation separates net tiles, assumed waste/spares and carton rounding. No actual client case or unsupported certification claim.
- Rollback baseline: `d1f58d623f9084df739f15d6e030f40d519e94cb`.
- Validation: scope guard, lint, build and preview checks recorded in release evidence before merge.

## 2026-10-25 — Linear-block PP office carpet tile product

- Added one owner-requested standalone product, visible category entry and office-planning reference link. Existing product records and URLs are preserved.
- Reuses EvidenceProductPage with optional source note and resource supplement; existing invocations are unchanged. Four main plus three detail images are edited appearance concepts, not customer or performance evidence.
- Supplier-reference PP, PVC backing, 50×50 cm format, 520 g/m² pile weight, 4.0±0.5 mm pile height, approximately 6.0 mm thickness and 20 tiles / 5 m² packing are qualified pending quoted-SKU/sample approval. No washable, certification, numeric price or stock claim. FOB price is Request a project quotation; port is tianjingang.
- Exact Alibaba listing and technical table were read after owner-authorized CAPTCHA interaction. Conflicting pile-construction labels are disclosed; no third-party certificate reuse.
- Rollback baseline: `db1081824822fed22128811868b2e4ce05b38734`. Scope, lint, build, preview and production validation are recorded before final delivery.


## 2026-10-25 — Category evidence and office buyer-source consistency

- Approved goal: publish the two scoped GEO improvements requested by the owner: existing-page discoverability and verifiable procurement answers.
- Affected URLs: `/products/carpet-tiles` and `/resources/ai-commercial-carpet-source-guide`. Rollback base: `681119361976105b229eb5d8ec8f266aca501d1e`.
- Before: the category's nylon card and CollectionPage list asserted Class 33/antistatic performance while the product page required matched reports; category-level MOQ and production windows implied shared terms. The latest 500 m² guide lacked a contextual category entry.
- After: visible cards and structured list reuse the existing product evidence summaries; three named-model examples separate supplier, catalog and design-only evidence. MOQ and timing require written model-specific confirmation. The directory and category link to the existing quantity/specification guide; the new PP product's construction stays model-specific and its edited images are labelled. No product record, route, global SEO logic, dependency, form or analytics handler is changed.
- Baseline: ops guard, lint, SEO audit, link/sitemap audit and production build passed. An initial local dependency symlink caused a Turbopack environment failure; materializing the same locked dependency files resolved it without repository configuration changes.
- Browser baseline: parent independently checked live category → new PP and older nylon product navigation, Back and Forward. Canonicals were correct; no lifecycle metadata change was made.
- Independent review: restored all existing contextual installation, maintenance, concrete, raised-floor and format-comparison links after replacing the generic decision cards; added a regression assertion for these paths.
- Verification: final ops guard, lint, SEO audit, link/sitemap audit, production build and 14 built-HTML regression checks pass. The saved live baseline fails the 5 intended improvement checks while existing route/canonical/product protections pass. Preview/production receipts will be recorded with the PR before release. Local Chromium launch is blocked by the execution environment; supported cloud-browser Preview checks are required before merge.

## 2026-10-26 — Commercial carpet packing-list and carton-label guide

- Added one answer-first B2B guide that reconciles the purchase order, carton or roll label, export packing list and shipment-release record before dispatch.
- Added contextual reverse links from the existing FOB Tianjin Port and delivery-inspection guides, forming a pre-shipment-to-arrival procurement path.
- Added one original 1200×675 procurement SVG; it is labelled as a planning diagram, not product, factory, shipment, document or client evidence.
- Trade.gov, IMO CTU and Mohawk public guidance inform the workflow. Third-party numeric limits, packing methods and product claims are not transferred to VCARPETS.
- No price, MOQ, lead time, certification, factory, product performance, form, tracking, robots, global schema, dependency, canonical or URL change.
- GSC access did not expose the VCARPETS property, and no current Semrush, Clarity or qualified-lead dataset was available; no rank, traffic, index-count or conversion claim is made.
- Rollback baseline: `d59cc6e3145ab5cd3f896052f0106b738775e824`. Research, scores, image decision, links and release plan: `ops/carpet-packing-docs-growth-20261026.md`.
- Local, Preview, CI and production validation are pending at this implementation checkpoint.
- Local Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits, 225-page production build and focused rendered checks passed. Preview, client-side prefill, CI and production remain pending.

## 2026-10-27 — Production recovery and commercial carpet project closeout guide

- Restored the existing Vercel `carpet-website` project after the public domain and deployment returned HTTP 503 `DEPLOYMENT_PAUSED`; the same production deployment returned HTTP 200 after resume. No domain, DNS, billing, environment or deployment setting was changed.
- Added one complete answer-first English guide for commercial carpet project closeout: final product identity, accepted installation zones, product-matched maintenance file, spare inventory, open issues and responsibility owners.
- Added contextual reverse links from the existing delivery-inspection, replenishment and maintenance-planning pages, connecting pre-installation records to facilities handover and later replacement.
- Added one original 1200×675 labelled procurement SVG. It is a process diagram, not product, installation, inspection, warranty, factory or client-project evidence.
- General closeout controls were checked against GSA contract-file examples updated Mar31,2026. Commercial maintenance boundaries were checked against CRI 204/facility guidance and Interface's product-specific, facility-customized maintenance guidance. No third-party cleaning interval, warranty, product specification or service promise was transferred to VCARPETS.
- Fresh VCARPETS GSC data was unavailable: connected properties did not include `vcarpets.com`, and the alternate connector returned `payment_required`. Semrush and Clarity data were unavailable. GA4 account `544103330` (“地毯网站”) was read for two complete equal 28-day periods; the current sample was only 17 sessions/11 users and one attributable Google-organic session, so it informed page-path priority but supports no trend, ranking or qualified-inquiry claim.
- Rollback baseline: `ac8f398fd067e3f32f1d9ba73e0dad30422cca80`. Existing production HTML for the three revised pages was saved before editing. Full evidence, candidate scores, link map, dependencies and release checks: `ops/commercial-carpet-closeout-growth-20261027.md`.
- Local acceptance: 11-file Site Ops Guard and local HTTP ops verification passed; lint completed with zero errors/warnings; SEO, link/sitemap, asset and placeholder audits passed; Next.js 16.2.9 production/TypeScript build generated 225 pages. Focused checks passed for the four scoped pages, category/contact targets, new Blog sitemap entry, one H1, self-canonical, indexability, six visible/schema-matching FAQs, CTA prefill and direct SVG response. The corrected 1200×675 SVG was rendered and visually inspected. Preview, CI, PR merge and production verification remain release gates.
- PR116 application head `3825b5673aab23d5ab382f9f770513c2119a1af7`: Site Ops Guard run `40431439857` succeeded; READY Preview `dpl_DsjySFnWVwh9WCDxJwW1UtUr6i6f` passed authenticated HTTP, canonical/body/image/FAQ/schema/sitemap/reverse-link checks. Desktop visual review passed and the article CTA reached the existing contact form with product and source prefill; no lead was submitted. A true390px emulator was unavailable, so no mobile-device acceptance is claimed; shared responsive template is unchanged and wide tables retain contained horizontal scroll. This evidence-only follow-up changes no application or asset file. Exact final-head CI/Preview, production and notification receipts remain release gates.

## 2026-10-28 — Commercial carpet purchase-order and production-release guide

- Added one complete answer-first English guide connecting approved sample/quotation records to a controlled carpet purchase order, exception log and authorized production-release revision.
- Added contextual reverse links from sample approval, quote comparison and packing/label guides, plus a project/source-prefilled inquiry path using the existing contact form.
- Added one original 1200×675 labelled procurement SVG. It is a workflow diagram, not a PO, product sample, production record, contract, factory or client-project document.
- Trade.gov, Acquisition.gov and ICC sources support general transaction, quantity/date and named-port controls. Government procurement wording is used only as a control example; no external product specification, commercial term or private-contract rule is transferred to VCARPETS.
- Current VCARPETS GSC/Bing data was unavailable because the relevant connected property was absent and the alternate connector returned `payment_required`; no current ranking, query or index-count claim is made. No Semrush account was connected. GA4 account `544103330` was read for two complete equal 28-day periods; the current sample was only 20 sessions/13 active users with two quote-form clicks and one WhatsApp click, without a form-success or qualified-lead event.
- Rollback baseline: `da0e0ccb6d92af18f0086583e31893ebccf3717b`. Existing production HTML for the three revised pages was saved before editing. Full evidence, scores, link map, image decision and release plan: `ops/commercial-carpet-purchase-order-growth-20261028.md`.
- Local Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits and the 225-page production build passed. Focused local HTTP checks passed for the article, three reverse-link pages, products, contact, Blog sitemap and SVG; H1, canonical, indexability, answer/source content, image, CTA query, reverse links and six visible/schema-matching FAQs were verified. The rendered 1200×675 SVG was visually corrected and inspected. Preview, CI, production and index-notification receipts remain release gates.
- PR117 application head `a62b914b472dc5c6628b96297636935e6cf4110e`: Site Ops Guard run `40613905239` succeeded; READY Preview `dpl_6UEqykSYLkr6XZFTb33cejBUoSxs` passed authenticated HTTP, canonical/body/image/FAQ/schema/sitemap/reverse-link checks. Desktop visual review passed, and the article CTA reached the existing contact form with product and source prefill; no lead was submitted. A true mobile emulator was unavailable, so no mobile-device acceptance is claimed. This evidence-only follow-up changes no application or asset file; exact final-head CI/Preview, production and notification receipts remain release gates.

## 2026-10-28 — Carpet shedding inspection (preview preparation)
- Adds original article, four labelled illustrations, related product and quotation links.
- Reddit questions and CRI guidance inform the evidence checklist; no remote diagnosis or warranty promises.
- Rollback baseline: f83af39f0de28cc43aa05ff59635ae2ae8c22c3c. Tests and Preview pending; not yet published.

## 2026-10-29 — Commercial carpet warranty-claim documentation guide candidate

- Start from production/main `bba21a020f4044bebad07f2b53bc622c85348d4a`; preserve PR117 purchase-order controls and PR118 shedding guide.
- Add one answer-first B2B guide that connects written terms, exact order/product identity, affected-zone evidence, installation and maintenance records, intervention history, notice route and requested outcome. It does not create a warranty, diagnosis, coverage or remedy.
- Add contextual reverse links from the shedding, project-closeout and supplier-verification guides plus one product/source-prefilled inquiry path using the existing form.
- Add one exact 1200×675 SVG planning diagram; it is not a warranty, defect photo, inspection, remedy or client-project record.
- CRI installation/maintenance guidance and one Interface product-specific warranty example inform the evidence controls. No third-party duration, threshold, exclusion, remedy, maintenance interval or product claim is transferred to VCARPETS.
- PR118 production was verified at `dpl_DtdBchPWuQPBnw4AS9mpjNgFihz9`. Its IndexNow workflow `40709000637` sent no live request because the release manifest had no changed URL; today's manifest includes that still-new canonical once with today's new canonical.
- Current VCARPETS GSC and Semrush data are unavailable. GA4 2026-09-30 to 2026-10-27 is only 22 sessions/14 active users, two quote clicks and one WhatsApp click; no traffic, ranking, conversion or qualified-lead gain is claimed.
- The live site contains broad manufacturer/factory identity claims plus founding year and workforce fields across a large source scope. The owner instruction requires evidence before claiming an owned factory; a dedicated evidence/identity remediation plan is recorded but not bundled into this content release.
- Rollback baseline: `bba21a020f4044bebad07f2b53bc622c85348d4a`. Full evidence, scores, link map, image decision and release plan: `ops/commercial-carpet-warranty-claim-growth-20261029.md`. Local, Preview, CI, production and notification receipts remain release gates.
- Local Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits and the 225-page production build passed. Focused local HTTP checks passed for the article, three reverse-link pages, contact route, Blog sitemap and SVG; one H1, title, canonical, indexability, direct answer, CTA query, six visible/schema-matching FAQs and exact 1200×675 dimensions were verified. The SVG was rendered and visually inspected. Preview, exact-head CI, production and notification receipts remain release gates.

## 2026-10-29 — PP cloud and geometric carpet-tile product
- Added one standalone product and category record for owner-confirmed 100% PP variants: gray cloud about 6 mm; black-gray geometric 5.4 mm. Other construction values remain variant-specific and pending.
- Added seven disclosed AI-edited design illustrations, category links, sample-approval guide reverse link and hypothetical office-planning reference link; no real client installation claimed.
- FOB port: tianjingang; FOB price: Request a project quotation. No numeric Offer, availability or performance rating invented.
- Rollback base: `965f1e6425f7a190cd3ddad9f3fcab046d75003e`; live affected HTML backed up before edits. Existing conversion handlers unchanged.
- Validation: `npm run ops:check`, `npm run lint`, full `npm run build`, local `npm run ops:verify -- --origin=http://127.0.0.1:3130` passed. Static checks confirm one H1, self-canonical, Product/Breadcrumb/FAQ JSON-LD and seven distinct assets. Preview and independent QA remain required before production merge.
- Independent mobile/desktop visual QA passed. Corrected only the new product and changed carpet-tile category lastmod to 2026-10-29 in both sitemap data maps; no global date refresh.

## 2026-10-29 — PP cleaning buyer guide
- Selected Carpet2 original article; four new disclosed AI planning illustrations.
- Exact PP variants linked without inferring washability. Existing canonical/schema/sitemap registry reused.
- Rollback baseline: 84052d3c7c44ebf986d60cdd2e8c940d438835b8. Preview and parent QA required before merge.

Preview acceptance: original article and four new planning images independently checked on desktop and mobile; metadata, FAQ, directory, sitemap and existing CTA navigation passed. Owner specifically approved the three required same-repository operation-record updates; no permissions or customer data changed. Full build and operations checks rerun before ordinary merge.

## 2026-10-30 — Commercial carpet pre-installation meeting checklist candidate

- Adds one complete English B2B guide assigning product, site, installation-system and zone-release decisions before commercial carpet work starts.
- Adds three contextual reverse links and one existing inquiry path with product/source prefill; no form, email, WhatsApp, tracking or lead-data code changes.
- Adds one exact 1200×675 SVG planning workflow. It is not a site inspection, substrate test, installation approval, product photo or delivered-project record.
- CRI installation guidance supplies the technical boundary; one Reddit thread is only a buyer-question signal. No universal moisture limit, adhesive, acclimation time, responsibility allocation or product guarantee is added.
- Current GSC reporting remains unavailable (`payment_required`), and no Semrush report is connected. No ranking, volume, index or inquiry-growth claim is made.
- Rollback baseline: `9cc543b9445a263e3bdce154bb10df272566a2bc`. Evidence, scoring, link map, image decision and release plan: `ops/commercial-carpet-preinstallation-meeting-growth-20261030.md`.
- Local Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits and the 226-page production/TypeScript build passed. Focused HTTP checks passed the article, three reverse links, Blog sitemap, SVG and contact route; one H1, canonical, indexability, direct answer, CTA query and six visible FAQ/data pairs were verified. The SVG was rendered and visually corrected. Preview, required CI, production verification and one-time notification remain release gates.

## 2026-10-31 — Commercial carpet floor transition planning checklist candidate

- Adds one complete English B2B guide that coordinates complete carpet and adjoining-floor build-ups, door movement, edge protection, wheeled routes, accessory responsibility, sample/mock-up scope and transition-aware RFQ inputs.
- Adds two contextual reverse links and one existing inquiry path with product/source prefill; no form, email, WhatsApp, tracking, lead-data or open PR124 files are changed.
- Adds one exact 1200×675 SVG planning workflow. It is not a site measurement, transition profile specification, installation approval, product photo or client-project record.
- CRI installation guidance and a Shaw manufacturer-specific bulletin support the technical boundary. One public RFQ and one Reddit discussion are demand clues only. No external numerical limit, proprietary profile, local code rule or repair advice is transferred to VCARPETS.
- Current GSC/Bing reads remain unavailable (`payment_required`), the other connected GSC organization lacks VCARPETS, and no Semrush connector is available. No ranking, volume, index-count or inquiry-growth claim is made.
- Rollback baseline: `74c3369b4692d2e0f7994151040e22a39cb1a30a`. Evidence, scoring, image decision, links and release plan: `ops/commercial-carpet-transition-growth-20261031.md`.
- Local, Preview, CI, production and one-time notification receipts remain release gates at this candidate checkpoint.
- Local acceptance: exact-scope Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits and the 226-page production build passed. Local HTTP and focused article checks passed H1, metadata, canonical, indexability, direct answer, six FAQ pairs, reverse links, Blog sitemap, SVG and encoded CTA link. Preview client prefill, required CI, production and notification remain release gates.



## 2026-10-31 — Selected E1 after-hours office installation bid guide (pending Preview)

- Adds `/blog/after-hours-carpet-tile-installation-office-bid-breakdown` with a bid-scope comparison table, three visible FAQs, four editorial images, official CRI and real Reddit context, and existing product/cost/subfloor links. No Reddit labour rates used as benchmarks.
- Adds registry/listing and keyword ownership. Existing automatic sitemap, metadata and FAQ schema retained. HTTPS source citations permitted by the existing paragraph-link renderer without raw HTML.
- Scope excludes forms, APIs, product claims, pricing, credentials and pending unrelated form work. Ten allowed files including four images.
- Rollback remote base: `0e16190154f05c34bcf9dd81fc4d4e1795943d40`. Local QA snapshot is not remote history.
- Validation: local ops guard and lint passed; initial production build passed (226 pages); final rebuild after removing an optional related-product card hit external Google Fonts fetch errors. Four 1536×1024 assets inspected and distinct hashes verified. Local HTTP article/source links and sitemap checked; Vercel Preview, mobile screenshots and required PR checks remain pending. Production publication is not claimed.


## 2026-11-01 — Existing carpet tile category procurement refinement (draft)

- Refines only `/products/carpet-tiles`: office/commercial search snippet, concise project-intent introduction, quotation inputs and two sample/quantity FAQs generated from the existing shared FAQ source.
- Retains product data, images, canonical, keyword ownership, internal/CTA URLs, forms, tracking and every existing blog. No universal performance, price, MOQ, schedule or client-delivery claims added.
- Rollback base: `d9b3f6e3e5c2a7daa6399537b16122da8d6bd9e1`. Production HTML captured privately before editing.
- Local checks, Preview, required CI and exact-PR release approval remain gates; this entry does not claim production publication.
- Local acceptance: Site Ops Guard, lint, exact final-code production/TypeScript build (226 pages), full local-origin ops verification and focused rendered H1/metadata/canonical/indexability/10-FAQ checks passed. Existing href, quote and asset attributes are byte-for-byte unchanged. Preview visual checks and exact-PR release approval remain pending.

## 2026-10-30 — Draft: associate existing inquiry labels with fields
- Scope: LeadCaptureForm labels only; full/quick/sample variants retain all field names, validation, handlers, product context and consent.
- Evidence: live Contact fields lacked programmatic label associations. Product route, prefill and quote anchor passed desktop read-only checks.
- Validation: local SSR/invariant tests, ops:check, lint and production build passed. No real inquiry sent.
- Required Preview/browser/mobile/real-delivery gates pending. This is not a production deployment receipt.
- Rollback base: 74c3369b4692d2e0f7994151040e22a39cb1a30a.

## 2026-11-02 — Draft: resolve PR #124 conflicts
- Retain every current main record and all product/SEO/source-draft logic; merge main without rewriting history.
- Label-only patch retained across full/quick/sample forms; regression baseline advanced to `6c0532093e08fcd3e6274924e7df29a360c6c593`.
- Validation results are recorded in PR #124; no real inquiry, merge or production deployment is authorized by this draft repair.


## 2026-11-03 — Tokyo planning-copy consistency (draft, not deployed)
- Scope: `/projects/multi-floor-office-carpet-tiles-tokyo`; only case-5 text in `src/lib/data.ts`.
- Made reference scale and hypothetical status explicit; replaced completed-client/outcome claims with planning objectives and verification requirements. No route, image, form, schema or other case changes.
- Base/rollback: `041964d773d0463cdfd68e070067b23f28f59d1c`. Live HTML backed up locally before applying changes.
- Syntax and scoped-data regression passed; full validation is being recorded in the draft PR. Preview and production verification pending. No merge/deployment authorized by this draft.

- 2026-11-03 local acceptance: ops:check, lint, TypeScript/production build (226 pages), local-origin ops:verify, executable-data regression and rendered H1/canonical/indexability/disclosure/inquiry-link/JSON-LD checks passed.
- Owner approved draft-PR push and possible automatic Preview. No merge or production release approval.

## 2026-11-05 — Commercial carpet protection and handover guide

Owner requested the recurring integrated VCARPETS B2B growth implementation and full English buyer article. Publish `/blog/commercial-carpet-protection-handover-checklist` to close the workflow gap between pre-installation release and project closeout. Add a direct answer, zone protection schedule, system-specific method boundary, responsibility matrix, occupied-site access controls, removal/cleaning/acceptance gates, copyable record, six FAQs and an article-specific inquiry prefill. Add contextual reverse links from the existing pre-installation and closeout guides.

Use one exact accessible workflow SVG; do not use generated product, factory or client evidence. No product specification, certification, price, sample format, MOQ, production timing, protection material or installation service is promised. No form, tracking, route template or global schema behavior changes. Branch `content/commercial-carpet-protection-20261105`; rollback `2eacf977b75d874d28c3cfd8ad7c37987fda5a4d`. Exact sources, scoring, access limitations, image mapping and monitoring are recorded in `ops/commercial-carpet-protection-growth-20261105.md`.

Local acceptance passed: Site Ops Guard, zero-warning lint, SEO/link/asset/placeholder audits, the TypeScript/production build (226 pages), local-origin HTTP checks for all three affected articles, one H1, title, canonical, indexability, workflow SVG, encoded RFQ CTA, FAQ schema, reverse links and root/Blog sitemap inclusion. Preview, required CI, production and one-canonical notification remain release gates.

PR #131 Preview `dpl_asPm1EZany8DCat6tViYsuZksxLB` reached `READY` for exact head `ae6c7436592a3b84018b2eaab8c4b510286a395e`; Site Ops Guard and Vercel checks passed. Desktop visual review and CTA navigation passed, including source retention and the `Commercial carpet project protection planning` product prefill. No inquiry was sent. The available remote browser did not expose a true mobile viewport, so narrow-device visual confirmation remains an explicit follow-up. Production and one-canonical notification remain release gates.


## 2026-11-05 — Evidence-backed sitemap lastmod repair (local candidate)

Correct the 28 verified root/split date contradictions and six additional substantiated stale dates through an explicit per-URL date registry. Preserve all loc values, sitemap generation/membership, canonical, robots, priorities, frequency and cache settings. Source dates and commit evidence are in `ops/sitemap-lastmod-evidence-20261105.json`; dates reflect content changes, not this repair date. Original article publication dates remain untouched.

Rollback: `922fb225644d660a830fbcc24e41e35e0a08e014`. Public audit backup: 289 GET results plus eight sitemap XML snapshots stored outside the repo. No IndexNow batch is changed or resent. Local tests pending. No remote push, build, Preview or production deployment has been requested. Release remains gated on current budget, conflict review, exact-head CI and Preview verification.

Local acceptance: three regression groups passed, proving all 289 root loc entries and seven split-map URL/frequency/priority/header sets remain unchanged and every overlapping date now agrees. Site Ops Guard and ESLint passed with zero code errors/warnings. One Next.js 16.2.9 production build and TypeScript check passed (226 generated pages); no second build was run. Local HTTP ops verification and eight-endpoint XML comparison passed, with root count 289 and zero split/root date mismatches. An initial cross-command localhost check could not reach the server; running the server and check in the same command resolved the environment lifecycle issue without changing application code. No real inquiry or search-engine submission was made. This remains a local candidate, not production completion.

Release authorization: parent supplied the user's exact sitemap correctness instruction and authorized one branch push/Preview, normal PR merge and production verification within the user-approved US$53 team budget (parent's current budget record: US$48.21 used at 09:43 UTC). Latest main remains the rollback SHA; the verified Vercel project `prj_W2oIVAQd3PkX1jP8cfKKyeOmI6xI` maps HCJJY123/carpet-website to www.vcarpets.com. No budget setting is changed. Preview/CI and production acceptance remain pending.


## 2026-11-06 — Nylon tile underfloor-heating approval guide

- Added one original product-linked English guide and four distinct concept illustrations. No universal UFH suitability, temperature, TOG or energy-saving claim.
- Added one contextual reverse link, exact publication/modification dates, keyword ownership and one-new-URL notification manifest.
- Preserved product records, forms, metadata templates, domain configuration and all unrelated content.
- Local checks and Preview/production verification must pass before release is reported complete. Rollback base: 01b163c6a918d21bb70ca0a0b2b9e5bd126b14b0.
- Local acceptance: exact 13-file ops guard, ESLint, SEO/link/asset/placeholder audits, TypeScript and one full production build passed. Explicit-loopback local server passed ops:verify and focused article/schema/four-image/reverse-link/CTA/sitemap checks (290 root URLs, 82 blog URLs, six FAQ entries). Default-host local start failed on environment network-interface enumeration; explicit 127.0.0.1 worked without application changes.
- Image contact sheet inspected: four separate compositions; no fabricated certification, report or performance values. Formal desktop/mobile Preview QA remains a release gate.

## 2026-11-07 — Semrush-led hotel broadloom and office carpet tile procurement paths

- Uses current Semrush US desktop competitor-page evidence for Interface, Shaw Contract and Ege Carpets as demand and content-architecture input; all traffic, keyword and AI values remain third-party estimates, separate from VCARPETS Search Console and inquiries.
- Rebuilds `/solutions/hotel-hospitality` around hotel zones, named product routes, physical samples, evidence, layout approval and a source-prefilled B2B FOB Tianjin inquiry. Removes unsupported category-wide ASTM/EN, material, gauge, width, wear-class, acoustic, MOQ and delivery claims.
- Corrects `/solutions/office-carpet-tiles-supplier` so module, packing, backing, fixing, samples, MOQ and timing remain tied to the selected product and written quotation.
- Substantively updates the complete English guide `/blog/carpet-tiles-vs-broadloom-commercial-projects-guide` with office and hotel product shortlists, quote paths and qualification inputs. Original publication date and permanent URL remain unchanged; modification date is 2026-11-07.
- Reuses existing illustrative assets. No product record, form handler, tracking, API, dependency, schema template or new URL is introduced. Rollback base: `7c648c4599d2879ce233fe4017e290451c757036`.
- Live HTML for all three indexed URLs was backed up before editing. Local, Preview, required CI, production and one-time notification receipts remain release gates at this checkpoint.
- Local acceptance: exact-scope Site Ops Guard, zero-warning ESLint, SEO/link/asset/placeholder audits, TypeScript and the 226-page production build passed. Same-process local-origin verification passed all site checks; all three affected URLs rendered HTTP 200 with one H1, self-canonical, indexability, updated title/content, FAQ schema where applicable and encoded source/product inquiry context. No inquiry was sent.

## 2026-11-08 — Hotel ballroom carpet RFQ checklist candidate

- Adds one complete English B2B guide at `/blog/hotel-ballroom-carpet-rfq-checklist` for ballroom zones, current drawings, construction selection, artwork and sample scope, roll direction and seams, transparent quantity, construction-matched evidence, packing, FOB Tianjin quotation inputs and controlled production release.
- Adds a contextual procurement-guide module only to `/applications/hotel-ballroom`; other application pages keep their existing content.
- Reuses the existing 1536 × 1024 ballroom application image with an explicit illustrative-evidence caption. No generated product, factory, certificate, sample, TDS, test or client evidence is added.
- The specified Semrush entry showed an expired login on 2026-11-08. No current Semrush metric is invented. The 2026-11-07 US desktop competitor estimates remain third-party context and are kept separate from unavailable VCARPETS GSC and inquiry data.
- No product record, form handler, tracking, API, dependency, crawler rule or global schema behavior is changed. No universal rating, waste percentage, MOQ, price, sample format, production time or certification is claimed.
- Branch `content/hotel-ballroom-rfq-20261108`; rollback `9d470a0f94ff4d17dacdceddeef064b8656e6481`. Full evidence, scoring, link map, image decision and measurement plan: `ops/hotel-ballroom-rfq-growth-20261108.md`.
- Local checks, exact-head Preview, PR checks, production approval, production verification and one-time indexing decision remain distinct gates. No real inquiry or search notification is sent.


## 2026-11-08 — AI search procurement examples

Added a worked 50×50 tile count, a 4 m printed broadloom cut example and a like-for-like hotel carpet quotation comparison to three existing product pages. Example allowances are labelled assumptions; no new performance, price, case or certification claims. Existing product metadata, inquiry handlers and URL structure are preserved. Rollback base: f2c3eb9c43c1008ef5de1c563d6f973b21195590. Validation and release evidence are recorded in the associated PR.

## 2026-11-12 — WhatsApp contact and footer QR
- User-authorized contact: +86 188 3027 8977 (Rose); QR: https://wa.me/8618830278977. The supplied contact QR was decoded but is app-only; the number-based QR supports app/web handoff.
- Updated shared WhatsApp configuration and legacy contact bridge; preserved prefilled inquiry messages and existing tracking. Added a clickable 144px white footer QR with an accessible label, visible number and scan/click instruction.
- Updated WhatsApp references in AI source files; separate telephone and WeChat retained.
- Scope: shared footer and WhatsApp contact paths across all VCARPETS pages. No URL, product, form, email, dependency or deployment configuration changes.
- Rollback baseline: 7f100f21c828a8aff5fd585294d620880ded9e41. Revert this PR if required.
- Validation: QR round-trip decode passed; required source checks, build and Preview conversion/layout checks recorded with the PR.

## 2026-11-12 — WhatsApp RFQ drafts and page attribution
- User requested preset wording like the supplied WhatsApp screenshot and InflatCustom, across all three specified sites.
- VCARPETS drafts now include application, carpet construction, area/quantity, dimensions, material/backing, design, destination, delivery date and sample/document needs. Existing custom request text is retained.
- All shared contact links carry Source, Page, Intent and URL. Client enhancement refreshes current-page context before native navigation and works independently of optional analytics consent.
- The footer uses a new versioned QR asset pointing to /api/whatsapp. That static 307 utility prepares a full draft with website/QR attribution; a static QR does not claim to know the precise page it was scanned from.
- Receiver remains +86 188 3027 8977. No form/email delivery, indexed content, canonical, schema, sitemap, robots, dependency or tracking behavior changes.
- Rollback baseline: 312a38efbf5fa59cb3f2698bf568d377b27bd9bb. Use PR revert if needed.
- Validation: contact-path regression tests, scope guard, lint/build, short QR decode, Preview attribution/redirect and production checks are recorded with this change's PR. No real messages or inquiries are sent during QA.


## 2026-11-12 — Responsive image delivery and page loading

- Approved scope: owner requested unified page/image performance optimization for VCARPETS and InflatCustom. This repository handles VCARPETS only. Rollback baseline: `7ec39eec211d53df827aeb2a13eada99b440ab72`.
- Generate content-hashed responsive WebP derivatives for referenced local images not already covered by the existing AVIF/WebP manifest. Original images, dimensions, colors, product data and published URLs remain available. Build cache reuses previously encoded derivatives.
- Resolve each image entry on the server, including the product gallery, so browser bundles no longer contain the complete site image manifest. Match main-image and thumbnail sizes to their layouts.
- Load the first carousel image before warming hidden slides; skip background warming on slow or data-saving connections and avoid banner-page prefetching.
- Preserve all consent/tracking, forms, email and native WhatsApp paths. No messages or inquiry submissions are part of verification.
- Validation: locked-dependency install, lint, scope guard and full production build passed. All 1,384 generated variants for 300 additional images passed dimension/aspect checks. Preview checks and production verification follow. A 640px case thumbnail is 40,772 bytes compared with its 365,664-byte original.


## 2026-11-17 — Draft: broadloom sample approvals and quantity basis

- Existing `/products/wall-to-wall` only: distinguish artwork proof, physical strike-off and construction sample; clarify net area versus ordering allowance.
- Base/rollback: `b19ced3a650c836070190010b05657b624b41ad3`. Live HTML backup retained in `ops/backups/20261117/wall-to-wall-before.html.gz`.
- No new route, product fact, metadata/schema, CTA, tracking, form or global-setting change. No production deployment authorized or performed.
- Evidence and validation: `ops/broadloom-approval-20261117.md`.


## 2026-11-18 — PR #141 release authorization and preview acceptance (not yet deployed)

- Subsequent explicit user production authorization: `Sentinel_5c1c9f1f9c148191bcd66806e074d3b1`, 2026-11-18 03:49:52 UTC, verified by coordinating thread; initial draft-only entry above is retained as history.
- Content scope remains the three existing wall-to-wall text edits at `9c969b3bec1858042b0cfbbea2110e0603f92560`; this follow-up modifies only release records.
- Existing Preview ops:verify and form-label/WhatsApp source tests passed. Prior exact-head lint/build passed. Coordinating-thread UI zoom/window checks around 2026-11-18 22:50 UTC covered 390x505, 375x505 and 1440x946 CSS viewports, with matching client/scroll widths (382, 367, 1432), no changed-text overflow and clicked RFQ/recommendation links reaching the intended Contact anchor/prefill. At 375px Company was visible and operable. Not a physical-phone test; no input or submission was made.
- Full evidence and boundaries: `ops/broadloom-approval-20261117.md`. No Yandex/tracking/forms or other protected settings were changed; broader Step 0 is not declared complete.
- Refreshed rollback baseline: `b19ced3a650c836070190010b05657b624b41ad3` / Mike deployment `dpl_F1qgM8t4f4xvVJddbnpE1PajV46G`. Final head/check verification and production acceptance remain pending; this entry does not claim merge or deployment.

## 2026-11-23 — HTML parsing and broadloom sitemap date

Keep the Yandex counter initialization in the document head and render its no-script tracking pixel inside the body. The wall-to-wall sitemap date follows the substantive sample-approval and order-quantity update in PR #141 (production on 18 November UTC). Rollback base: `7a71ce00a99b9d054f3d43d549b458f9713fa2ac`.

## 2026-11-26 — Mobile homepage banner

Serve portrait AVIF crops from the same three originals and preload the matching first image. Baseline homepage performance was 93 on mobile and 100 on desktop.

## 2026-11-26 — First paint

Inline the initial mobile banner and defer speculative slide warming on touch devices. Keep desktop imagery, responsive navigation and enquiry links.

## 2026-11-26 — Stabilize homepage carousel image changes

Retain the four-second rotation and manual controls. Load the next banner before switching its photo and caption and provide enough initial portrait pixels for a full phone screen. Rollback base is 55f0fa779e4ffeabbfd7fd093be8123960979943.

## 2026-11-26 — Yandex Analytics consent

Only load the existing Yandex counter (111239007) after Analytics opt-in. Recheck consent before initializing a delayed script and stop the active counter on withdrawal, including a preference change from another tab. Omit the optional no-JavaScript pixel because server rendering has no verified consent. Use the isolated browser smoke test before release; no requests, hits or goals should reach analytics vendors during QA. Base: `55f0fa779e4ffeabbfd7fd093be8123960979943`.

## 2026-11-26 — Avoid route downloads behind a closed navigation menu

The homepage trace recorded 84 Fetch requests. The header prefetches mobile routes only after opening the drawer and its section, and keeps desktop submenu links available on activation. All destinations and contact handlers are preserved. Rollback base: e55e676b8fc76346d724b2c3a268ac996bfd4ca3.

## 2026-11-26 — Office carpet tile sample handoff (candidate)

Clarify office-zone sample inputs; link the existing phased-renovation RFQ guide. Correct this category’s export copy to FOB Tianjin Port for bulk orders and replace its general compliance claims with model-specific document requests. The sample target, form fields, tracking and linked guide are unchanged. Preparation only; recover by reverting this isolated change. Base: `55f0fa779e4ffeabbfd7fd093be8123960979943`.

## 2026-11-27 — Hotel carpet samples and broadloom bid comparison

Preview candidate for the two hotel procurement pages. Adds zone-specific sample approval and compares available roll lots with made-to-order broadloom. Rollback base: 5ae585cc111cb57a816f433f443309b879e733bd.

## 2026-12-18 — OPS-20261218-801 (draft)

Link /blog/why-hotel-carpet-patterns-look-busy to the hotel project checklist for sample, quantity and spare stock planning. No route or form change. Original main f6b7d595d2a9f23f8855d60e6325fca2d9e4fa9f. Revert this PR to roll back. Production review pending.
