const STORAGE_KEY = "lucky_zip_jar_v1";
let selectedFeeling = null;
let selectedWordObj = null;
let currentDraw = null;
let isCracked = false;
let wordSelectionLocked = false;
let previousWordSet = "";

const stepStart = document.getElementById("stepStart");
const stepWord = document.getElementById("stepWord");
const stepLoading = document.getElementById("stepLoading");
const stepCrack = document.getElementById("stepCrack");
const stepSlip = document.getElementById("stepSlip");
const slipCard = document.getElementById("slipCard");
const bubbleLayer = document.getElementById("bubbleLayer");

function getJar() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToJar(entry) {
  const jar = getJar();
  jar.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jar));
  updateJarUI();
}

const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);

const createScene = () => {
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.98, 0.96, 0.95, 1);

  scene.fogMode = BABYLON.Scene.FOGMODE_EXP2;
  scene.fogDensity = 0.035;
  scene.fogColor = new BABYLON.Color3(0.98, 0.96, 0.95);

  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    -Math.PI / 2,
    Math.PI / 2.35,
    6.4,
    new BABYLON.Vector3(0, 0.15, 0),
    scene
  );
  camera.attachControl(canvas, true);
  camera.lowerRadiusLimit = 4.5;
  camera.upperRadiusLimit = 9.5;

  const hemiLight = new BABYLON.HemisphericLight("hemi", new BABYLON.Vector3(0, 1, 0), scene);
  hemiLight.intensity = 1.0;

  const dirLight = new BABYLON.DirectionalLight("dir", new BABYLON.Vector3(-1, -2, -1), scene);
  dirLight.intensity = 0.55;

  const glow = new BABYLON.GlowLayer("softGlow", scene);
  glow.intensity = 0.24;

  const cookieMat = new BABYLON.StandardMaterial("cookieMat", scene);
  cookieMat.diffuseColor = new BABYLON.Color3(0.94, 0.72, 0.56);
  cookieMat.emissiveColor = new BABYLON.Color3(0.1, 0.055, 0.025);
  cookieMat.specularColor = new BABYLON.Color3(0.3, 0.22, 0.18);

  const jarMat = new BABYLON.StandardMaterial("jarMat", scene);
  jarMat.diffuseColor = new BABYLON.Color3(0.78, 0.7, 0.86);
  jarMat.emissiveColor = new BABYLON.Color3(0.08, 0.055, 0.1);
  jarMat.specularColor = new BABYLON.Color3(0.9, 0.85, 1);
  jarMat.alpha = 0.22;
  jarMat.backFaceCulling = false;

  const lidMat = new BABYLON.StandardMaterial("lidMat", scene);
  lidMat.diffuseColor = new BABYLON.Color3(0.72, 0.53, 0.68);
  lidMat.emissiveColor = new BABYLON.Color3(0.12, 0.06, 0.1);

  const cookieRoot = new BABYLON.TransformNode("cookieRoot", scene);
  cookieRoot.position.z = 1.5;
  cookieRoot.setEnabled(false);

  const createHalf = (name, side) => {
    const vertex = [
      [0, 0, 0.14],
      [side * 0.82, 0.58, 0.1],
      [side * 1.18, 0, 0.04],
      [side * 0.82, -0.58, 0.1],
      [0, 0, -0.14],
      [side * 0.82, 0.58, -0.1],
      [side * 1.18, 0, -0.04],
      [side * 0.82, -0.58, -0.1]
    ];
    const face = [
      [0, 1, 2],
      [0, 2, 3],
      [4, 6, 5],
      [4, 7, 6],
      [0, 4, 5, 1],
      [1, 5, 6, 2],
      [2, 6, 7, 3],
      [3, 7, 4, 0]
    ];
    const half = BABYLON.MeshBuilder.CreatePolyhedron(name, {
      custom: { vertex, face },
      flat: true
    }, scene);
    half.rotation.z = 0;
    half.position.x = side * 0.02;
    half.material = cookieMat;
    half.parent = cookieRoot;
    return half;
  };

  const leftHalf = createHalf("leftHalf", -1);
  const rightHalf = createHalf("rightHalf", 1);
  const jarRoot = new BABYLON.TransformNode("jarRoot", scene);
  jarRoot.position.set(0, 0, 0);
  jarRoot.scaling.set(1.1, 1.1, 1.1);
  jarRoot.setEnabled(false);

  const jarBody = BABYLON.MeshBuilder.CreateLathe("jarBody", {
    shape: [
      new BABYLON.Vector3(0, -0.75, 0),
      new BABYLON.Vector3(0.4, -0.75, 0),
      new BABYLON.Vector3(0.52, -0.62, 0),
      new BABYLON.Vector3(0.52, 0.26, 0),
      new BABYLON.Vector3(0.42, 0.4, 0),
      new BABYLON.Vector3(0.29, 0.47, 0),
      new BABYLON.Vector3(0.29, 0.72, 0),
      new BABYLON.Vector3(0.35, 0.75, 0),
      new BABYLON.Vector3(0.35, 0.82, 0),
      new BABYLON.Vector3(0.24, 0.82, 0),
      new BABYLON.Vector3(0.24, 0.7, 0),
      new BABYLON.Vector3(0.37, 0.43, 0),
      new BABYLON.Vector3(0.45, 0.24, 0),
      new BABYLON.Vector3(0.45, -0.58, 0),
      new BABYLON.Vector3(0.34, -0.66, 0),
      new BABYLON.Vector3(0, -0.66, 0)
    ],
    tessellation: 32,
    sideOrientation: BABYLON.Mesh.DOUBLESIDE
  }, scene);
  jarBody.position = new BABYLON.Vector3(0, -0.25, 0.4);
  jarBody.material = jarMat;
  jarBody.parent = jarRoot;

  const jarLid = BABYLON.MeshBuilder.CreateCylinder("jarLid", {
    height: 0.13,
    diameter: 0.78,
    tessellation: 32
  }, scene);
  jarLid.position = new BABYLON.Vector3(0, 0.65, 0.4);
  jarLid.material = lidMat;
  jarLid.parent = jarRoot;

  const jarRim = BABYLON.MeshBuilder.CreateTorus("jarRim", {
    diameter: 0.72,
    thickness: 0.055,
    tessellation: 32
  }, scene);
  jarRim.position = new BABYLON.Vector3(0, 0.57, 0.4);
  jarRim.material = lidMat;
  jarRim.parent = jarRoot;

  const jarSealMat = new BABYLON.StandardMaterial("jarSealMat", scene);
  jarSealMat.diffuseColor = new BABYLON.Color3(0.96, 0.82, 0.62);
  jarSealMat.emissiveColor = new BABYLON.Color3(0.12, 0.08, 0.03);
  const jarSeal = BABYLON.MeshBuilder.CreateSphere("jarSeal", { diameter: 0.2, segments: 16 }, scene);
  jarSeal.scaling.y = 0.55;
  jarSeal.position = new BABYLON.Vector3(0, 0.74, 0.4);
  jarSeal.material = jarSealMat;
  jarSeal.parent = jarRoot;

  const noteColors = [
    new BABYLON.Color3(0.96, 0.77, 0.81),
    new BABYLON.Color3(0.75, 0.88, 0.79),
    new BABYLON.Color3(0.98, 0.86, 0.67),
    new BABYLON.Color3(0.76, 0.83, 0.94)
  ];
  noteColors.forEach((color, index) => {
    const noteMat = new BABYLON.StandardMaterial(`jarNoteMat_${index}`, scene);
    noteMat.diffuseColor = color;
    noteMat.emissiveColor = color.scale(0.18);
    const note = BABYLON.MeshBuilder.CreateBox(`jarNote_${index}`, {
      width: 0.35,
      height: 0.09,
      depth: 0.025
    }, scene);
    note.position = new BABYLON.Vector3((index % 2 ? 0.09 : -0.09), -0.42 + index * 0.18, 0.15);
    note.rotation.z = (index % 2 ? 1 : -1) * 0.12;
    note.material = noteMat;
    note.parent = jarRoot;
  });

  const particleSystem = new BABYLON.ParticleSystem("crumbs", 60, scene);
  const particleTexture = new BABYLON.DynamicTexture(
    "crumbTexture",
    { width: 64, height: 64 },
    scene,
    false
  );
  const textureContext = particleTexture.getContext();
  const particleGradient = textureContext.createRadialGradient(32, 32, 1, 32, 32, 32);
  particleGradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  particleGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  textureContext.fillStyle = particleGradient;
  textureContext.fillRect(0, 0, 64, 64);
  particleTexture.update();
  particleSystem.particleTexture = particleTexture;
  particleSystem.emitter = new BABYLON.Vector3(0, 0.2, 0);
  particleSystem.color1 = new BABYLON.Color4(0.89, 0.66, 0.7, 1);
  particleSystem.color2 = new BABYLON.Color4(0.88, 0.82, 0.65, 1);
  particleSystem.minSize = 0.04;
  particleSystem.maxSize = 0.1;
  particleSystem.minLifeTime = 0.5;
  particleSystem.maxLifeTime = 1.1;
  particleSystem.emitRate = 0;
  particleSystem.direction1 = new BABYLON.Vector3(-2, 2, -2);
  particleSystem.direction2 = new BABYLON.Vector3(2, 3, 2);
  particleSystem.gravity = new BABYLON.Vector3(0, -3.5, 0);
  particleSystem.start();

  let time = 0;
  scene.registerBeforeRender(() => {
    time += 0.018;
    if (!isCracked) {
      cookieRoot.position.y = Math.sin(time) * 0.08;
      cookieRoot.rotation.y = Math.sin(time * 0.5) * 0.15;
    }
  });

  const popBubbles = [];
  let poppedBubbleCount = 0;
  let cookieReady = false;
  let jarIsOpen = false;
  const clearPopBubbles = () => {
    popBubbles.forEach((bubble) => bubble.remove());
    popBubbles.length = 0;
    poppedBubbleCount = 0;
  };

  const crackCookie = () => {
    if (isCracked || !selectedFeeling || !selectedWordObj) return;
    isCracked = true;

    soundFX.playCookieCrack();
    particleSystem.manualEmitCount = 45;

    BABYLON.Animation.CreateAndStartAnimation(
      "leftSplit", leftHalf, "position.x", 60, 28,
      leftHalf.position.x, -1.35, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
    );
    BABYLON.Animation.CreateAndStartAnimation(
      "leftTilt", leftHalf, "rotation.z", 60, 28,
      leftHalf.rotation.z, -0.8, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
    );
    BABYLON.Animation.CreateAndStartAnimation(
      "rightSplit", rightHalf, "position.x", 60, 28,
      rightHalf.position.x, 1.35, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
    );
    BABYLON.Animation.CreateAndStartAnimation(
      "rightTilt", rightHalf, "rotation.z", 60, 28,
      rightHalf.rotation.z, 0.8, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
    );

    setTimeout(() => {
      soundFX.playChime(659.25, 1.4, 0.04);
      revealSlip();
    }, 520);
  };

  const focusCookie = (active) => {
    scene.stopAnimation(cookieRoot);
    scene.stopAnimation(leftHalf);
    scene.stopAnimation(rightHalf);

    if (active) {
      isCracked = false;
      cookieReady = true;
      clearPopBubbles();
      cookieRoot.setEnabled(!jarIsOpen);
      cookieRoot.position.set(0, 0, 1.5);
      cookieRoot.rotation.set(0, 0, 0);
      leftHalf.position.x = -0.02;
      leftHalf.rotation.z = 0;
      rightHalf.position.x = 0.02;
      rightHalf.rotation.z = 0;
      BABYLON.Animation.CreateAndStartAnimation(
        "emerge", cookieRoot, "position.z", 60, 35,
        cookieRoot.position.z, 0, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
      );
    } else {
      isCracked = false;
      cookieReady = false;
      clearPopBubbles();
      cookieRoot.position.set(0, 0, 1.5);
      cookieRoot.rotation.set(0, 0, 0);
      leftHalf.position.set(-0.02, 0, 0);
      leftHalf.rotation.set(0, 0, 0);
      rightHalf.position.set(0.02, 0, 0);
      rightHalf.rotation.set(0, 0, 0);
      cookieRoot.setEnabled(false);
      particleSystem.emitter = new BABYLON.Vector3(0, 0.2, 0);
      document.getElementById("bubbleGuide").textContent =
        "A little reset: place the mist bubbles, then tap each one as it floats.";
    }
  };

  const focusJar = (active) => {
    jarIsOpen = active;
    jarRoot.setEnabled(active);
    if (active && window.innerWidth <= 620) {
      jarRoot.position.set(0, 0.9, 0);
    } else {
      jarRoot.position.set(active ? -0.9 : 0, 0, 0);
    }
    document.querySelector(".hud").classList.toggle("showing-jar", active);
    if (active) {
      clearPopBubbles();
      cookieRoot.setEnabled(false);
    } else {
      cookieRoot.setEnabled(cookieReady);
    }
  };

  const spawnPopBubbles = () => {
    clearPopBubbles();
    const bubbleGuide = document.getElementById("bubbleGuide");
    const totalBubbles = 5;
    const bubblePositions = [
      [10, 40],
      [27, 35],
      [44, 31],
      [61, 35],
      [78, 40]
    ];
    const bubbleTones = ["rose", "peach", "mint", "blue", "lilac"];
    bubbleGuide.textContent = `Tap each floating bubble to pop it. 0 of ${totalBubbles} popped.`;

    for (let i = 0; i < totalBubbles; i++) {
      const bubble = document.createElement("button");
      bubble.type = "button";
      bubble.className = "mist-orb";
      bubble.dataset.tone = bubbleTones[i];
      bubble.setAttribute("aria-label", `Pop mist bubble ${i + 1} of ${totalBubbles}`);
      bubble.style.left = `${bubblePositions[i][0]}%`;
      bubble.style.top = `${bubblePositions[i][1]}%`;
      bubble.style.animationDelay = `${i * 0.16}s`;
      bubble.addEventListener("click", () => {
        soundFX.playChime(523.25 + i * 48, 0.9, 0.025);
        particleSystem.emitter = new BABYLON.Vector3((i - 2) * 0.7, 0.8, -0.4);
        particleSystem.manualEmitCount = 14;
        poppedBubbleCount += 1;
        bubbleGuide.textContent = poppedBubbleCount === totalBubbles
          ? "5 of 5 popped. Notice one color, one sound, and one steady point of contact."
          : `${poppedBubbleCount} of ${totalBubbles} popped. Keep going at your own pace.`;
        bubble.disabled = true;
        bubble.classList.add("is-popping");
        setTimeout(() => bubble.remove(), 420);
      });
      popBubbles.push(bubble);
      bubbleLayer.appendChild(bubble);
    }
  };

  [leftHalf, rightHalf].forEach((mesh) => {
    mesh.actionManager = new BABYLON.ActionManager(scene);
    mesh.actionManager.registerAction(
      new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, crackCookie)
    );
  });

  [jarBody, jarLid, jarRim, jarSeal].forEach((mesh) => {
    mesh.actionManager = new BABYLON.ActionManager(scene);
    mesh.actionManager.registerAction(
      new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
        document.getElementById("jarDrawer").classList.remove("hidden");
      })
    );
  });

  return { scene, focusCookie, focusJar, spawnPopBubbles };
};

