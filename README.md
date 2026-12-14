# CS110-Final-Development-Road

# ✧ lucky.zip
**Interactive 3D mental health and grounding check-in built with Babylon.js, pairing intuitive word selection with tactile sensory resets.**

Generic wellness apps often feel clinical, cluttered, or overwhelming when your mind is already running loud. static quote feeds offer passive advice without giving your hands or eyes a quiet moment to slow down.

→ **lucky.zip** Turns a brief check-in into a physical 3D ritual, pairing how you feel with an intuitive word draw and a crackable cookie that reveals a kind note.

---

### How it works
* **Feeling-guided mapping:** Selects from five core emotional states (*overwhelmed, stuck, heavy, restless, need a sign*) to shape the tone of your note and physical grounding cue.
* **Intuitive word draw:** Deals five randomized evocative words (*lantern, tide, static, anchor, bloom*) with a reshuffle option so you can pick the word that catches your eye first.
* **3D cookie crack & particles (Babylon.js):** Clicking the low-poly mesh splits both cookie halves apart with keyframe animations and triggers a soft crumb particle burst.
* **Post-crack resets & jar storage:** Flip the 3D slip to view a sensory prompt, pop floating pastel spheres in the scene, or save meaningful slips into a translucent 3D jar backed by `localStorage`.

### Experience highlights
* **5 emotional states × 15 anchor words:** Blends tailored reflection notes with distinct word nuances and actionable body cues
* **Zero-dependency 3D graphics:** Procedural torus geometry, lighting, and click-triggered particle physics rendered directly in the browser
* **3D CSS slip flip:** Smooth perspective card rotation separating your reflection note from your immediate grounding exercise
* **Persistent fortune jar:** Client-side `localStorage` archive paired with an interactive 3D jar mesh in the scene

### File structure
```text
fortune-cookie/
├── index.html   # Canvas, feeling selector, random word picker, and slip overlay
├── style.css    # Minimal pastel UI & 3D slip flip styling
├── fortunes.js  # Notes & grounding cues mapped by feeling + intuitive word bank
├── scene.js     # Babylon.js scene, cookie crack animation, and 3D jar
└── README.md
```
