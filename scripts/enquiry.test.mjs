import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/enquiry.ts";
const env = {
  RESEND_API_KEY: "test-only",
  QUOTE_FROM: "forms@example.com",
  QUOTE_TO: "business@example.com",
  ALLOWED_ORIGIN: "https://example.com",
  TURNSTILE_SECRET: "test-only",
  QUOTE_RATE_LIMIT: { get: async () => null, put: async () => {} },
};
const data = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "+27000000000",
  instructions: "A test enquiry",
  consent: true,
  startedAt: Date.now() - 5000,
  "cf-turnstile-response": "test-token",
};
function request(body = data, origin = env.ALLOWED_ORIGIN) {
  return new Request("https://example.com/api/enquiry", {
    method: "POST",
    headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
test("unconfigured delivery fails closed", async () => {
  const r = await onRequestPost({ request: request(), env: {} });
  assert.equal(r.status, 503);
  assert.equal((await r.json()).delivered, false);
});
test("origin, consent, malformed input and honeypot are rejected", async () => {
  for (const [body, origin, status] of [
    [data, "https://other.example", 403],
    [{ ...data, consent: false }, undefined, 400],
    [{ ...data, website: "spam" }, undefined, 400],
    [{ ...data, email: "invalid" }, undefined, 400],
    [{ ...data, startedAt: Date.now() + 10000 }, undefined, 400],
  ]) {
    const r = await onRequestPost({ request: request(body, origin), env });
    assert.equal(r.status, status);
    assert.equal((await r.json()).delivered, false);
  }
});
test("failed challenge never calls the email provider", async () => {
  const original = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return Response.json({ success: false });
  };
  try {
    const r = await onRequestPost({ request: request(), env });
    assert.equal(r.status, 400);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = original;
  }
});
test("email provider failure cannot produce a delivered confirmation", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url) =>
    url.includes("turnstile")
      ? Response.json({ success: true, hostname: "example.com" })
      : Response.json({ error: "test failure" }, { status: 503 });
  try {
    const r = await onRequestPost({ request: request(), env });
    assert.equal(r.status, 502);
    assert.equal((await r.json()).delivered, false);
  } finally {
    globalThis.fetch = original;
  }
});
test("successful provider acceptance uses configured recipient and visitor reply-to", async () => {
  const original = globalThis.fetch;
  let sent;
  globalThis.fetch = async (url, options) => {
    if (url.includes("turnstile"))
      return Response.json({ success: true, hostname: "example.com" });
    sent = JSON.parse(options.body);
    return Response.json({ id: "test-message-id" });
  };
  try {
    const r = await onRequestPost({ request: request(), env });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).delivered, true);
    assert.deepEqual(sent.to, ["business@example.com"]);
    assert.equal(sent.reply_to, "visitor@example.com");
    assert.ok(!("html" in sent));
  } finally {
    globalThis.fetch = original;
  }
});
test("rate-limited enquiry never calls external providers", async () => {
  const limited = {
    ...env,
    QUOTE_RATE_LIMIT: { get: async () => "5", put: async () => {} },
  };
  const r = await onRequestPost({ request: request(), env: limited });
  assert.equal(r.status, 429);
});
