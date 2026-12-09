import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

test('the README changelog has an entry for the manifest version', () => {
  assert.ok(
    readme.includes(`- **${manifest.version}** — `),
    `README.md § Changelog has no "- **${manifest.version}** — " entry — add this release's notes`,
  );
});

test('the newest entry in the README changelog is the manifest version', () => {
  const first = readme.match(/^- \*\*([0-9.]+)\*\* — /m);
  assert.equal(first?.[1], manifest.version);
});
