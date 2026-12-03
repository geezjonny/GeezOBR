import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
let added, es;
const buildImage = (image, grid) => { const it = { image, grid }; const p = new Proxy({}, { get: (_, k) => k === 'build' ? () => it : (v) => (it[k] = v, p) }); return p; };
const OBR = { player: { getRole: async () => 'GM' }, viewport: { getWidth: async () => 800, getHeight: async () => 600, inverseTransformPoint: async (p) => p },
  scene: { isReady: async () => true, grid: { getDpi: async () => 150 }, items: { addItems: async (l) => { added = l; } } } };
class ES { constructor() { es = this; this.on = {}; } addEventListener(t, f) { this.on[t] = f; } }
class Img { naturalWidth = 1254; naturalHeight = 627; async decode() {} }
const src = readFileSync(new URL('./spawn.js', import.meta.url), 'utf8').replace(/^import .*$/gm, '').replace(/export /g, '');
new Function('OBR', 'buildImage', 'EventSource', 'Image', 'fetch', src + '\nstartSpawn();')(OBR, buildImage, ES, Img, async () => ({ json: async () => [{ name: 'Adult Black Dragon', size: 'Huge' }] }));
es.on.put({ data: JSON.stringify({ path: '/', data: { a: { token: 'pirate1.png', count: 1, at: Date.now() } } }) });
await new Promise((r) => setTimeout(r, 50));
const [t] = added;
assert.equal(Math.max(t.image.width, t.image.height) / t.grid.dpi, 1);
assert.deepEqual(t.grid.offset, { x: 627, y: 313.5 });
es.on.put({ data: JSON.stringify({ path: '/d', data: { token: 'adult_black_dragon.png', count: 2, at: Date.now() } }) });
await new Promise((r) => setTimeout(r, 50));
assert.equal(Math.max(added[0].image.width, added[0].image.height) / added[0].grid.dpi, 3);
assert.equal(added[1].position.x - added[0].position.x, 450);
const notes = [];
OBR.notification = { show: async (m) => notes.push(m) };
const send = async (k, token) => { es.on.put({ data: JSON.stringify({ path: '/' + k, data: { token, at: Date.now() } }) }); await new Promise((r) => setTimeout(r, 50)); };
Img.prototype.decode = async () => { throw Error('bad'); };
await send('b', 'nobody.png');
OBR.scene.isReady = async () => false;
await send('c', 'pirate1.png');
assert.deepEqual(notes, ['Could not spawn nobody.png: no token picture with that name', 'Could not spawn pirate1.png: open a scene first']);
console.log('PASS spawn: unlisted names are one cell, a Huge monster is three; failures are reported');
