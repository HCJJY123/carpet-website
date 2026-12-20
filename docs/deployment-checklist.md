# Historical deployment checks · 2026-08-06

Archived test evidence for a former branch. For current release gates and rollback see [the site guide](../SITE_OPS_GUIDE.md). These results do not authorize deployment or verify a new revision.

## Historical status

- Branch: `feature/backlink-readiness`
- Build status: passed locally with network access for Google Fonts.
- Production deployment: not performed in this continuation because the supplemental instruction forbids direct production deployment without permission.

## Recorded checks

- [x] `npm run lint`
- [x] `npm run audit:seo`
- [x] `npm run audit:links`
- [x] `npm run audit:assets`
- [x] `npm run audit:placeholders`
- [x] `npm run build`
- [x] Local production HTTP spot check for key routes.

## Local HTTP Spot Check Results

- `/resources` - 200
- `/resources/technical-library` - 200
- `/resources/downloads/hotel-broadloom-procurement-guide` - 200
- `/applications/office` - 200
- `/products/office-carpet-tiles` - 200
- `/quality-control` - 200
- `/certifications` - 200
- `/sitemaps/products.xml` - 200
- `/sitemaps/resources.xml` - 200
- `/not-a-real-page-for-404` - 404
