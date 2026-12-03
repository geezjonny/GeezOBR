import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
let added, es;
const buildImage = (image, grid) => { const it = { image, grid }; const p = new Proxy({}, { get: (_, k) => k === 'build' ? () => it : (v) => (it[k] = v, p) }); return p; };
const OBR = { player: { getRole: async () => 'GM' }, viewport: { getWidth: async () => 800, getHeight: async () => 600, inverseTransformPoint: async (p) => p },
  scene: { isReady: async () => true, grid: { getDpi: async () => 150 }, items: { addItems: async (l) => { added = l; } } } };
class ES { constructor() { es = this; this.on = {}; } addEventListener(t, f) { this.on[t] = f; } }
class Img { naturalWidth = 1254; naturalHeight = 627; async decode() {} }
const src = readFileSync(new URL('./spawn.js', import.meta.url), 'utf8').replace(/^import .*$/gm, '').replace(/export /g, '');
new Function('OBR', 'buildImage', 'EventSource', 'Image', 'fetch', src + '\nstartSpawn();')(OBR, buildImage, ES, Img, async () => {});
es.on.put({ data: JSON.stringify({ path: '/', data: { a: { token: 'pirate1.png', count: 1, at: Date.now() } } }) });
await new Promise((r) => setTimeout(r, 50));
const [t] = added;
assert.equal(Math.max(t.image.width, t.image.height) / t.grid.dpi, 1);
assert.deepEqual(t.grid.offset, { x: 627, y: 313.5 });
console.log('PASS spawn: a large picture is still one cell wide');
