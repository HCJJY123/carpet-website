import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const failures = [];
const warnings = [];

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

function git(args, allowFailure = false) {
  try {
    const output = execFileSync("git", args, {
      cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024,
    });
    return args.includes("-z") || args[0] === "show" ? output : output.trim();
  } catch (error) {
    if (allowFailure) return "";
    throw error;
  }
}

function refExists(ref) {
  return Boolean(git(["rev-parse", "--verify", "--quiet", ref], true));
}

function matches(file, pattern) {
  if (pattern.endsWith("/**")) {
    const prefix = pattern.slice(0, -3);
    return file === prefix || file.startsWith(`${prefix}/`);
  }
  if (pattern.endsWith("*")) return file.startsWith(pattern.slice(0, -1));
  return file === pattern;
}

function collectChangedFiles(baseRef) {
  const changed = new Map();
  // A rename must pass checks for both the deleted and the new path.
  for (const refs of [[`${baseRef}...HEAD`], ["HEAD"], ["--cached", "HEAD"]]) {
    const parts = git(["diff", "--no-renames", "--name-status", "-z", ...refs]).split("\0");
    for (let i = 0; i + 1 < parts.length; i += 2) {
      const [status, file] = [parts[i], parts[i + 1]];
      if (!changed.has(file) || status === "D") changed.set(file, { status });
    }
  }
  for (const file of git(["ls-files", "--others", "--exclude-standard", "-z"]).split("\0").filter(Boolean)) {
    if (!changed.has(file)) changed.set(file, { status: "A" });
  }
  return changed;
}