let scene, focusCookie, focusJar, spawnPopBubbles;
try {
  const res = createScene();
  scene = res.scene;
  focusCookie = res.focusCookie;
  focusJar = res.focusJar;
  spawnPopBubbles = res.spawnPopBubbles;
  engine.runRenderLoop(() => scene.render());
  window.addEventListener("resize", () => engine.resize());
} catch (err) {
  console.error("3D init error:", err);
  focusCookie = () => {};
  focusJar = () => {};
  spawnPopBubbles = () => {};
}

function showStep(target) {
  [stepStart, stepWord, stepLoading, stepCrack, stepSlip].forEach((el) => {
    el.classList.add("hidden");
    el.classList.remove("fade-in");
  });
  target.classList.remove("hidden");
  void target.offsetWidth;
  target.classList.add("fade-in");
}

function spawnWordSparkles(btn) {
  const symbols = ["✦", "✧", "⋆", "·"];
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement("span");
    spark.className = "sparkle-dot";
    spark.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / 10;
    const dist = 36 + Math.random() * 24;
    spark.style.left = "50%";
    spark.style.top = "50%";
    spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    btn.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function renderFeelingChoices() {
  const container = document.getElementById("feelingChoices");
  container.innerHTML = "";

  Object.keys(FORTUNE_DATA.feelingGroups).forEach((feeling) => {
    const btn = document.createElement("button");
    btn.className = "word-chip feeling-choice";
    btn.textContent = feeling;
    btn.onclick = () => startRandomDraw(feeling);
    container.appendChild(btn);
  });
}

function startRandomDraw(feeling) {
  const themes = FORTUNE_DATA.feelingGroups[feeling];
  selectedFeeling = themes[Math.floor(Math.random() * themes.length)];
  selectedWordObj = null;
  previousWordSet = "";
  soundFX.playChime(440, 0.9, 0.03);
  renderWords();
  showStep(stepWord);
}

function renderWords() {
  wordSelectionLocked = false;
  document.getElementById("reshuffleBtn").disabled = false;

  const feelingData = FORTUNE_DATA.feelings[selectedFeeling];

  const container = document.getElementById("wordChips");
  container.innerHTML = "";

  const shuffledWords = [...feelingData.words];
  for (let i = shuffledWords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledWords[i], shuffledWords[j]] = [shuffledWords[j], shuffledWords[i]];
  }
  const fourWords = shuffledWords.slice(0, 4);
  const getWordSetKey = (words) => words.map((item) => item.word).sort().join("|");
  if (getWordSetKey(fourWords) === previousWordSet) {
    const replacement = shuffledWords.find((item) => !fourWords.includes(item));
    if (replacement) fourWords[3] = replacement;
  }
  previousWordSet = getWordSetKey(fourWords);

  fourWords.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "word-chip";
    btn.textContent = item.word.toLowerCase();

    btn.onclick = () => {
      if (wordSelectionLocked) return;
      wordSelectionLocked = true;
      selectedWordObj = item;
      soundFX.playSparkle();

      const allBtns = container.querySelectorAll(".word-chip");
      allBtns.forEach((other) => {
        other.disabled = true;
        if (other === btn) {
          other.classList.add("chosen-sparkle");
          spawnWordSparkles(btn);
        } else {
          other.classList.add("faded-out");
        }
      });
      document.getElementById("reshuffleBtn").disabled = true;

      setTimeout(() => {
        startCuteLoading();
      }, 1150);
    };

    container.appendChild(btn);
  });
}

