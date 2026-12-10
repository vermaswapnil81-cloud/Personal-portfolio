import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../src/app/api/donna/route.js";

const req = (data, headers = {}) => new Request("http://localhost:3000/api/donna", {
  method: "POST",
  headers: { "Content-Type": "application/json", ...headers },
  body: JSON.stringify(data),
});

test("visitor API supports fallback and rejects invalid or unsupported inputs", async () => {
  const enabled = process.env.DONNA_LIVE_AI;
  try {
    delete process.env.DONNA_LIVE_AI;
    const ok = await POST(req({ question: "Describe his internship" }));
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get("Cache-Control"), "no-store");
    assert.match((await ok.json()).text, /Narangy Design/);
    assert.equal((await POST(req({ question: " " }))).status, 400);
    assert.equal((await POST(req({ question: "x".repeat(401) }))).status, 400);
    assert.equal((await POST(req({ question: "x".repeat(5000) }))).status, 413);
    assert.equal((await POST(req({question: "Hi"}, {Origin:"https://elsewhere.example"}))).status, 403);
  } finally {
    if (enabled === undefined) delete process.env.DONNA_LIVE_AI;
    else process.env.DONNA_LIVE_AI = enabled;
  }
});

test("opt-in model request is server-only and falls back when unavailable", async context => {
  const before = { live: process.env.DONNA_LIVE_AI, key: process.env.OPENAI_API_KEY };
  process.env.DONNA_LIVE_AI = "true";
  process.env.OPENAI_API_KEY = "fake-test-key";
  let requests = 0;
  const mocked = context.mock.method(globalThis, "fetch", async (url, request) => {
    requests++;
    assert.equal(url, "https://api.openai.com/v1/responses");
    const body = JSON.parse(request.body);
    assert.equal(body.store, false);
    assert.equal(body.input, "What is his experience?");
    assert.match(body.instructions, /PUBLIC PORTFOLIO FACTS/);
    if(requests > 1) return new Response(null, {status: 503});
    return Response.json({status:"completed",output:[{type:"message",content:[{type:"output_text",text:"A concise test answer."}]}]});
  });
  try {
    const first = await POST(req({question:"What is his experience?"}));
    assert.equal((await first.json()).mode, "ai");
    const second = await POST(req({question:"What is his experience?"}));
    assert.match((await second.json()).text, /Narangy Design/);
  } finally {
    mocked.mock.restore();
    if (before.live === undefined) delete process.env.DONNA_LIVE_AI;
    else process.env.DONNA_LIVE_AI = before.live;
    if (before.key === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = before.key;
  }
});
