// vendor-src/snapdom.js runs in the web page itself as a plain script: it may add window.snapdom there and nothing
// else, and must leave the page's own names (such as `_`) alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../vendor-src/snapdom.js', import.meta.url), 'utf8');

/** Runs the library as a page's script, after the page's own script `host`; gives what it added and the page's names. */
function runInPage(host: string): { added: string[]; read: (expr: string) => unknown } {
  const page = vm.createContext({});
  const read = (expr: string): unknown => vm.runInContext(expr, page);
  read('var window = globalThis;');
  read(host);
  const names = (): string[] => [...(read('Object.getOwnPropertyNames(globalThis)') as string[])];
  const before = new Set(names());
  vm.runInContext(code, page);
  return { added: names().filter((n) => !before.has(n)), read };
}

test('the screenshot library adds window.snapdom to the page and no other name', () => {
  const { added, read } = runInPage('');
  assert.deepEqual(added, ['snapdom']);
  assert.equal(read('typeof snapdom.toCanvas'), 'function');
});

test("the screenshot library leaves the page's own names as they were", () => {
  const { read } = runInPage("var _ = 'page _'; var q = 'page q'; function D() { return 'page D'; } var preCache = 'page preCache';");
  assert.equal(read("[_, q, D(), preCache].join()"), 'page _,page q,page D,page preCache');
});

test('the screenshot library loads in a page that declares the same names with const', () => {
  const { read } = runInPage("const _ = 'page _'; const D = 'page D';");
  assert.equal(read('[_, D, typeof snapdom].join()'), 'page _,page D,function');
});
