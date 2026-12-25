import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Import and execute the actual route. Only the Next server wrapper is shimmed;
// every outbound fetch is intercepted before POST is invoked.
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/server") {
      return {
        url: "data:text/javascript,export class NextRequest extends Request {}; export const NextResponse = Response;",
        shortCircuit: true,
      };
    }
    return nextResolve(specifier, context);
  },
});
const { POST } = await import("../src/app/api/lead/route.ts");
hooks.deregister();

const TEST_ID = "vcarpetstestid";
const ENDPOINT = `https://formspree.io/f/${TEST_ID}`;
const ARCHIVE = "https://archive.example.invalid/lead";
const foreignIds = ["xlgkpkza", "maqzpzvp", "mnpvojek", "mwlejdav", "xoeadjwv", "mgakzdak"];
const trackedKeys = ["VCARPETS_FORMSPREE_ENDPOINT", "VCARPETS_FORMSPREE_FORM_ID", "FORMSPREE_ENDPOINT", "LEAD_INGEST_URL", "LEAD_INGEST_SECRET"];
const previousEnv = Object.fromEntries(trackedKeys.map((key) => [key, process.env[key]]));
const originalFetch = globalThis.fetch;
const originalConsoleError = console.error;
let testNo = 0;
let fetchCalls = [];

function setEnv(key, value) {
  if (typeof value === "string") process.env[key] = value;
  else delete process.env[key];
}

async function runCase(label, config = {}) {
  const {
    endpoint,
    formId,
    legacy,
    archiveOk = true,
    deliveryOk = true,
    expectedDelivery = false,
    expectedAttempts = 0,
  } = config;
  setEnv("VCARPETS_FORMSPREE_ENDPOINT", endpoint);
  setEnv("VCARPETS_FORMSPREE_FORM_ID", formId);
  setEnv("FORMSPREE_ENDPOINT", legacy);
  setEnv("LEAD_INGEST_URL", ARCHIVE);
  setEnv("LEAD_INGEST_SECRET", "mock-archive-only");

  const email = `case-${++testNo}@example.invalid`;
  const lead = {
    form_name: "contact_project_quote",
    company: "Isolated route test fixture",
    email,
    product: "Fixture",
    quantity: "Fixture",
    message: "Mock-only, not a real inquiry",
    unexpected: "must not be archived",
  };
  fetchCalls = [];
  globalThis.fetch = async (url, init) => {
    const target = String(url);
    fetchCalls.push({ target, init });
    // No real fetch is ever delegated. Unexpected destinations fail assertions below.
    if (target === ARCHIVE) return new Response(null, { status: archiveOk ? 200 : 503 });
    if (target === ENDPOINT) return new Response(null, { status: deliveryOk ? 200 : 503 });
    return new Response(null, { status: 502 });
  };

  const request = new Request("https://www.vcarpets.com/api/lead", {
    method: "POST",
    headers: {
      origin: "https://www.vcarpets.com",
      "content-type": "application/json",
      "x-forwarded-for": "192.0.2.1",
    },
    body: JSON.stringify(lead),
  });
  Object.defineProperty(request, "nextUrl", { value: new URL(request.url) });
  const response = await POST(request);
  const data = await response.json();
  const archiveCalls = fetchCalls.filter((call) => call.target === ARCHIVE);
  const mailCalls = fetchCalls.filter((call) => call.target !== ARCHIVE);
  assert.equal(archiveCalls.length, 1, label + ": archive must still attempt once");
  const archivedPayload = JSON.parse(archiveCalls[0].init.body);
  assert.equal(archivedPayload.email, email, label + ": archive retains lead");
  assert.equal(archivedPayload.lead_id, data.leadId, label + ": stable lead ID");
  assert.equal(archivedPayload.unexpected, undefined, label + ": restrict arbitrary fields");
  assert.equal(mailCalls.length, expectedAttempts, label + ": delivery attempt count");
  for (const call of mailCalls) {
    assert.equal(call.target, ENDPOINT, label + ": dedicated destination only");
    assert.equal(call.init.redirect, "error", label + ": disallow redirected payload forwarding");
    assert.equal(call.init.body.get("email"), email, label + ": mail payload retained");
    assert.equal(call.init.body.get("lead_id"), data.leadId, label + ": shared archive/mail ID");
  }
  assert.equal(response.status, expectedDelivery ? 200 : 502, label + ": response status");
  assert.equal(data.delivered, expectedDelivery, label + ": delivery status");
  assert.equal(data.archived, archiveOk, label + ": archive status");
  assert.equal(data.ok, expectedDelivery, label + ": no false success");
  if (!expectedDelivery) {
    assert.match(data.error, /WhatsApp or email directly/, label + ": preserve fallback");
    if (archiveOk) assert.match(data.error, /saved your request/, label + ": archive receipt");
  }
  console.log("PASS:", label);
}

try {
  console.error = () => {}; // Expected failure-path logging; no real payloads.
  await runCase("no configuration");
  await runCase("legacy shared setting is ignored", { legacy: "https://formspree.io/f/xlgkpkza" });
  await runCase("endpoint only", { endpoint: ENDPOINT });
  await runCase("form ID only", { formId: TEST_ID });
  await runCase("mismatched form", { endpoint: "https://formspree.io/f/otherform", formId: TEST_ID });
  await runCase("HTTP endpoint", { endpoint: `http://formspree.io/f/${TEST_ID}`, formId: TEST_ID });
  await runCase("foreign host", { endpoint: `https://evil.example.invalid/f/${TEST_ID}`, formId: TEST_ID });
  await runCase("extra query", { endpoint: ENDPOINT + "?redirect=1", formId: TEST_ID });
  await runCase("upper case form ID", { endpoint: ENDPOINT.toUpperCase(), formId: TEST_ID.toUpperCase() });
  for (const id of foreignIds) {
    await runCase("known cross-site form denied: " + id, { endpoint: `https://formspree.io/f/${id}`, formId: id });
  }
  await runCase("matching dedicated form, archive and delivery succeed", {
    endpoint: ENDPOINT, formId: TEST_ID, legacy: "https://formspree.io/f/xlgkpkza",
    expectedDelivery: true, expectedAttempts: 1,
  });
  await runCase("matching form, delivery fails after retries; archive succeeds", {
    endpoint: ENDPOINT, formId: TEST_ID, deliveryOk: false, expectedAttempts: 2,
  });
  await runCase("matching form, archive fails; delivery succeeds", {
    endpoint: ENDPOINT, formId: TEST_ID, archiveOk: false, expectedDelivery: true, expectedAttempts: 1,
  });
  await runCase("matching form, delivery and archive fail", {
    endpoint: ENDPOINT, formId: TEST_ID, archiveOk: false, deliveryOk: false, expectedAttempts: 2,
  });
  await runCase("missing binding and archive fails", { archiveOk: false });
} finally {
  for (const key of trackedKeys) setEnv(key, previousEnv[key]);
  globalThis.fetch = originalFetch;
  console.error = originalConsoleError;
}
console.log(`PASS: ${testNo} isolated VCARPETS POST route cases; zero real requests`);
