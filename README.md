# Bead map

Turns pixel art and photos into fuse bead maps with real bead colour codes (Hama, Perler, Artkal, MARD or your own list).
It runs entirely in the browser: pictures never leave the device, and once installed it works offline.

## Files

- `index.html`: the whole app, including the bead colours
- `sw.js`: offline support
- `manifest.webmanifest`, `icons/`: what the phone uses to install it
- `fonts/`: Fredoka and Nunito, so text looks right offline

There is no build step. Edit `index.html`, push to `main`, and GitHub Pages serves the new version.
An installed copy picks it up the next time it opens with a connection.

## Credits

- Bead colour values: [beadcolors](https://github.com/maxcleme/beadcolors), MIT licence, (c) 2020 maxcleme. Values are approximate.
- Fonts: Fredoka and Nunito, SIL Open Font Licence (see `fonts/`).
