# Progress

## 2026-12-23
- 2.3.15: password login through Geez3DVTT's `js/login.js` (`db.js`, `login.html`); live reads through its `live.js` instead of our own streams. Not tried in a room.
- Left: try it in the room once the final database rules are published (they are in Geez3DVTT). `water.test.mjs` still fails here.

## 2026-12-03
- 2.3.14: spawner loads token pictures from Geez3DVtt `token/`; the battle map library moved there too (GeezSheets keeps its copies). Not tried in the room.
- Open: loading the open OBR map in gm-companion (picture view or playable board).
- Tested 2.3.13 in the "Dungeons and Disney" room: ogre spawned 2x2, goblin 1x1; test tokens deleted. Earlier 1x1 spawns were likely cached `spawn.js`: wait 10 min after a release, then reload GM tabs.
- Left: Huge/Gargantuan not tried live; two GM tabs spawning at once untested.
- 2.3.13: spawner sizes tokens from the monster list (`spawn.js`, `spawn.test.mjs`). Names not in the list stay 1x1; spawns are not snapped to the grid.
- 2.3.12: players no longer see roll animations on hidden tokens (`hp.js`, `background.html`); failed spawns show a notification (`spawn.js`); import panel explains "New scene" vs "Add to this scene".
- Left: check 2.3.12 in the room. `water.test.mjs` still fails here.
- 2.3.11: spawner reads each picture's real size (`spawn.js`, `spawn.test.mjs`); bigger-than-256px tokens could only be clicked near the top-left (confirmed on the pirate in the room).
- Left: respawn the pirate in the room and check it.
- 2.3.10: rolls now animate on the token picture instead of an oversized label (`hp.js`, `roll.test.mjs`).
- Dry run in the "Dungeons and Disney" room (on 2.3.9): HP bar, weather and token spawn worked. Not tried: dd2vtt import, movement range.
- Watch: two GM tabs may each handle a spawn request (untested).
- Moved the local folder back out of `Archive/`.
- 2.3.9: fixed monster speeds (monsters.json now loaded from Geez3DVtt); added `dd2png.html` converter and `dd2png.test.mjs`.
- Checked the companion bridge from code and live data (HP bars, rolls, weather, spawn). (Room test below.)
- Left: check the new roll animation in the room; token pictures still load from GeezSheets/tokens; `water.test.mjs` fails on CRLF checkouts (test only).
