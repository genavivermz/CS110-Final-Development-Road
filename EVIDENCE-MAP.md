# lucky.zip Evidence map

## Run

Open this address in a browser:

https://genavivermz.github.io/CS110-Final-Development-Road/

### Engine

- 3D engine is Babylon.js, loaded in `index.html` from `https://cdn.babylonjs.com/babylon.js`.

- Expected versus observed results for the checks are already written in `evidence/test-results.txt`. All 128 checks passed on the last run!

---

## Working project foundation

Pick a feeling, pick one of the four words, and crack the cookie. The slip shows the note that word's letters selected. **try grounding exercise** flips the slip to the grounding line.

1. Choose a feeling.
2. Choose one of the four words.
3. Press Enter, click **crack the cookie**, or click the 3D cookie.
4. Read the slip.

Code: `index.html`, `style.css`, `app.js`, `fortunes.js`, `logic/fortune.js`, `scene.js`, `sound.js`.

Each feeling in `fortunes.js` has nine numbered notes. `logic/fortune.js` draws four scenic words from four categories. The categories do not depend on the feeling. a = 1 through z = 26. The letter values are added, and that sum is added again until one digit from 1 to 9 remains. That digit opens the feeling's note. `app.js` shows the note. `logic/jar.js` keeps saved notes. `logic/settings.js` stores volume and sensitivity separately. `scene.js` is the Babylon scene: the engine, camera, lights, cookie meshes, jar, crack animation, and crumb particles.

Expected: a draw has 4 words from 4 categories, and the same four are not repeated immediately.
Observed: both passed. See `evidence/test-results.txt`.

---

## Save and restore progress

- Saved progress: the jar of notes retaining saved notes, key `lucky_zip_jar_v1`. 
- Closing the tab and opening the site again keeps those notes and the screen returns to the feeling prompts.

1. Finish a cookie and click **add to jar**. The jar count goes up.
2. Reload the page.
3. The feeling prompts show up, the jar count is unchanged, and the status line says the jar kept the notes.
4. Open **settings**, click **download jar**, and save the file.
5. Click **load jar file** and choose `evidence/damaged-jar.json`. (That file just has `{`.)
6. The status line says `That file is not valid JSON. Nothing was changed.` The jar count stays the same.
7. **load jar file** → `evidence/sample-jar.json` replaces the jar with the cloud note and the meadow note, and the prompts stay on screen.

Code: `logic/jar.js`, `app.js`.

- Expected: a saved note is still there after the jar is reopened. A `{` file is rejected and the note count stays. A settings file is rejected as the wrong kind.
- Observed: those checks passed. See `evidence/test-results.txt`, `evidence/sample-jar.json`, and `evidence/damaged-jar.json`.

---

## Branching story or mission state

Each feeling has nine notes, numbered 1 through 9. Four scenic words are drawn from four categories. The word's letters become one digit, and that digit selects the note.

a = 1, b = 2, through z = 26. Letter values are added. If the sum has more than one digit, those digits are added until one digit from 1 to 9 remains.

**My test:** Two outcomes for overwhelmed:

| Word | Letters | Sum | Digit | Note |
| --- | --- | --- | --- | --- |
| cloud | c3 l12 o15 u21 d4 | 55, then 10, then 1 | 1 | "One small task is enough for this hour." |
| meadow | m13 e5 a1 d4 o15 w23 | 61, then 7 | 7 | "Let the loudest worry stand aside for a minute." |

The same digit on a different feeling opens a different sentence, and the next screen asks which word calls to you.

1. Choose **overwhelmed**.
2. Use **new set of 4** until **cloud** or **meadow** appears (since the set of 4 words are randomized across all feeling categories).
3. Pick the word, crack the cookie, and read the note.
4. **try another** returns to the feeling prompts without saving. **add to jar** saves the note.

Code: `logic/fortune.js`, `fortunes.js`, `logic/mission.js`, `app.js`.

- Expected: cloud opens overwhelmed note 1. meadow opens overwhelmed note 7. The check-in moves from the word to the open cookie with that note stored.
- Observed: those checks passed & the sentences are in `evidence/sample-cloud-note.txt` and `evidence/sample-meadow-note.txt`.

---

## Accessible controls and interface

Tab moves, Enter activates the hovered/selected button, C cracks the cookie while that step is open, Esc closes the jar, Focus is a dark outline.

**Test**: Andy tested the app, and he couldn't tell what the earlier buttons on the fortune slip meant. Previously, I used language like "flip slip" to indicate they should flip the note for the grounding exercise, and I changed it to say "try grounding exercise." Another old one initially said "carry this with you" to allow the user to not save the fortune slip but to go back to the start, and I renamed it "try another" for better clarity and user experience.

