# Pocket Jam music

[Music rights and permitted uses](LICENSE.md)

This folder contains the musical content, including arrangements written in JavaScript. The file extension alone does not identify reusable game code.

| File | Contents |
| --- | --- |
| `scores.js` | All seven instrumental arrangements, chord shapes, player variations and additional vocal cues |
| `core.js` | Vocals and facial motion for Gods Defeat You, When They Come for You, Fall Down and Drown Me |
| `forgotten-me.js` | Forgotten Me vocals and facial motion |
| `wave-pass.js` | Wave Pass vocals and facial motion |
| `side-with-the-band.js` | Side with the Band vocals and facial motion |

To follow a song, start at `setScore` in `scores.js`. It sets the tempo and capo and selects the arrangement. Each score unit is an eighth note. The game turns the resulting events into sounds and gestures.

The audio files use classic scripts so the browser can open them directly from disk. Keep their names unchanged. If a later song shows **Load audio…**, select its matching file from this folder.
