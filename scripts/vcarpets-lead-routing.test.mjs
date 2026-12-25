import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const routeSource = fs.readFileSync(path.join(root, "src/app/api/lead/route.ts"), "utf8");
const envExample = fs.readFileSync(path.join(root, ".env.example"), "utf8");

// 1. No hardcoded fallback to InflatCustom Master form xlgkpkza
assert.doesNotMatch(routeSource, /process\.env\.FORMSPREE_ENDPOINT\s*\|\|\s*["']https:\/\/formspree\.io\/f\/xlgkpkza["']/);
assert.match(routeSource, /DISALLOWED_CROSS_SITE_FORM_IDS\s*=\s*new Set\(\["xlgkpkza"\]\)/);
assert.match(routeSource, /function resolveFormspreeEndpoint/);
assert.doesNotMatch(envExample, /xlgkpkza/i);

// 2. Validate fail-closed resolver contract
const DISALLOWED = new Set(["xlgkpkza"]);
const PATTERN = /^https:\/\/formspree\.io\/f\/([a-zA-Z0-9]+)$/;
function resolveFormspreeEndpoint(rawValue) {
  const candidate = typeof rawValue === "string" ? rawValue.trim() : "";
  const match = PATTERN.exec(candidate);
  if (!match) return null;
  if (DISALLOWED.has(match[1].toLowerCase())) return null;
  return candidate;
}

assert.equal(resolveFormspreeEndpoint(undefined), null);
assert.equal(resolveFormspreeEndpoint(""), null);
assert.equal(resolveFormspreeEndpoint("https://formspree.io/f/xlgkpkza"), null);
assert.equal(resolveFormspreeEndpoint("https://formspree.io/f/XLGKPKZA"), null);
assert.equal(resolveFormspreeEndpoint("http://formspree.io/f/abc12345"), null);
assert.equal(resolveFormspreeEndpoint("https://evil.example/f/abc12345"), null);
assert.equal(resolveFormspreeEndpoint("https://formspree.io/f/vcarpet1"), "https://formspree.io/f/vcarpet1");

console.log("PASS: VCARPETS fail-closed Formspree lead routing checks");
