// Connects the pages, the fortune digit, the jar, settings, sound, and the 3D cookie.
const stepStart = document.getElementById("stepStart");
const stepWord = document.getElementById("stepWord");
const stepLoading = document.getElementById("stepLoading");
const stepCrack = document.getElementById("stepCrack");
const stepSlip = document.getElementById("stepSlip");
const statusLive = document.getElementById("statusLive");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const settingsBtn = document.getElementById("settingsBtn");
const perfBtn = document.getElementById("perfBtn");
const settingsDialog = document.getElementById("settingsDialog");
const perfDialog = document.getElementById("perfDialog");
const jarDrawer = document.getElementById("jarDrawer");
const slipCard = document.getElementById("slipCard");
const bubbleLayer = document.getElementById("bubbleLayer");
const bubbleGuide = document.getElementById("bubbleGuide");
const volumeSlider = document.getElementById("volumeSlider");
const volumeReadout = document.getElementById("volumeReadout");
const sensitivitySlider = document.getElementById("sensitivitySlider");
const sensitivityReadout = document.getElementById("sensitivityReadout");
const largeTextInput = document.getElementById("largeTextInput");
const reduceMotionInput = document.getElementById("reduceMotionInput");
const spawnBubblesBtn = document.getElementById("spawnBubblesBtn");
const leaveEarlyBtn = document.getElementById("leaveEarlyBtn");
const crackBtn = document.getElementById("crackBtn");
const flipSlipBtn = document.getElementById("flipSlipBtn");
const saveJarBtn = document.getElementById("saveJarBtn");
const progressFileInput = document.getElementById("progressFile");
const settingsFileInput = document.getElementById("settingsFile");

const LABELS = {
  flip: "🌿 try grounding exercise",
  bubbles: "🫧 begin bubble reset",
  carry: "✨ try another",
  jar: "🫙 add to jar"
};

const settingsStore = LuckySettings.createSettingsStore(localStorage);
const jar = LuckyJar.createJar(localStorage);
const bootedSettings = LuckySettings.boot(settingsStore, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const bootedJar = LuckyJar.boot(jar);

let session = LuckyProgress.createSession();
let settings = bootedSettings.settings;
let currentStepId = "";
let shownKey = "";
let bubbleNodes = [];

const sceneStub = {
  showWhole() {},
  showCracked() {},
  hideCookie() {},
  playCrack() { return false; },
  burst() {},
  focusJar() {},
  setCameraSensitivity() {},
  setReduceMotion() {},
  measureInScene() { return Promise.resolve(LuckyPerf.bench()); }
};

let sceneApi = sceneStub;

function announce(message, isAlert) {
  statusLive.textContent = message || "";
  statusLive.classList.toggle("is-alert", !!isAlert);
}

function syncForm() {
  volumeSlider.value = String(Math.round(settings.volume * 100));
  volumeReadout.textContent = Math.round(settings.volume * 100) + "%";
  sensitivitySlider.value = String(Math.round(settings.sensitivity * 100));
  sensitivityReadout.textContent = settings.sensitivity.toFixed(2) + "×";
  largeTextInput.checked = settings.largeText;
  reduceMotionInput.checked = settings.reduceMotion;
  soundToggleBtn.textContent = settings.musicOn ? "♫ music: on" : "♫ music: off";
  soundToggleBtn.setAttribute("aria-pressed", settings.musicOn ? "true" : "false");
}

function applySettings(next, options) {
  options = options || {};
  const previous = options.previous || settings;
  settings = next;
  soundFX.setVolume(settings.volume);
  sceneApi.setCameraSensitivity(settings.sensitivity);
  sceneApi.setReduceMotion(settings.reduceMotion);
  document.body.classList.toggle("large-text", settings.largeText);
  document.body.classList.toggle("reduce-motion", settings.reduceMotion);
  syncForm();
  if (!settings.musicOn) soundFX.setEnabled(false);
  else if (options.armMusic) soundFX.arm();
  else if (previous && !previous.musicOn && settings.musicOn) soundFX.setEnabled(true);
}

function commitSettings(next, previous) {
  const written = settingsStore.save(next);
  if (!written.ok) {
    announce(LuckySettings.reasonMessage(written.reason), true);
    syncForm();
    return;
  }
  applySettings(written.settings, { previous: previous });
}

function settingsFromForm() {
  return {
    version: 1,
    kind: "lucky-zip-settings",
    volume: Number(volumeSlider.value) / 100,
    sensitivity: Number(sensitivitySlider.value) / 100,
    largeText: largeTextInput.checked,
    reduceMotion: reduceMotionInput.checked,
    musicOn: settings.musicOn
  };
}

function updateJarUI() {
  const notes = jar.read();
  document.getElementById("jarCount").textContent = String(notes.length);
  const list = document.getElementById("jarList");
  list.innerHTML = "";
  if (!notes.length) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "jar-item";
    emptyItem.textContent = "The jar is empty. A saved note will wait here.";
    list.appendChild(emptyItem);
    return;
  }
  notes.forEach((item) => {
    const li = document.createElement("li");
    li.className = "jar-item";
    const meta = document.createElement("small");
    meta.textContent = item.date + " · " + item.feeling + " · " + item.word;
    li.appendChild(meta);
    li.appendChild(document.createTextNode(item.note));
    list.appendChild(li);
  });
}

