import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders LPmaker", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>LPmaker/);
  assert.match(html, /入力からLP完成まで/);
  assert.match(html, /空のリポジトリを用意/);
  assert.match(html, /ZIP/);
  assert.match(html, /Codex/);
  assert.match(html, /LPmaker/);
  assert.match(html, /完成までの、5つのステップ/);
  assert.match(html, /LPmakerとCodex、2つを順番に使います/);
  assert.match(html, /GitHubって、なに/);
  assert.match(html, /インターネット上に保管する場所/);
  assert.match(html, /https:\/\/github\.com\/signup/);
  assert.match(html, /https:\/\/github\.com\/new/);
  assert.match(html, /mascot-mochisura-bear-hood-01\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
