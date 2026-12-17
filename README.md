# CS110-Final-Development-Road

# ✧ lucky.zip
**Interactive 3D mental health and grounding check-in built with Babylon.js and Web Audio, pairing themed word draws with a crackable fortune cookie.**

Generic wellness apps often feel clinical, cluttered, or overwhelming when your mind is already running loud. static quote feeds offer passive advice without giving your hands or eyes a quiet moment to slow down.

→ **lucky.zip** turns a brief check-in into a pastel mist ritual: choose how you feel, follow a themed word draw, then crack a 3D cookie to reveal a kind note and grounding reset.

---

### How it works
* **Five feeling prompts, twenty hidden themes:** Choose a feeling; one matching theme is selected privately, then four words are drawn from it.
* **Fresh four-word draws:** Shuffles themed words for each draw and prevents an immediate repeat when reshuffling.
* **3D cookie crack & particles (Babylon.js):** The simple two-piece diamond cookie appears after both prompts and splits with keyframe animations and a soft crumb burst.
* **Guided grounding & jar storage:** Flip the slip, tap five foreground bubbles at your own pace, or click the jar control to bring the 3D jar to center and browse saved notes.

### Experience highlights
* **20 emotional themes:** Each includes a distinct word library and grounding guidance, selected behind the scenes
* **Cream, off-white, and light-blue interface:** Procedural Babylon.js cookie, on-demand glass jar, paper notes, floating bubbles, and particle effects
* **3D CSS slip flip:** Smooth perspective card rotation separates your reflection note from your grounding exercise
* **Persistent fortune jar:** Client-side `localStorage` archive paired with a centered 3D jar shown on demand
* **Classical-inspired Web Audio:** Optional gentle arpeggiated backing music, chimes, sparkle tones, and cookie-crack sound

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
tests/run-tests.mjs Expected-versus-observed checks
evidence/           Test report, sample saves, and timing
docs/module-diagram.svg
design/             Shirt graphic, mockup, and explanation
EVIDENCE-MAP.md         Walkthrough for each graded part
```
