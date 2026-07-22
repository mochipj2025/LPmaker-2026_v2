import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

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
  assert.match(html, /LP初稿/);
  assert.match(html, /5つの質問に答える/);
  assert.match(html, /ZIP/);
  assert.match(html, /Codex/);
  assert.match(html, /LPmaker/);
  assert.match(html, /完成までの、5つのステップ/);
  assert.match(html, /LPmakerとCodex、2つを順番に使います/);
  assert.match(html, /公開先は、あとで決められます/);
  assert.match(html, /最初はGitHubなしで大丈夫/);
  assert.match(html, /https:\/\/github\.com\/signup/);
  assert.match(html, /https:\/\/github\.com\/new/);
  assert.match(html, /mascot-mochisura-bear-hood-01\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("v2 includes the preview-first workflow", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /function LiveLpPreview/);
  assert.match(source, /LP初稿プレビュー/);
  assert.match(source, /device === "desktop"/);
  assert.match(source, /lpmaker-draft-v2/);
  assert.doesNotMatch(source, /\["個別リポジトリURL", data\.repositoryUrl\]/);
});
