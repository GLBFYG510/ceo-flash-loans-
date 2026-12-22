import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../src/server.js";

async function withServer(fn) {
  const server = createServer();
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try { await fn(`http://127.0.0.1:${port}`); }
  finally { await new Promise(resolve => server.close(resolve)); }
}

test("health endpoint reports simulation-only mode", async () => {
  await withServer(async base => {
    const response = await fetch(`${base}/health`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.mode, "simulation-only");
    assert.equal(body.liveTradingEnabled, false);
  });
});

test("live execution endpoint is blocked", async () => {
  await withServer(async base => {
    const response = await fetch(`${base}/api/live-execution`, { method: "POST" });
    const body = await response.json();
    assert.equal(response.status, 403);
    assert.equal(body.error, "LIVE_EXECUTION_DISABLED");
  });
});

test("simulation endpoint refuses until simulator is configured", async () => {
  await withServer(async base => {
    const response = await fetch(`${base}/api/simulations`, { method: "POST" });
    const body = await response.json();
    assert.equal(response.status, 501);
    assert.equal(body.error, "SIMULATOR_NOT_CONFIGURED");
  });
});
