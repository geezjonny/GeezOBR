// Token spawner: the GM picks a token in gm-companion.html, which pushes {token, count, at} to Firebase gmspawn/gaia.
// The GM's OBR client turns each request into token images at the centre of the view, then deletes the request.
import OBR, { buildImage } from 'https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm';
const BASE = 'https://geezsheets-default-rtdb.firebaseio.com/gmspawn/gaia';
const TOKENS = 'https://geezjonny.github.io/GeezSheets/tokens/';
const MAX_AGE = 2 * 60 * 1000;
const MONSTERS = 'https://geezjonny.github.io/Geez3DVTT/sheets/data/monsters.json';
const SQUARES = { Large: 2, Huge: 3, Gargantuan: 4 };   // everything else, and names not in the list, is 1
const plain = (s) => s.toLowerCase().replace(/[^a-z]/g, '');   // also drops the number in pirate1
let sizes;
async function squares(token) {
  sizes ??= fetch(MONSTERS).then((r) => r.json()).then((l) => new Map(l.map((m) => [plain(m.name), SQUARES[m.size]])))
    .catch(() => { sizes = undefined; return new Map(); });   // list unreachable: spawn at 1 and retry next time
  return (await sizes).get(plain(token.replace(/\.png$/i, ''))) || 1;
}
const seen = new Set();
const pretty = (t) => t.replace(/\.png$/i, '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

async function spawn(id, req) {
  if (seen.has(id)) return; seen.add(id);
  await fetch(`${BASE}/${id}.json`, { method: 'DELETE' }).catch(() => {});   // drop first so a reload never repeats it
  const token = String(req?.token || '');
  if (Date.now() - (Number(req?.at) || 0) > MAX_AGE || (await OBR.player.getRole()) !== 'GM') return;
  if (!/^[\w\- ]+\.png$/i.test(token)) throw Error('that is not a token name');
  if (!(await OBR.scene.isReady())) throw Error('open a scene first');
  const count = Math.max(1, Math.min(20, Math.trunc(Number(req.count)) || 1));
  const dpi = await OBR.scene.grid.getDpi();
  const [w, h] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]);
  const mid = await OBR.viewport.inverseTransformPoint({ x: w / 2, y: h / 2 });
  const url = TOKENS + encodeURIComponent(token), name = pretty(token), cols = Math.ceil(Math.sqrt(count));
  const size = await squares(token), step = size * dpi;
  // Owlbear draws the file's real pixels, so the size has to be read from it: longer side = the creature's squares.
  const pic = new Image(); pic.src = url; await pic.decode().catch(() => { throw Error('no token picture with that name'); });
  const pw = pic.naturalWidth, ph = pic.naturalHeight, px = Math.max(pw, ph);
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(buildImage({ url, mime: 'image/png', width: pw, height: ph }, { dpi: px / size, offset: { x: pw / 2, y: ph / 2 } })
      .position({ x: mid.x + ((i % cols) - (cols - 1) / 2) * step, y: mid.y + (Math.floor(i / cols) - (Math.ceil(count / cols) - 1) / 2) * step })
      .layer('CHARACTER').name(count > 1 ? `${name} ${i + 1}` : name).build());
  }
  await OBR.scene.items.addItems(items);
}

const run = (id, req) => spawn(id, req).catch((e) => OBR.notification.show(`Could not spawn ${req?.token}: ${e.message}`, 'ERROR'));

export function startSpawn() {
  const es = new EventSource(BASE + '.json');
  const handle = (path, data) => {
    if (path === '/') { for (const [k, v] of Object.entries(data || {})) run(k, v); return; }
    const k = path.split('/').filter(Boolean)[0];
    if (data && typeof data === 'object') run(k, data);
  };
  es.addEventListener('put', (ev) => { const { path, data } = JSON.parse(ev.data); handle(path, data); });
  es.addEventListener('patch', (ev) => { const { path, data } = JSON.parse(ev.data); for (const [k, v] of Object.entries(data || {})) handle((path === '/' ? '' : path) + '/' + k, v); });
}