function collectAddedCode(baseRef, changed) {
  const pieces = [];
  pieces.push(git(["diff", "--unified=0", `${baseRef}...HEAD`]));
  pieces.push(git(["diff", "--unified=0", "HEAD"]));
  pieces.push(git(["diff", "--cached", "--unified=0", "HEAD"]));

  const codeFiles = new Set([...changed.keys()].filter((file) => /^(src|app|pages|public)\//.test(file)));
  const added = [];
  for (const diff of pieces) {
    let currentFile = "";
    for (const line of diff.split("\n")) {
      if (line.startsWith("+++ b/")) currentFile = line.slice(6);
      else if (line.startsWith("+") && !line.startsWith("+++") && codeFiles.has(currentFile)) added.push(`${currentFile}:${line.slice(1)}`);
    }
  }

  for (const [file, detail] of changed) {
    if (detail.status === "A" && codeFiles.has(file) && fs.existsSync(path.join(root, file))) {
      for (const line of fs.readFileSync(path.join(root, file), "utf8").split("\n")) added.push(`${file}:${line}`);
    }
  }
  return added.join("\n");
}

function parseKeywordMap() {
  const file = path.join(root, "keyword-map.csv");
  if (!fs.existsSync(file)) {
    failures.push("keyword-map.csv is missing.");
    return;
  }
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean);
  if (lines[0] !== "url,primary_keyword,search_intent,status,notes") failures.push("keyword-map.csv has an unexpected header.");
  const urls = new Map();
  const keywords = new Map();
  for (const [index, line] of lines.slice(1).entries()) {
    const [url, keyword, intent, status] = line.split(",");
    const row = index + 2;
    if (!url?.startsWith("/") || !keyword || !intent || !status) failures.push(`keyword-map.csv row ${row} is incomplete.`);
    if (urls.has(url)) failures.push(`Duplicate keyword-map URL: ${url} (rows ${urls.get(url)} and ${row}).`);
    if (keywords.has(keyword)) failures.push(`Duplicate primary keyword: ${keyword} (rows ${keywords.get(keyword)} and ${row}).`);
    urls.set(url, row);
    keywords.set(keyword, row);
  }
}

const baseline = readJson("ops/site-baseline.json");
const changeRequest = readJson("ops/change-request.json");
const baseRef = process.env.SITE_OPS_BASE_REF || (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : "origin/main");
if (!refExists(baseRef)) throw new Error(`Cannot verify scope without the base ref: ${baseRef}`);
const changed = collectChangedFiles(baseRef);
const changedFiles = [...changed.keys()].sort();

const hasText = (value) => typeof value === "string" && value.trim().length > 0;
const { taskId, task, approvedBy, allowedPaths, approvedCategories, rollbackCommit } = changeRequest;
if (!hasText(task) || !hasText(approvedBy)) failures.push("ops/change-request.json must name the task and approval source.");
if (!Array.isArray(allowedPaths) || !allowedPaths.length || !allowedPaths.every(hasText)
    || !Array.isArray(approvedCategories) || !approvedCategories.every(hasText)) {
  throw new Error("ops/change-request.json needs allowedPaths and approvedCategories arrays.");
}

if (changedFiles.length) {
  const branch = process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || git(["branch", "--show-current"]);
  if (!/^OPS-\d{8}-\d{3}$/.test(taskId) || !branch.startsWith(`cg/${taskId}-`) || branch === `cg/${taskId}-`) {
    failures.push("Use cg/OPS-YYYYMMDD-XXX-<slug> matching the current taskId.");
  }
  // GitHub checks out a synthetic merge. Bind the record to the actual PR fork point.
  const base = git(["merge-base", baseRef, process.env.SITE_OPS_HEAD_SHA || "HEAD"]);
  if (rollbackCommit !== base) failures.push("rollbackCommit must match this branch's verified base.");
  const prior = JSON.parse(git(["show", `${base}:ops/change-request.json`]));
  if (!changed.has("ops/change-request.json") || prior.approvedBy === approvedBy) {
    failures.push("Record the current task authorization. Do not reuse a previous PR's scope or approval.");
  }
  if (changed.has("CHANGELOG_OPS.md")) {
    const original = git(["show", `${base}:CHANGELOG_OPS.md`]);
    if (!fs.existsSync("CHANGELOG_OPS.md") || !fs.readFileSync("CHANGELOG_OPS.md", "utf8").startsWith(original)) {
      failures.push("CHANGELOG_OPS.md is append-only. Preserve historical entries.");
    }
  }
  if (changedFiles.length > 20) {
    const { largeChangeApproval, approvedFileLimit } = changeRequest;
    if (!hasText(largeChangeApproval) || largeChangeApproval === prior.largeChangeApproval
        || !Number.isSafeInteger(approvedFileLimit) || approvedFileLimit < changedFiles.length) {
      failures.push("More than 20 files require a current written approval reference and sufficient approvedFileLimit.");
    }
  }
}

for (const file of changedFiles) {
  if (!allowedPaths.some((pattern) => matches(file, pattern))) failures.push(`Out-of-scope file: ${file}`);
}

if (changedFiles.length > baseline.maximumChangedFiles && process.env.SITE_OPS_APPROVED_LARGE_CHANGE !== "1") {
  failures.push(`${changedFiles.length} files changed; the independent technical ceiling is ${baseline.maximumChangedFiles}.`);
}

const sensitiveRules = [
  { category: "seo-global", pattern: /(^|\/)(robots|sitemap|proxy|middleware)(\.|\/)|src\/app\/layout\./ },
  { category: "navigation", pattern: /(^|\/)(Header|Footer|Navigation|Navbar)\.(js|jsx|ts|tsx)$/i },
  { category: "conversion", pattern: /(contact|inquiry|lead|whatsapp|email|api\/lead)/i },
  { category: "conversion", pattern: /(?:^|[\/_.-])forms?(?:$|[\/_.-])|[A-Za-z]Form(?:s?\.|[A-Z])/ },
  { category: "database", pattern: /(visitor-intelligence|wrangler|schema\.sql|d1)/i },
  { category: "build-config", pattern: /(^|\/)(package(-lock)?\.json|next\.config\.|vercel\.json)/ },
];

for (const file of changedFiles) {
  for (const rule of sensitiveRules) {
    if (rule.pattern.test(file) && !changeRequest.approvedCategories.includes(rule.category)) {
      failures.push(`${file} requires approved category "${rule.category}".`);
    }
  }
}

for (const [file, detail] of changed) {
  if (detail.status === "D" && /(src\/(app|pages)\/.*\/page\.|src\/(data|lib)\/|robots|sitemap|package-lock\.json)/.test(file)) {
    if (changeRequest.protectedUrlsChanged !== true || !changeRequest.approvedCategories.includes("url-change")) {
      failures.push(`Protected route or data file deleted/renamed without URL-change approval: ${file}`);
    }
  }
}

const trackedEnv = git(["ls-files", ".env", ".env.*"], true).split("\n").filter((file) => file && file !== ".env.example");
if (trackedEnv.length) failures.push(`Tracked environment files are forbidden: ${trackedEnv.join(", ")}`);
if (!fs.existsSync(path.join(root, "package-lock.json"))) failures.push("package-lock.json is missing.");

const addedCode = collectAddedCode(baseRef, changed);
if (/\b(noindex|nofollow)\b|\b(index|follow)\s*:\s*false/i.test(addedCode) && !changeRequest.approvedCategories.includes("seo-global")) {
  failures.push("New noindex/nofollow behavior requires seo-global approval.");
}
if (/BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY|\bghp_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9_-]{20,}|NEXT_PUBLIC_[A-Z0-9_]*(SECRET|PASSWORD|PRIVATE|TOKEN)/.test(addedCode)) {
  failures.push("Possible secret or private value detected in added code.");
}

