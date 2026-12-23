# Changelog

## 2026-12-23

### Owlbear extension (2.3.15)
- **Password login:** once the database is locked, a small window asks for the GM or player password, once per browser.

## 2026-12-03

### Owlbear extension (2.3.14)
- **Token pictures load from Geez3DVtt:** newly spawned tokens no longer use the GeezSheets copies.

### Owlbear extension (2.3.13)
- **Spawned tokens match creature size:** Large monsters spawn 2×2, Huge 3×3 and Gargantuan 4×4. Everything else, including names not in the monster list, is one square.

### Owlbear extension (2.3.12)
- **Hidden tokens stay secret:** players no longer see roll animations on tokens the GM has hidden.
- **Spawn errors are shown:** a failed spawn now says why (bad token name, no such picture, no scene open).
- **Clearer dd2vtt import:** the panel says which options apply to "New scene" and which to "Add to this scene".

### Owlbear extension (2.3.11)
- **Spawned tokens are clickable again:** large token pictures (the pirates among them) now spawn one square wide with the click area over the whole picture. Delete and respawn any broken ones.

### Owlbear extension (2.3.10)
- **Rolls on the token picture:** a companion roll now tumbles on the token for a moment, then shows the total for 5 seconds (green for a natural 20, red for a natural 1). It scales with the map, replacing the oversized text bubble.

### Owlbear extension (2.3.9)
- **Monster movement range:** monster speeds load again, from the monster list in Geez3DVtt.
- **dd2vtt to PNG:** `dd2png.html` turns a dd2vtt file into a picture to drag into Owlbear, with the grid size in the file name.

## 2026-11-22

### Owlbear extension (2.3.8)
- **Token spawner:** tokens picked in the GM companion appear in the middle of the GM's view, one grid cell wide, with numbered names when you spawn several. Monsters get no HP bar; only tokens named after a PC get one.
- **Cleaner map import:** "New scene" uploads the map with one fog rectangle covering it and nothing else, so old test imports no longer add stray walls or lights.
- **Torch light:** the first light in a dd2vtt file becomes a torch picture prop with a 5 ft soft-edged light for everyone. Other lights use a 10 ft radius.
- **Rolls on tokens:** a roll made in the companion shows above that character's token for a few seconds, with the dice and modifiers (e.g. "Stealth: 17 (12 + 5)") (green for a natural 20, red for a natural 1).
- **Weather:** rain, snow, fog and storm (with wind) drawn over the map on every client, controlled from the GM companion page.
