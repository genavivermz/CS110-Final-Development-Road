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
fortune-cookie/
├── index.html   # Canvas, feeling selector, random word picker, and slip overlay
├── style.css    # Minimal pastel UI & 3D slip flip styling
├── fortunes.js  # Notes & grounding cues mapped by feeling + intuitive word bank
├── scene.js     # Babylon.js scene, cookie crack animation, and 3D jar
└── README.md
```
