# CS110-Final-Development-Road

# ✧ lucky.zip
**Interactive 3D mental health and grounding check-in; built with Babylon.js and Web Audio. A scenic word's letters choose one of nine notes, then a fortune cookie cracks open.**

Generic wellness apps often feel clinical, cluttered, or overwhelming when your mind is already running loud. static quote feeds offer passive advice without giving your hands or eyes a quiet moment to slow down.

→ **lucky.zip** turns a brief check-in into a pastel ritual: choose how you feel, pick the scenic word that calls to you, then crack a 3D cookie. The word's letters become a single digit, and that digit opens one of nine notes for that feeling.

---

### How it works
* **Five feelings, nine notes each:** The feeling you pick chooses which list of nine encouragements can open.
* **Four scenic words:** One word from each of four random categories. The categories do not depend on the feeling.
* **Letter sum:** a = 1 through z = 26. The letters add up, then the digits of that sum add until one digit from 1 to 9 remains. That digit is the note.
* **3D cookie:** The cookie stays large and central while it cracks. Bubbles sit in a ring around it.
* **Jar:** Saved notes stay in the jar across visits. The feeling prompts are what you see every time you open the page.
* **Separate settings:** Sound volume, camera sensitivity, larger text, and reduced motion save on their own.
* **Clearer controls after a classmate test:** Andy tried the check-in and could not tell what **flip slip** and **carry this with you** did. Those buttons are now **try grounding exercise** and **try another**.

### Experience highlights
* **Personalized note:** The same word opens a different note for a different feeling, because each feeling has its own nine lines.
* **Cream, off-white, and light-blue interface:** Procedural Babylon.js cookie, on-demand glass jar, paper notes, floating bubbles, and particle effects
* **3D CSS slip flip:** Smooth perspective card rotation separates your reflection note from your grounding exercise
* **Persistent fortune jar:** Client-side `localStorage` archive paired with a centered 3D jar shown on demand
* **Classical-inspired Web Audio:** Optional gentle arpeggiated backing music, chimes, sparkle tones, and cookie-crack sound

## Open the app

https://genavivermz.github.io/CS110-Final-Development-Road/

The click-through for each graded part is `EVIDENCE-MAP.md`.

## Tests

This is separate from opening the app. In another terminal, from the same folder:

```bash
node tests/run-tests.mjs
```

It prints each check as expected, then observed, and rewrites `evidence/test-results.txt`. Read that text file. You do not need to read `tests/run-tests.mjs`.

### Evidence folder

`evidence/` is the record produced by the test command.

| File | What it is |
| --- | --- |
| `test-results.txt` | Every check, with expected and observed results |
| `sample-jar.json` | A valid jar save. Load it from Settings. |
| `damaged-jar.json` | A broken `{`. Loading it must not erase the jar. |
| `sample-settings.json` | A valid settings save: volume 25%, sensitivity 1.60× |
| `damaged-settings.json` | A settings file whose volume is 4, which is refused |
| `performance.json` | Cookie coverage before and after the layout change |
| `sample-cloud-note.txt` | cloud adds up to note 1 |
| `sample-meadow-note.txt` | meadow adds up to note 7 |

### File structure
```text
index.html          Page, buttons, and dialogs
style.css           Layout, contrast, focus, and motion
app.js              Connects the pages, the digit, the jar, and the scene
fortunes.js         Nine notes and nine grounding lines for each feeling
scene.js            3D cookie, jar, and camera
sound.js            Music and chimes, with a volume control
logic/fortune.js    Scenic words, letter values, and the one-digit note
logic/mission.js    Check-in steps
logic/progress.js   In-memory steps, not the save file
logic/settings.js   Volume and sensitivity, stored separately
logic/jar.js        Notes that reload, plus damaged-file handling
logic/perf.js       Cookie coverage before and after the layout change
tests/run-tests.mjs Runs the checks and rewrites evidence/
evidence/           Expected versus observed results and sample saves
docs/module-diagram.svg
design/             Shirt graphic, mockup, and explanation
EVIDENCE-MAP.md         Walkthrough for each graded part
```
