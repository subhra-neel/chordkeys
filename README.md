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
