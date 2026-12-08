# ChordKeys
Setup: upload these files to the root of a GitHub repo, then Settings > Pages > Deploy from branch (main, / root).
Release an update: edit index.html as needed, change VERSION in sw.js (e.g. '5.1'), commit and push.
Installed copies check on launch, every 30 minutes and when the app returns to the foreground, then show an "Update now" banner.
The current version shows next to the title on the home screen and in Settings > About, where "Check for updates" also lives.
Everything the app saves (progress, recent songs, settings) stays on the device. Use Settings > Backup to keep a copy.

## How the app is laid out (v5)
- **Learn:** daily goal ring, streak and stars, a Continue card, and 150 lessons by level with stars in ten tracks: Chords, Melody, Hand coordination, Hand independence, Left hand, Inversions & arpeggios, Rhythm & taal (keherwa, dadra), Song progressions, Sargam alankars and Raag basics. Each lesson has a practice tip.
- **Songs:** open a MIDI / MusicXML / chord .txt file, type chords (Western or sargam, with lyrics), the demo, recent songs, chord library and circle of fifths.
- **Progress:** goal, week chart, lessons passed, last performance analysis.
- **Settings:** note style (enhanced finger colours or classic), note names (Western, sargam, both), daily goal, theme, keyboard, backup, updates.
- Every lesson or song starts with **Practice** (waits for you), **Play** (keeps time, scored with stars) or **Listen** (the app plays it), and a choice of hands.
- The player has a progress bar with loop handles, live score, Perfect / Good / Early / Late / Missed feedback, a speed slider, L/R hand toggles and a pause menu with everything else.

## Opening scores and chords
- MIDI (.mid), MusicXML (.musicxml, .xml, .mxl) and chord text (.txt, .cho) open from Songs.
- Type chords builds a two-hand score from typed or pasted chords (Ultimate Guitar charts, ChordPro, or `| C | Am7 | Dm7 G7 | C |`), including sargam full names and lyrics. The result can be downloaded as a MIDI file.
- Guitar Pro (Songsterr), MuseScore project files and PDFs cannot be read directly. Export MIDI or MusicXML from MuseScore Studio instead.

## Going back to the previous design
The v4.5 design is commit `6605fa2` in this repo's history. To restore it, take `index.html` and `sw.js` from that commit, set `VERSION` in `sw.js` to a new number, and push.

## v5.2: free trial and one-time unlock
- Every new install gets 3 days with everything open.
- After that, 40 of 150 lessons (Level 1 and the first Level 2 lesson of each track), the demo song, the chord library and all play modes stay free.
- ChordKeys Full unlocks the other 110 lessons, your own songs, Type chords, sargam notation, the circle of fifths and the detailed analysis.
- In the Play Store app the unlock is a one-time in-app product with the ID `chordkeys_full`, bought through Google Play Billing (Digital Goods API). In a browser the unlock button opens the Play Store listing.
- The owner can unlock a device without paying by opening the app once with `#owner=<key>` at the end of the address. Only a hash of the key is in the source.

## v5.4: no public free copy
- The repo and GitHub Pages site are public, so both addresses now have the trial and unlock.
- `https://subhra-neel.github.io/chordkeys/store/` is the copy the Play Store app opens.
- The owner's devices are unlocked once with the private owner key link (only its hash is in the source).
- Edit only the root files. Before each release, change VERSION in sw.js, then run `./build_store.sh` to refresh `store/`.

## Personal copy on Vercel
- The Vercel project `chordkeys-personal` builds from this repo with `sh build_personal.sh` and serves `dist-personal/`: no trial, nothing locked.
- It sits behind Vercel login, so only the owner can open it. The built copy is never committed, so it is not on GitHub Pages.