function startCuteLoading() {
  showStep(stepLoading);
  const loadingText = document.getElementById("loadingText");
  const lines = FORTUNE_DATA.loadingLines;
  loadingText.textContent = lines[Math.floor(Math.random() * lines.length)];

  const cycle = setInterval(() => {
    loadingText.textContent = lines[Math.floor(Math.random() * lines.length)];
  }, 1100);

  setTimeout(() => {
    clearInterval(cycle);
    document.getElementById("selectionSummary").textContent =
      `[${selectedFeeling.toLowerCase()} + ${selectedWordObj.word.toLowerCase()}]`;
    focusCookie(true);
    showStep(stepCrack);
  }, 2300);
}

function revealSlip() {
  const pool = FORTUNE_DATA.feelings[selectedFeeling];
  const baseNote = pool.notes[Math.floor(Math.random() * pool.notes.length)];
  const grounding = pool.grounding[Math.floor(Math.random() * pool.grounding.length)];

  currentDraw = {
    feeling: selectedFeeling.toLowerCase(),
    word: selectedWordObj.word.toLowerCase(),
    note: `${baseNote} ${selectedWordObj.nuance}`,
    grounding,
    date: new Date().toLocaleDateString()
  };

  document.getElementById("slipTag").textContent = `${currentDraw.feeling} • ${currentDraw.word}`;
  document.getElementById("fortuneText").textContent = currentDraw.note;
  document.getElementById("luckyCue").textContent = `lucky.zip // ${currentDraw.word}`;
  document.getElementById("groundingText").textContent = currentDraw.grounding;
  document.getElementById("bubbleGuide").textContent =
    "A little reset: place the mist bubbles, then tap each one as it floats.";

  slipCard.classList.remove("is-flipped");
  showStep(stepSlip);
}