parseKeywordMap();

async function request(url) {
  try {
    return await fetch(url, { redirect: "manual", cache: "no-store" });
  } catch (error) {
    const reason = error?.cause?.code || error?.message || "unknown network error";
    failures.push(`Unable to reach ${url}: ${reason}.`);
    return null;
  }
}

const originArg = process.argv.find((arg) => arg.startsWith("--origin="));
if (originArg) {
  const origin = originArg.slice("--origin=".length).replace(/\/$/, "");
  const normalize = (value) => value.replace(/\/$/, "");

  for (const sitemap of baseline.sitemaps) {
    const response = await request(`${origin}${sitemap.path}`);
    if (!response) continue;
    const text = await response.text();
    const count = (text.match(/<loc>/g) || []).length;
    if (response.status !== 200 || response.headers.get("location")) failures.push(`${sitemap.path} did not return a direct HTTP 200.`);
    if (count < sitemap.minimumUrlCount) failures.push(`${sitemap.path} has ${count} URLs; protected minimum is ${sitemap.minimumUrlCount}.`);
  }

  for (const page of baseline.criticalPages) {
    const response = await request(`${origin}${page.path}`);
    if (!response) continue;
    const html = await response.text();
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i)?.[1]
      || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical/i)?.[1]
      || "";
    const expectedCanonical = normalize(`${baseline.canonicalOrigin}${page.path === "/" ? "" : page.path}`);
    if (response.status !== 200 || response.headers.get("location")) failures.push(`${page.path} did not return a direct HTTP 200.`);
    if (h1Count < page.minimumH1 || h1Count > page.maximumH1) failures.push(`${page.path} has ${h1Count} H1 elements; expected ${page.minimumH1}-${page.maximumH1}.`);
    if (normalize(canonical) !== expectedCanonical) failures.push(`${page.path} canonical changed: ${canonical || "missing"}.`);
    if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) failures.push(`${page.path} contains noindex.`);
    for (const marker of page.requiredMarkers || []) if (!html.toLowerCase().includes(marker.toLowerCase())) failures.push(`${page.path} is missing required marker: ${marker}`);
  }
}

console.log(`Site Ops Guard: ${changedFiles.length} changed files checked for ${baseline.site}.`);
for (const warning of warnings) console.warn(`WARNING: ${warning}`);
for (const failure of failures) console.error(`ERROR: ${failure}`);
if (failures.length) process.exitCode = 1;
else {
  console.log("Site Ops Guard passed.");
  if (process.env.GITHUB_OUTPUT && process.env.GITHUB_EVENT_NAME === "pull_request") {
    const docsOnly = changedFiles.length > 0 && changedFiles.every((file) =>
      /^(?:(?:AGENTS|CLAUDE|README|SITE_OPS_GUIDE|CHANGELOG_OPS)\.md|docs\/.+\.md|ops\/change-request\.json)$/.test(file));
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `docs_only=${docsOnly}\n`);
  }
}
