# AGENTS.md: PinSay browser extension

Chrome / Edge / Firefox extension (Manifest V3) that carries the PinSay feedback widget onto any page.
TypeScript, esbuild, Node 22+. No runtime dependencies.

## Commands
- `npm ci` · `npm run typecheck` · `npm test` · `npm run build` (dist/; `node build.mjs --target edge|firefox`)
- `npm run package`: store zips and the source archive.

## Rules
- Every release bumps `version` in `manifest.json` and `package.json` and adds a `- **<version>** — …` line at the
  top of README § Changelog (the tests check it), plus an entry on https://pinsay.dev/docs/extension-changelog.html
  (repository pinsay-dev/pinsay-docs).
- The extension talks only to the server in `src/shared.ts` (`SERVER`). Keep permissions minimal; README §
  Permissions explains each one and must stay true.
- `vendor-src/snapdom.js` is a third-party file: update it only as a whole new version, and say which in the README.
  Keep the function around it (first and last lines): it runs in the page and may add only `window.snapdom` there.
- Store publishing (`npm run publish`) needs maintainer credentials and is done by the maintainers only.