function focusFor(target) {
  if (target.id === "stepStart") return null;
  if (target.id === "stepWord") return document.querySelector("#wordChips button");
  if (target.id === "stepCrack") return crackBtn;
  if (target.id === "stepSlip") return spawnBubblesBtn;
  return document.getElementById("loadingText");
}

function showStep(target) {
  const key = target.id + ":" + session.mission.phase;
  if (target.id !== currentStepId) {
    [stepStart, stepWord, stepLoading, stepCrack, stepSlip].forEach((el) => {
      el.classList.add("hidden");
      el.classList.remove("fade-in");
    });
    target.classList.remove("hidden");
    void target.offsetWidth;
    target.classList.add("fade-in");
    currentStepId = target.id;
  }
  if (key === shownKey) return;
  const isFirstPaint = shownKey === "";
  shownKey = key;
  if (isFirstPaint) return;
  const focusTarget = focusFor(target);
  if (focusTarget) focusTarget.focus();
}

function renderWordButtons() {
  const container = document.getElementById("wordChips");
  container.innerHTML = "";
  (session.wordOptions || []).forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "word-chip";
    btn.textContent = item.word;
    btn.addEventListener("click", () => chooseWord(item.word));
    container.appendChild(btn);
  });
}

function renderSlip() {
  const draw = session.draw;
  if (draw) {
    document.getElementById("slipTag").textContent = "✧  lucky.zip  ·  " + draw.feeling + "  ·  " + draw.word;
    document.getElementById("fortuneText").textContent = draw.note;
    document.getElementById("groundingText").textContent = draw.grounding;
  }
  const guide = LuckyMission.ritualGuide(session.mission);
  bubbleGuide.textContent = guide;
  spawnBubblesBtn.textContent = session.mission.popped > 0 ? "🫧 continue" : LABELS.bubbles;
  if (session.mission.popped >= session.mission.needed && session.mission.phase === "in_ritual") {
    spawnBubblesBtn.disabled = true;
  } else {
    spawnBubblesBtn.disabled = false;
  }
}

function syncScene() {
  const phase = session.mission.phase;
  if (phase === "word_chosen") sceneApi.showWhole();
  else if (phase === "cookie_cracked" || phase === "in_ritual") sceneApi.showCracked();
  else sceneApi.hideCookie();
}

function render() {
  updateJarUI();
  const phase = session.mission.phase;
  if (phase === "arrived") showStep(stepStart);
  else if (phase === "checked_in") {
    renderWordButtons();
    showStep(stepWord);
  } else if (phase === "word_chosen") {
    document.getElementById("selectionSummary").textContent = session.mission.feeling + "  ·  " + session.mission.word;
    showStep(stepCrack);
  } else {
    renderSlip();
    showStep(stepSlip);
  }
  syncScene();
}

function renderFeelingChoices() {
  const container = document.getElementById("feelingChoices");
  container.innerHTML = "";
  Object.keys(FORTUNE_DATA.feelings).forEach((feeling) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "word-chip feeling-choice";
    btn.textContent = feeling;
    btn.addEventListener("click", () => chooseFeeling(feeling));
    container.appendChild(btn);
  });
}

function chooseFeeling(feeling) {
  const data = FORTUNE_DATA.feelings[feeling];
  if (!data || data.notes.length !== 9) {
    announce("That feeling could not be opened.", true);
    return;
  }
  const drawn = LuckyFortune.pickFour(session.previousWordKey, Math.random);
  const next = LuckyProgress.beginFeeling(session, feeling, {
    wordOptions: drawn.words,
    previousWordKey: drawn.key
  });
  if (!next.ok) {
    announce("The prompts are not ready for another feeling yet.", true);
    return;
  }
  session = next.session;
  soundFX.playChime(440, 0.9, 0.03);
  render();
}

