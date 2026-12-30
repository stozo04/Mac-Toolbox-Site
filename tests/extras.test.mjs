import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}`, import.meta.url), "utf8"));

test("every extra names a category, a tagline and an app source file", async () => {
  const { tools } = await read("extras.json");
  assert.ok(tools.length > 0);
  for (const extra of tools) {
    assert.ok(extra.name && extra.category && extra.tagline, `${extra.name} is incomplete`);
    assert.match(extra.proof, /^Sources\/Toolbox\/.+\.swift$/);
  }
});

test("no extra repeats a tool from the app's catalog", async () => {
  const catalog = await read("tools.json");
  const names = new Set(catalog.tools.map((tool) => tool.name));
  for (const extra of (await read("extras.json")).tools)
    assert.ok(!names.has(extra.name), `${extra.name} is already in the catalog`);
});
