import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const appSource = readFileSync(new URL("../site/assets/app.js", import.meta.url), "utf8");

function extractFunction(source, name) {
  const match = source.match(new RegExp(`  function ${name}\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}`));
  assert.ok(match, `expected ${name}() in site/assets/app.js`);
  return match[0];
}

// Read the real list from app.js so the test follows it when a path is added.
const pathsSource = appSource.match(/  const CONTRIBUTING_PATHS = new Set\(\[[\s\S]*?\]\);/);
assert.ok(pathsSource, "expected CONTRIBUTING_PATHS in site/assets/app.js");
const context = {};
vm.runInNewContext(pathsSource[0].replace("const ", "var "), context);

vm.runInNewContext(
  [
    extractFunction(appSource, "contributingPath"),
    extractFunction(appSource, "licenseName"),
    extractFunction(appSource, "matchesRules"),
  ].join("\n"),
  context,
);

const { contributingPath, licenseName, matchesRules } = context;

test("licenseName returns SPDX id and hides NOASSERTION or missing license", () => {
  assert.equal(licenseName({ license: "MIT" }), "MIT");
  assert.equal(licenseName({ license: "Apache-2.0" }), "Apache-2.0");
  assert.equal(licenseName({ license: "NOASSERTION" }), "");
  assert.equal(licenseName({ license: null }), "");
  assert.equal(licenseName({}), "");
});

test("contributing rule requires a known contributing guide path", () => {
  assert.equal(contributingPath({ contributing: "CONTRIBUTING.md" }), "CONTRIBUTING.md");
  assert.equal(contributingPath({ contributing: ".github/CONTRIBUTING.md" }), ".github/CONTRIBUTING.md");
  assert.equal(contributingPath({ contributing: "other.md" }), null);
  for (const path of context.CONTRIBUTING_PATHS) {
    assert.equal(matchesRules({ contributing: path }, "contributing"), true, path);
  }
  assert.equal(matchesRules({ contributing: "CONTRIBUTING.md" }, "contributing"), true);
  assert.equal(matchesRules({ contributing: "docs/CONTRIBUTING.md" }, "contributing"), true);
  assert.equal(matchesRules({ contributing: null }, "contributing"), false);
  assert.equal(matchesRules({}, "contributing"), false);
});

test("no-ai-restriction rejects restricted AI policy and allows missing or permissive policy", () => {
  assert.equal(matchesRules({}, "no-ai-restriction"), true);
  assert.equal(matchesRules({ policy: { ai: "none" } }, "no-ai-restriction"), true);
  assert.equal(matchesRules({ policy: { ai: "disclose" } }, "no-ai-restriction"), true);
  assert.equal(matchesRules({ policy: { ai: "restricted" } }, "no-ai-restriction"), false);
});

test("no-cla and no-dco filter out repos requiring CLA or DCO", () => {
  assert.equal(matchesRules({}, "no-cla"), true);
  assert.equal(matchesRules({ policy: { cla: false } }, "no-cla"), true);
  assert.equal(matchesRules({ policy: { cla: true } }, "no-cla"), false);

  assert.equal(matchesRules({}, "no-dco"), true);
  assert.equal(matchesRules({ policy: { dco: false } }, "no-dco"), true);
  assert.equal(matchesRules({ policy: { dco: true } }, "no-dco"), false);
});

test("simple matches repos with no AI rules, no CLA, and no DCO", () => {
  assert.equal(matchesRules({}, "simple"), true);
  assert.equal(matchesRules({ policy: { ai: "none", cla: false, dco: false } }, "simple"), true);
  assert.equal(matchesRules({ policy: { ai: "disclose", cla: false, dco: false } }, "simple"), false);
  assert.equal(matchesRules({ policy: { ai: "restricted", cla: false, dco: false } }, "simple"), false);
  assert.equal(matchesRules({ policy: { ai: "none", cla: true, dco: false } }, "simple"), false);
  assert.equal(matchesRules({ policy: { ai: "none", cla: false, dco: true } }, "simple"), false);
});

test("empty or unknown rule returns true", () => {
  assert.equal(matchesRules({}, ""), true);
  assert.equal(matchesRules({ policy: { ai: "restricted", cla: true, dco: true } }, "unknown-rule"), true);
});