function chooseWord(word) {
  if (session.mission.phase !== "checked_in") return;
  const feeling = session.mission.feeling;
  const feelingData = FORTUNE_DATA.feelings[feeling];
  const reduced = LuckyFortune.reduceWord(word);
  const picked = feelingData && LuckyFortune.pickNote(feelingData.notes, reduced.digit);
  if (!picked) {
    announce("That word could not be read. Choose another.", true);
    return;
  }
  const next = LuckyProgress.apply(session, {
    type: "choose_word",
    word: word,
    digit: reduced.digit,
    noteIndex: picked.index
  });
  if (!next.ok) {
    announce("Choose one of the four words.", true);
    return;
  }
  session = next.session;
  soundFX.playSparkle();
  const lines = FORTUNE_DATA.loadingLines;
  document.getElementById("loadingText").textContent = lines[Math.floor(Math.random() * lines.length)];
  showStep(stepLoading);
  window.setTimeout(() => render(), 1400);
}

function reshuffle() {
  if (session.mission.phase !== "checked_in") return;
  const drawn = LuckyFortune.pickFour(session.previousWordKey, Math.random);
  session = {
    mission: session.mission,
    draw: session.draw,
    wordOptions: drawn.words,
    previousWordKey: drawn.key
  };
  soundFX.playChime(392, 0.7, 0.025);
  shownKey = "";
  render();
}

function goBack() {
  const next = LuckyProgress.apply(session, { type: "restart" });
  if (!next.ok) return;
  session = next.session;
  render();
}

function crackNow() {
  if (session.mission.phase !== "word_chosen") return;
  const feeling = session.mission.feeling;
  const feelingData = FORTUNE_DATA.feelings[feeling];
  const picked = feelingData && LuckyFortune.pickNote(feelingData.notes, session.mission.digit);
  const grounding = feelingData && feelingData.grounding[session.mission.digit - 1];
  if (!picked || !grounding) {
    announce("That note could not be opened. Go back and choose again.", true);
    return;
  }
  const draw = {
    feeling: feeling,
    word: session.mission.word,
    digit: session.mission.digit,
    noteIndex: picked.index,
    note: picked.note,
    grounding: grounding,
    date: new Date().toLocaleDateString()
  };
  const next = LuckyProgress.apply(session, { type: "crack" }, { draw: draw });
  if (!next.ok) {
    announce("The cookie is not ready yet.", true);
    return;
  }
  session = next.session;
  const played = sceneApi.playCrack(() => render());
  if (!played) render();
}

function clearBubbles() {
  bubbleNodes.forEach((node) => node.remove());
  bubbleNodes = [];
}

function spawnBubbles() {
  if (session.mission.phase === "cookie_cracked") {
    const started = LuckyProgress.apply(session, { type: "begin_ritual" });
    if (!started.ok) {
      announce("The reset cannot start yet.", true);
      return;
    }
    session = started.session;
  }
  if (session.mission.phase !== "in_ritual") return;
  if (session.mission.popped >= session.mission.needed) return;
  clearBubbles();
  const needed = session.mission.needed;
  const already = session.mission.popped;
  const remaining = needed - already;
  const layout = LuckyPerf.improvedLayout();
  const tones = ["rose", "peach", "mint", "blue", "lilac"];
  bubbleGuide.textContent = LuckyMission.ritualGuide(session.mission);
  for (let i = 0; i < remaining; i++) {
    const slot = layout.bubbles[already + i];
    const bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "mist-orb";
    bubble.dataset.tone = tones[(already + i) % tones.length];
    const number = already + i + 1;
    bubble.setAttribute("aria-label", "Pop bubble " + number + " of " + needed);
    bubble.style.left = (slot.x / layout.stage.width) * 100 + "%";
    bubble.style.top = (slot.y / layout.stage.height) * 100 + "%";
    bubble.addEventListener("click", () => popBubble(bubble, i));
    bubbleNodes.push(bubble);
    bubbleLayer.appendChild(bubble);
  }
  if (bubbleNodes[0]) bubbleNodes[0].focus();
}

function popBubble(bubble, index) {
  if (bubble.disabled || session.mission.phase !== "in_ritual") return;
  const next = LuckyProgress.apply(session, { type: "pop" });
  if (!next.ok) return;
  session = next.session;
  bubble.disabled = true;
  bubble.classList.add("is-popping");
  soundFX.playChime(523.25 + index * 48, 0.9, 0.025);
  sceneApi.burst(index);
  bubbleGuide.textContent = LuckyMission.ritualGuide(session.mission);
  if (session.mission.popped >= session.mission.needed) {
    window.setTimeout(() => {
      clearBubbles();
      render();
    }, 420);
    return;
  }
  window.setTimeout(() => bubble.remove(), 420);
}

