<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# VCARPETS site operations rules

Scope changes to VCARPETS (vcarpets.com) only. Apply [the site guide](SITE_OPS_GUIDE.md) alongside the current [six-site rules](https://github.com/HCJJY123/six-sites-ops/blob/main/AGENTS.md). Keep one scoped record per task in `ops/change-request.json`. Prior records never authorize new work.

- Preserve the owner-confirmed identity, permanent URLs including `/projects/<slug>`, backups and conversion paths. Never copy published content from InflatCustom or another site. Shared infrastructure code is allowed.
- Work on `cg/OPS-YYYYMMDD-XXX-<slug>` under the applicable locks. Never push directly to `main`. Use a Draft PR, the required checks, Preview, independent review and owner approval for the exact head before release.
- Choose local tests by risk and reuse matching evidence. The site guide defines mandatory release checks.
