// The database, through Geez3DVTT's own login and live reads (same site, so one copy of each).
import OBR from 'https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm';
import { login, maySee, dbFetch } from '../Geez3DVTT/js/login.js';
import { live as read } from '../Geez3DVTT/sheets/js/geez/live.js';
export { dbFetch };

// Call first: this page is hidden, so the password is asked for in an Owlbear window.
export function startLogin(gm) {
  document.documentElement.dataset.role = gm ? 'gm' : 'player';
  login((_, auth) => new Promise((done) => {
    auth.onAuthStateChanged((user) => { if (maySee(user, gm)) done(); });
    OBR.modal.open({ id: 'com.geezsheets/login', url: new URL('login.html' + (gm ? '?gm' : ''), location.href).href, width: 360, height: 260 });
  })).catch((e) => console.warn('GeezSheets login:', e));
}
export const live = (path, onData) => read(path, onData, (e) => console.warn('GeezSheets ' + path + ':', e)).catch((e) => console.warn('GeezSheets ' + path + ':', e));