function rememberNote() {
  if (!session.draw) return false;
  jar.add({
    feeling: session.draw.feeling,
    word: session.draw.word,
    digit: session.draw.digit,
    note: session.draw.note,
    grounding: session.draw.grounding,
    date: session.draw.date
  });
  updateJarUI();
  return true;
}

function leaveEarly() {
  if (!session.draw) {
    announce("Open the cookie before trying another.", true);
    return;
  }
  const next = LuckyProgress.apply(session, { type: "carry" });
  if (!next.ok) {
    announce("You can try another after the cookie is open.", true);
    return;
  }
  session = next.session;
  clearBubbles();
  slipCard.classList.remove("is-flipped");
  slipCard.setAttribute("aria-pressed", "false");
  flipSlipBtn.textContent = LABELS.flip;
  render();
  announce("The prompts are waiting.");
}

function flipSlip() {
  const flipped = slipCard.classList.toggle("is-flipped");
  slipCard.setAttribute("aria-pressed", flipped ? "true" : "false");
  flipSlipBtn.textContent = flipped ? "✨ show the note" : LABELS.flip;
  announce(flipped ? "Showing the grounding exercise." : "Showing the fortune.");
}

function saveNote(event) {
  if (!rememberNote()) return;
  soundFX.playChime(783.99, 0.9, 0.035);
  announce("Saved this note in the jar.");
  const button = event.currentTarget;
  button.textContent = "✨ saved";
  window.setTimeout(() => { button.textContent = LABELS.jar; }, 1200);
}

function setJarOpen(open) {
  jarDrawer.classList.toggle("hidden", !open);
  document.querySelector(".hud").classList.toggle("showing-jar", open);
  sceneApi.focusJar(open);
  if (open) document.getElementById("closeJarBtn").focus();
}

function download(filename, text) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function readChosenFile(input, onText) {
  const file = input.files && input.files[0];
  input.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => onText(String(reader.result));
  reader.onerror = () => announce("That file could not be read. Nothing was changed.", true);
  reader.readAsText(file);
}

renderFeelingChoices();
applySettings(settings, { previous: settings, armMusic: true });

try {
  if (typeof BABYLON === "undefined") throw new Error("Babylon.js did not load");
  sceneApi = createLuckyScene(document.getElementById("renderCanvas"), {
    onCookiePick: crackNow,
    onJarPick: () => setJarOpen(true)
  });
  applySettings(settings, { previous: settings });
} catch (err) {
  console.error("3D init error:", err);
  sceneApi = sceneStub;
  announce("The 3D view did not start. The check-in still runs with the buttons.", true);
}

render();

const startupNotes = [];
if (bootedJar.notice === "restored" && bootedJar.notes.length) {
  const count = bootedJar.notes.length;
  startupNotes.push("Your jar kept " + count + (count === 1 ? " note" : " notes") + ". The prompts are waiting.");
}
if (bootedJar.notice === "damaged") {
  startupNotes.push("The saved jar was damaged, so it was cleared. Nothing else was changed.");
}
if (bootedSettings.notice === "damaged") {
  startupNotes.push("Saved settings were damaged, so the sliders were reset. " + LuckySettings.reasonMessage(bootedSettings.reason));
}
if (settings.musicOn) startupNotes.push("Music will start after your next click or key.");
if (startupNotes.length && !statusLive.classList.contains("is-alert")) announce(startupNotes.join(" "));

soundToggleBtn.addEventListener("click", () => {
  const previous = settings;
  const next = {
    version: 1,
    kind: "lucky-zip-settings",
    volume: settings.volume,
    sensitivity: settings.sensitivity,
    largeText: settings.largeText,
    reduceMotion: settings.reduceMotion,
    musicOn: !settings.musicOn
  };
  if (next.musicOn) {
    soundFX.setVolume(next.volume);
    soundFX.setEnabled(true);
  }
  commitSettings(next, previous);
  announce(next.musicOn ? "Music is on." : "Music is off.");
});

settingsBtn.addEventListener("click", () => {
  syncForm();
  settingsDialog.showModal();
});
document.getElementById("closeSettingsBtn").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("close", () => settingsBtn.focus());
document.getElementById("settingsForm").addEventListener("submit", (event) => event.preventDefault());

