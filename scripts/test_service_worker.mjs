import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

const serviceWorkerSource = fs.readFileSync(
  new URL("../minicloze-web/static/service-worker.js", import.meta.url),
  "utf8",
);

async function requestWithWorker({ cached, fetchImpl }) {
  const listeners = new Map();
  const cache = {
    match: async () => cached,
    put: async () => {},
  };
  const context = {
    self: {
      location: { origin: "https://minicloze.test" },
      addEventListener: (type, listener) => listeners.set(type, listener),
    },
    caches: { open: async () => cache },
    fetch: fetchImpl,
    URL,
    Response,
  };
  vm.runInNewContext(serviceWorkerSource, context);

  let responsePromise;
  listeners.get("fetch")({
    request: {
      method: "GET",
      mode: "same-origin",
      url: "https://minicloze.test/uncached.js",
    },
    respondWith: (promise) => {
      responsePromise = promise;
    },
  });
  return responsePromise;
}

test("stale-while-revalidate returns a 503 response for uncached offline assets", async () => {
  const response = await requestWithWorker({
    cached: undefined,
    fetchImpl: async () => {
      throw new Error("offline");
    },
  });

  assert.equal(response.status, 503);
  assert.match(await response.text(), /Offline/);
});
