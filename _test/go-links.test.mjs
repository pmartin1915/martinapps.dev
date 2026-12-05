// Per-director go-links (/go/pd-xxxxxx/): opaque slug, own channel, same shape as /go/coordinators/.
// Run: node _test/go-links.test.mjs
import { readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const dirs = readdirSync('go', { withFileTypes: true }).filter((d) => d.isDirectory() && /^pd-/.test(d.name)).map((d) => d.name);
assert.equal(dirs.length, 14, 'expected 14 per-director links');
const base = readFileSync('go/coordinators/index.html', 'utf8');
for (const s of dirs) {
  assert.match(s, /^pd-[0-9a-f]{6}$/, `${s}: slug must be opaque`);
  const html = readFileSync(`go/${s}/index.html`, 'utf8');
  assert.ok(html.includes(`data-channel="${s}"`), `${s}: data-channel`);
  assert.ok(html.includes(`ct=${s}&amp;mt=8`), `${s}: iOS ct`);
  assert.ok(html.includes('name="robots" content="noindex"'), `${s}: noindex`);
  assert.equal(html.replaceAll(s, 'coordinators'), base, `${s}: differs from the coordinators page beyond the channel`);
}
assert.equal(new Set(dirs).size, 14, 'slugs unique');
console.log('go-links: 14 per-director links ok');