function updateJarUI() {
  const jar = getJar();
  document.getElementById("jarCount").textContent = jar.length;
  const list = document.getElementById("jarList");
  list.innerHTML = "";

  if (!jar.length) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "jar-item";
    emptyLi.innerHTML = "<small>empty</small>crack a cookie to save a note into your jar.";
    list.appendChild(emptyLi);
    return;
  }

  jar.forEach((item) => {
    const li = document.createElement("li");
    li.className = "jar-item";
    const meta = document.createElement("small");
    meta.textContent = `${item.date} • ${item.feeling} (${item.word})`;
    li.appendChild(meta);
    li.appendChild(document.createTextNode(item.note));
    list.appendChild(li);
  });
}

document.getElementById("soundToggleBtn").onclick = (e) => {
  const isOn = soundFX.toggle();
  e.target.textContent = isOn ? "♫ music: on" : "♫ music: off";
};

document.getElementById("reshuffleBtn").onclick = () => {
  soundFX.playChime(392, 0.7, 0.025);
  renderWords();
};

slipCard.onclick = () => slipCard.classList.toggle("is-flipped");
document.getElementById("flipSlipBtn").onclick = () => slipCard.classList.toggle("is-flipped");
document.getElementById("spawnBubblesBtn").onclick = spawnPopBubbles;

document.getElementById("saveJarBtn").onclick = (e) => {
  if (!currentDraw) return;
  saveToJar(currentDraw);
  soundFX.playChime(783.99, 0.9, 0.035);
  e.target.textContent = "saved ✓";
  setTimeout(() => (e.target.textContent = "add to jar"), 1200);
};

document.getElementById("newDrawBtn").onclick = () => {
  selectedFeeling = null;
  selectedWordObj = null;
  currentDraw = null;
  previousWordSet = "";
  focusCookie(false);
  showStep(stepStart);
};

document.getElementById("toggleJarBtn").onclick = () => {
  const isOpen = document.getElementById("jarDrawer").classList.toggle("hidden") === false;
  focusJar(isOpen);
};
document.getElementById("closeJarBtn").onclick = () => {
  document.getElementById("jarDrawer").classList.add("hidden");
  focusJar(false);
};

renderFeelingChoices();
updateJarUI();