Measured contrast:
- Main text `#243646` on `#faf8f2`: 11.69:1
- Secondary text `#3e5566` on `#faf8f2`: 7.33:1

Both are above 4.5:1. The status line reports saves, volume, and the bubble count. The crack step is a button in the tab order, and C does the same thing.

1. Reload and use the keyboard only.
2. Tab to a feeling and press Enter.
3. Tab to a word and press Enter.
4. On the cookie step, press Enter or C.
5. Tab to **begin bubble reset** or **try another** and press Enter.

Code: `index.html`, `style.css`, `app.js`.

- Expected: the keyboard path reaches the note, and both contrast ratios are at least 4.5:1.
- Observed: the contrast checks passed at 11.69:1 and 7.33:1. See `evidence/test-results.txt`.

---

## Modular architecture

`docs/module-diagram.svg` shows one job per file. `app.js` is the file that talks to the page.

| File | Job |
| --- | --- |
| `fortunes.js` | Nine notes for each feeling |
| `logic/fortune.js` | Letter values, the digit sum, and the four scenic words |
| `logic/mission.js` | Check-in steps |
| `logic/progress.js` | In-memory steps, not the save |
| `logic/settings.js` | Volume and sensitivity |
| `logic/jar.js` | Notes that reload |
| `logic/perf.js` | Cookie coverage |
| `scene.js` | 3D cookie, jar, camera |
| `sound.js` | Music and chimes |

The letter sum lives in `logic/fortune.js`. `fortunes.js` holds the nine notes. `logic/mission.js` stores the digit and does not turn letters into numbers. `scene.js` does not know the digit. `logic/settings.js` does not know the fortune math.

- Expected: the fortune file does not touch storage, the mission file does not convert letters, and the settings file does not contain the fortune math.
- Observed: those boundary checks passed. See `evidence/test-results.txt` and `docs/module-diagram.svg`.

---

## Settings that persist

Settings use the key `lucky_zip_settings_v1`. Volume, camera sensitivity, larger text, reduced motion, and music are in that file. They are not in the jar file.

Volume must be from 0 to 1. Sensitivity must be from 0.4 to 2. A rejected value leaves the previous settings in place.

1. Open **settings**. Set **Sound volume** to 30% and **Camera sensitivity** to about 1.60×. Turn on **Larger text**.
2. Drag the background. A higher sensitivity turns the view faster.
3. Reload. The feeling prompts are showing. Volume, sensitivity, and larger text match the saved values. The jar count is unchanged.
4. Click **load settings file** and choose `evidence/damaged-settings.json`. Its volume is 4.
5. The status line says volume must be from 0 to 1. The saved volume stays 30%.
6. Load `evidence/sample-settings.json`. Volume becomes 25% and sensitivity becomes 1.60×.

Code: `logic/settings.js`, `sound.js`, `scene.js`, `app.js`.

- Expected: volume 0.25 and sensitivity 1.6 restore. Volume 4 is rejected and the saved volume stays. Saving a jar note does not change volume.
- Observed: those checks passed. See `evidence/sample-settings.json`, `evidence/damaged-settings.json`, and `evidence/test-results.txt`.

---

## Measure and improve performance

The measured bottleneck is the grounding view. The old note card covered the cracked cookie, and the bubbles sat on that card. The note is now a short card along the bottom. The cookie stays larger and centered. The five bubbles sit in a ring that does not cross the note.

Both layouts use the same 1200 by 800 stage.

| | Cookie covered | Bubbles hidden | Cookie area |
| --- | --- | --- | --- |
| Baseline | 100% | 4 of 5 | 78,400 |
| Improved | 0% | 0 of 5 | 144,400 |

1. Crack a cookie and the halves stay together in the center with the note along the bottom.
2. Click **begin bubble reset** and the bubbles sit around the cookie.
3. Open **performance** and click **measure baseline and improved**. The box prints the same coverage numbers.

Code: `logic/perf.js`, `scene.js`, `style.css`.

- Expected: the old card hides most of the cookie and covers bubbles. The centered layout does not.
- Observed: coverage went from 100% to 0%, and hidden bubbles went from 4 to 0. See `evidence/performance.json` and `evidence/test-results.txt`.

---

## Project T-shirt design + mockup

The design I made containing "// lucky" with clovers growing through the letters represent the fundamental idea of my project: bringing warmth to the digital space. The forward slashes mimic comments made in code, and the clovers point to the **fortune** cookie theme of my app. I also added some kaomoji sparkles to the clovers, to really finalize the idea of digital design interacting with humanity.

| File | What it is |
| --- | --- |
| `design/lucky-zip-mark.png` | Readable graphic |
| `design/lucky-zip-shirt.png` | Shirt mockup |
| `design/DESIGN.md` | Design explanation |
