# Pocket Jam · Moonlight Grove

**[Play Pocket Jam](https://dglittle.github.io/pocket-jam/)** · [Download for offline play](https://github.com/dglittle/pocket-jam/releases/latest/download/Pocket-Jam.zip)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/moonlight-grove.png">
  <img src="docs/pocket-jam.webp" width="720" alt="A tiny band playing under string lights. The musicians take turns as the camera pans across the stage.">
</picture>

Seven musicians, three seats, seven original songs. Pick a lineup, start a song and swap players without missing a beat.

Try *Gods Defeat You* with Lumi on electronic pads. Switch to Bo halfway through a verse and listen for the change in rhythm. Zoom in and you can follow each hit with your eyes.

## Play

**Portable download** — Unzip `Pocket-Jam.zip`, open **Pocket Jam.html** in a modern browser with WebGL and press Play. That one file includes all seven songs and works offline.

**From source** — Open **index.html** with the **music/** folder next to it. No install or build step is required.

- Tap the song title for the set list.
- Tap a portrait to swap a musician or leave a seat empty.
- Use the microphone to toggle vocals and the heart to save a favorite lineup.
- Drag the stage to orbit the band. Scroll to zoom in on the hands.

## Share a song and lineup

Open the heart menu and choose **Copy link** on the web or **Copy code** offline. A friend can open the link or use **Enter code** in their heart menu. The song opens paused at the beginning with the same players, empty seats and vocal setting. Saved favorites stay untouched.

Try `PJ8-1111` for [*Wave Pass*](https://dglittle.github.io/pocket-jam/#jam=PJ8-1111) with Lumi, Greg and Kit.

## How it works

The instruments are synthesized in the browser. A shared score drives the sound and the players’ movements against the Web Audio clock. Recorded vocals have matching facial animation tracks.

The game, synthesizers, character models and bundled Three.js runtime live in `index.html`. The [music folder](music/README.md) holds the arrangements, vocals and performance data. To serve the game on a static site, preserve that folder structure and the filenames.

## Make a portable copy

Run `python3 tools/package.py` from the project root to create `dist/Pocket-Jam.zip`. The script uses only the Python standard library. It embeds the music scripts in the page and leaves the source files unchanged.

## License

The Pocket Jam software and documentation are available under the [MIT license](LICENSE). Three.js retains its MIT notice in `index.html`.

The songs, arrangements, vocals and song-specific performance data are included with permission and have [separate terms](music/LICENSE.md). These terms also cover the music embedded in the portable edition.
