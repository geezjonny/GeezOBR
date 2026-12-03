import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const local = new Map(), texts = []; let n = 0, push;
const build = () => { const it = { id: 'i' + ++n, metadata: {} }; const p = new Proxy({}, { get: (_, k) => k === 'build'
  ? () => (it.plainText !== undefined && (it.text = { plainText: it.plainText }), it.style = { fillColor: it.fillColor }, it)
  : (v) => (it[k] = v, p) }); return p; };
const token = { id: 't', visible: true, type: 'IMAGE', layer: 'CHARACTER', name: 'Jasmine', metadata: {}, image: { width: 100, height: 100 }, grid: { dpi: 100, offset: { x: 50, y: 50 } }, scale: { x: 1, y: 1 }, position: { x: 0, y: 0 } };
const OBR = { scene: { isReady: async () => true, grid: { getDpi: async () => 100 }, items: { getItems: async (f) => [token].filter(f) }, local: {
  getItems: async (f) => [...local.values()].filter(f), addItems: async (l) => l.forEach((i) => local.set(i.id, i)),
  deleteItems: async (ids) => ids.forEach((i) => local.delete(i)),
  updateItems: async (ids, f) => { const l = ids.map((i) => local.get(i)).filter(Boolean); f(l); for (const i of l) texts.push([i.text?.plainText ?? i.style.fillColor]); } } } };
class ES { constructor(u) { this.url = u; } addEventListener(type, f) { if (type === 'put') push = (data) => f({ data: JSON.stringify({ path: '/', data }) }); } }
const src = readFileSync(new URL('./hp.js', import.meta.url), 'utf8').replace(/^import .*$/gm, '').replace(/export /g, '');
const rollBubbles = new Function('OBR', 'buildShape', 'buildText', 'buildLabel', 'EventSource', 'feet', 'setTimeout',
  src + '\nbyName = new Map([["jasmine", { id: "jasmine" }]]); return rollBubbles;')(OBR, build, build, build, ES, () => 30, (f, ms) => setTimeout(f, ms / 10));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
rollBubbles(); push({}); await wait(60);
push({ jasmine: { ts: Date.now(), total: 26, nat: 20 } }); await wait(400);
assert.equal(local.size, 2);
assert(texts.length > 10);
assert.deepEqual(texts.slice(-2), [['26'], ['#166534']]);
await wait(700); assert.equal(local.size, 0);
token.visible = false;   // this client is a player: a hidden token shows nothing
push({ jasmine: { ts: Date.now() + 1, total: 5 } }); await wait(60); assert.equal(local.size, 0);
console.log('PASS roll: tumbles, shows the total, colours a natural 20, cleans up');
process.exit(0);