volumeSlider.addEventListener("input", () => {
  volumeReadout.textContent = volumeSlider.value + "%";
  commitSettings(settingsFromForm(), settings);
});
volumeSlider.addEventListener("change", () => {
  announce("Sound volume is " + volumeSlider.value + " percent.");
});
sensitivitySlider.addEventListener("input", () => {
  const value = (Number(sensitivitySlider.value) / 100).toFixed(2);
  sensitivityReadout.textContent = value + "×";
  commitSettings(settingsFromForm(), settings);
});
sensitivitySlider.addEventListener("change", () => {
  announce("Camera sensitivity is " + (Number(sensitivitySlider.value) / 100).toFixed(2) + ".");
});
largeTextInput.addEventListener("change", () => {
  commitSettings(settingsFromForm(), settings);
  announce(largeTextInput.checked ? "Larger text is on." : "Larger text is off.");
});
reduceMotionInput.addEventListener("change", () => {
  commitSettings(settingsFromForm(), settings);
  announce(reduceMotionInput.checked ? "Reduced motion is on." : "Reduced motion is off.");
});

document.getElementById("downloadProgressBtn").addEventListener("click", () => {
  download("lucky-zip-jar.json", jar.serialize());
  announce("Jar file downloaded.");
});
document.getElementById("loadProgressBtn").addEventListener("click", () => progressFileInput.click());
progressFileInput.addEventListener("change", () => {
  readChosenFile(progressFileInput, (text) => {
    const imported = jar.importText(text);
    if (!imported.ok) {
      announce(LuckyJar.reasonMessage(imported.reason), true);
      return;
    }
    updateJarUI();
    announce("Restored " + imported.notes.length + " notes into the jar. The prompts stay here.");
  });
});
document.getElementById("downloadSettingsBtn").addEventListener("click", () => {
  download("lucky-zip-settings.json", settingsStore.serialize(settings));
  announce("Settings file downloaded. It is separate from the jar.");
});
document.getElementById("loadSettingsBtn").addEventListener("click", () => settingsFileInput.click());
settingsFileInput.addEventListener("change", () => {
  readChosenFile(settingsFileInput, (text) => {
    const imported = settingsStore.importText(text);
    if (!imported.ok) {
      announce(LuckySettings.reasonMessage(imported.reason), true);
      return;
    }
    applySettings(imported.settings, { previous: settings, armMusic: imported.settings.musicOn });
    announce("Settings restored. Volume " + Math.round(imported.settings.volume * 100) + " percent, sensitivity " + imported.settings.sensitivity.toFixed(2) + ".");
  });
});

perfBtn.addEventListener("click", () => {
  perfDialog.showModal();
});
document.getElementById("closePerfBtn").addEventListener("click", () => perfDialog.close());
perfDialog.addEventListener("close", () => perfBtn.focus());
document.getElementById("runPerfBtn").addEventListener("click", () => {
  const button = document.getElementById("runPerfBtn");
  const output = document.getElementById("perfOutput");
  button.disabled = true;
  output.textContent = "Measuring the covered cookie, then the centered one.";
  Promise.resolve(sceneApi.measureInScene()).then((result) => {
    output.textContent = LuckyPerf.formatReport(result);
    button.disabled = false;
  }).catch((err) => {
    console.error(err);
    output.textContent = "The measurement could not finish.";
    button.disabled = false;
  });
});

document.getElementById("reshuffleBtn").addEventListener("click", reshuffle);
document.getElementById("backWordBtn").addEventListener("click", goBack);
document.getElementById("backCrackBtn").addEventListener("click", goBack);
crackBtn.addEventListener("click", crackNow);
spawnBubblesBtn.addEventListener("click", spawnBubbles);
leaveEarlyBtn.addEventListener("click", leaveEarly);
flipSlipBtn.addEventListener("click", flipSlip);
slipCard.addEventListener("click", flipSlip);
slipCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    flipSlip();
  }
});
saveJarBtn.addEventListener("click", saveNote);
document.getElementById("toggleJarBtn").addEventListener("click", () => {
  setJarOpen(jarDrawer.classList.contains("hidden"));
});
document.getElementById("closeJarBtn").addEventListener("click", () => setJarOpen(false));

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (event.key === "Escape") {
    if (settingsDialog.open || perfDialog.open) return;
    if (!jarDrawer.classList.contains("hidden")) setJarOpen(false);
    return;
  }
  if ((event.key === "c" || event.key === "C") && !event.metaKey && !event.ctrlKey && !event.altKey) {
    if (!stepCrack.classList.contains("hidden")) {
      event.preventDefault();
      crackNow();
    }
  }
});
