import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mission = require("../logic/mission.js");
const fortune = require("../logic/fortune.js");
const feelings = require("../fortunes.js");
const perf = require("../logic/perf.js");
const settingsApi = require("../logic/settings.js");
const jarApi = require("../logic/jar.js");
const progress = require("../logic/progress.js");

const lines = [];
let failed = 0;

function show(value) {
  if (typeof value === "string") return value;
  return JSON.stringify(value);
}

function check(name, expected, observed) {
  const pass = Object.is(expected, observed) || JSON.stringify(expected) === JSON.stringify(observed);
  if (!pass) failed += 1;
  const row = [
    (pass ? "PASS" : "FAIL") + " " + name,
    "  expected: " + show(expected),
    "  observed: " + show(observed)
  ];
  lines.push(row.join("\n"));
  console.log(row.join("\n"));
}

function checkTrue(name, observed) {
  check(name, true, observed);
}

function memoryStorage(initial) {
  const map = new Map(Object.entries(initial || {}));
  return {
    getItem(key) { return map.has(key) ? map.get(key) : null; },
    setItem(key, value) { map.set(key, String(value)); },
    removeItem(key) { map.delete(key); }
  };
}

function rngFrom(seed) {
  let value = seed >>> 0;
  return function () {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function must(result) {
  if (!result.ok) throw new Error(result.reason || "step failed");
  return result.session;
}

const OPTIONS = [
  { word: "cloud", category: "skies" },
  { word: "meadow", category: "groves" },
  { word: "moon", category: "skies" },
  { word: "star", category: "skies" }
];

function openNote(word) {
  const reduced = fortune.reduceWord(word);
  const picked = fortune.pickNote(feelings.feelings.overwhelmed.notes, reduced.digit);
  let current = must(progress.beginFeeling(progress.createSession(), "overwhelmed", {
    wordOptions: OPTIONS,
    previousWordKey: "cloud|meadow|moon|star"
  }));
  current = must(progress.apply(current, {
    type: "choose_word",
    word: word,
    digit: reduced.digit,
    noteIndex: picked.index
  }));
  current = must(progress.apply(current, { type: "crack" }, {
    draw: {
      feeling: "overwhelmed",
      word: word,
      digit: reduced.digit,
      noteIndex: picked.index,
      note: picked.note,
      grounding: feelings.feelings.overwhelmed.grounding[reduced.digit - 1],
      date: "12/16/2026"
    }
  }));
  return current;
}

function channel(hex, index) {
  const value = parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrast(a, b) {
  const lumA = 0.2126 * channel(a, 0) + 0.7152 * channel(a, 1) + 0.0722 * channel(a, 2);
  const lumB = 0.2126 * channel(b, 0) + 0.7152 * channel(b, 1) + 0.0722 * channel(b, 2);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

const fresh = progress.createSession();
const illegalCrack = progress.apply(fresh, { type: "crack" });
check("crack before a word is rejected", false, illegalCrack.ok);
check("rejected crack keeps the same session", fresh, illegalCrack.session);
check("rejected crack stays on the prompts", "arrived", fresh.mission.phase);

const beforePop = mission.createState();
const poppedTooSoon = mission.reduce(beforePop, { type: "pop" });
check("pop before the reset is rejected", false, poppedTooSoon.ok);
check("rejected pop returns the same state object", beforePop, poppedTooSoon.state);

check("a is 1", 1, fortune.letterValue("a"));
check("z is 26", 26, fortune.letterValue("z"));

const cloud = fortune.reduceWord("cloud");
const meadow = fortune.reduceWord("meadow");
check("cloud reduces to note 1", 1, cloud.digit);
check("meadow reduces to note 7", 7, meadow.digit);
check("cloud letter sum is 55", 55, cloud.sum);
check("meadow letter sum is 61", 61, meadow.sum);

const overwhelmedNotes = feelings.feelings.overwhelmed.notes;
const cloudNote = fortune.pickNote(overwhelmedNotes, cloud.digit);
const meadowNote = fortune.pickNote(overwhelmedNotes, meadow.digit);
check("digit 1 opens the first overwhelmed note", overwhelmedNotes[0], cloudNote.note);
check("digit 7 opens the seventh overwhelmed note", overwhelmedNotes[6], meadowNote.note);
checkTrue("two digits open two different notes", cloudNote.note !== meadowNote.note);
check("same word, different feeling, different note", true, fortune.pickNote(feelings.feelings.stuck.notes, 7).note !== meadowNote.note);

const cloudCondition = fortune.condition("overwhelmed", "cloud");
const meadowCondition = fortune.condition("overwhelmed", "meadow");
checkTrue("cloud condition names note 1", cloudCondition.includes("Note 1 opens."));
checkTrue("meadow condition names note 7", meadowCondition.includes("Note 7 opens."));
checkTrue("the two conditions are different", cloudCondition !== meadowCondition);

const openedMeadow = openNote("meadow");
check("choosing meadow moves to the open cookie", "cookie_cracked", openedMeadow.mission.phase);
check("the mission stores meadow's digit", 7, openedMeadow.mission.digit);
check("the opened note is overwhelmed note 7", meadowNote.note, openedMeadow.draw.note);

const openedCloud = openNote("cloud");
check("choosing cloud stores digit 1", 1, openedCloud.mission.digit);
check("the opened note is overwhelmed note 1", cloudNote.note, openedCloud.draw.note);
checkTrue("the two open notes are different outcomes", openedCloud.draw.note !== openedMeadow.draw.note);

const mismatched = progress.apply(must(progress.beginFeeling(progress.createSession(), "overwhelmed", {
  wordOptions: OPTIONS,
  previousWordKey: "k"
})), { type: "choose_word", word: "meadow", digit: 7, noteIndex: 3 });
check("a digit that does not match its note is rejected", "digit_mismatch", mismatched.reason);

Object.keys(feelings.feelings).forEach((name) => {
  check(name + " has 9 notes", 9, feelings.feelings[name].notes.length);
  check(name + " has 9 grounding lines", 9, feelings.feelings[name].grounding.length);
});

const firstDraw = fortune.pickFour("", rngFrom(2));
const secondDraw = fortune.pickFour(firstDraw.key, rngFrom(2));
check("a draw has 4 words", 4, firstDraw.words.length);
check("a draw uses 4 categories", 4, new Set(firstDraw.words.map((item) => item.category)).size);
check("an immediate repeat draw is avoided", true, firstDraw.key !== secondDraw.key);
checkTrue("the word draw does not take a feeling", fortune.pickFour.length === 2);

const wordStep = must(progress.beginFeeling(progress.createSession(), "restless", {
  wordOptions: OPTIONS,
  previousWordKey: "k"
}));
check("back from the words returns to the prompts", "arrived", must(progress.apply(wordStep, { type: "restart" })).mission.phase);

let bubbles = must(progress.apply(openedMeadow, { type: "begin_ritual" }));
check("the reset asks for 5 bubbles", 5, bubbles.mission.needed);
for (let i = 0; i < 5; i++) bubbles = must(progress.apply(bubbles, { type: "pop" }));
check("finishing the bubbles stays on the note", "in_ritual", bubbles.mission.phase);
check("all 5 bubbles are popped", 5, bubbles.mission.popped);
check("the guide does not name a route", "The reset is complete.", mission.ritualGuide(bubbles.mission));

const carried = must(progress.apply(openedCloud, { type: "carry" }));
check("carry returns to the prompts", "arrived", carried.mission.phase);
check("carry clears the note from the screen", null, carried.draw);

const sampleNotes = [
  {
    feeling: "overwhelmed",
    word: "meadow",
    digit: 7,
    note: meadowNote.note,
    grounding: feelings.feelings.overwhelmed.grounding[6],
    date: "12/16/2026"
  },
  {
    feeling: "overwhelmed",
    word: "cloud",
    digit: 1,
    note: cloudNote.note,
    grounding: feelings.feelings.overwhelmed.grounding[0],
    date: "12/16/2026"
  }
];

const shared = memoryStorage();
const firstJar = jarApi.createJar(shared);
firstJar.add(sampleNotes[0]);
firstJar.add(sampleNotes[1]);
const reopened = jarApi.createJar(shared);
const restored = jarApi.boot(reopened);
check("reopen restores the jar", "restored", restored.notice);
check("reopen keeps both notes", 2, restored.notes.length);
check("the newest note is first", "cloud", restored.notes[0].word);
check("the restored note is still note 7 for meadow", meadowNote.note, restored.notes[1].note);

const beforeImport = reopened.read().length;
const brokenImport = reopened.importText("{");
check("a damaged jar file is rejected", false, brokenImport.ok);
check("damaged jar reason", "not_json", brokenImport.reason);
check("damaged jar message", jarApi.REASONS.not_json, jarApi.reasonMessage(brokenImport.reason));
check("a damaged file does not replace the jar", beforeImport, reopened.read().length);

const settingsFile = JSON.stringify(settingsApi.defaults(false));
const wrongKind = reopened.importText(settingsFile);
check("a settings file is not accepted as a jar", "wrong_kind", wrongKind.reason);
check("the jar is unchanged after the wrong file", 2, reopened.read().length);

const damagedBootStorage = memoryStorage({ [jarApi.KEY]: "{" });
const damagedBoot = jarApi.boot(jarApi.createJar(damagedBootStorage));
check("a damaged stored jar is cleared safely", "damaged", damagedBoot.notice);
check("the cleared jar has no notes", 0, damagedBoot.notes.length);
check("the replacement jar is valid", true, jarApi.createJar(damagedBootStorage).load().ok);

const jarRecord = JSON.parse(firstJar.serialize());
check("jar file kind", "lucky-zip-jar", jarRecord.kind);
check("jar file has no volume setting", undefined, jarRecord.volume);

const settingsStorage = memoryStorage();
const settingsStore = settingsApi.createSettingsStore(settingsStorage);
const custom = settingsApi.defaults(false);
custom.volume = 0.25;
custom.sensitivity = 1.6;
custom.largeText = true;
check("saving settings succeeds", true, settingsStore.save(custom).ok);
const settingsAgain = settingsApi.createSettingsStore(settingsStorage).load();
check("reopen restores volume", 0.25, settingsAgain.settings.volume);
check("reopen restores sensitivity", 1.6, settingsAgain.settings.sensitivity);
check("reopen restores larger text", true, settingsAgain.settings.largeText);

const rejectedVolume = settingsStore.save(Object.assign({}, custom, { volume: 1.5 }));
check("volume above 1 is rejected", "bad_volume", rejectedVolume.reason);
check("rejected volume keeps 0.25", 0.25, settingsStore.load().settings.volume);
const rejectedSensitivity = settingsStore.save(Object.assign({}, custom, { sensitivity: 9 }));
check("sensitivity above 2 is rejected", "bad_sensitivity", rejectedSensitivity.reason);
check("rejected sensitivity keeps 1.6", 1.6, settingsStore.load().settings.sensitivity);

const jarBeside = jarApi.createJar(settingsStorage);
jarBeside.add(sampleNotes[0]);
check("saving a note does not erase volume", 0.25, settingsApi.createSettingsStore(settingsStorage).load().settings.volume);
jarBeside.write([]);
check("replacing the jar still keeps volume", 0.25, settingsApi.createSettingsStore(settingsStorage).load().settings.volume);

const badSettings = settingsStore.importText(JSON.stringify(Object.assign({}, custom, { volume: 4 })));
check("a settings file with volume 4 is rejected", "bad_volume", badSettings.reason);
check("volume 4 does not change the saved volume", 0.25, settingsStore.load().settings.volume);
check("volume error message", settingsApi.REASONS.bad_volume, settingsApi.reasonMessage("bad_volume"));

const freshSettings = settingsApi.boot(settingsApi.createSettingsStore(memoryStorage()), true);
check("a new browser can follow reduced-motion by default", true, freshSettings.settings.reduceMotion);
const savedMotion = settingsApi.createSettingsStore(memoryStorage());
savedMotion.save(Object.assign(settingsApi.defaults(false), { reduceMotion: false }));
check("a saved motion choice wins over the system preference", false, settingsApi.boot(savedMotion, true).settings.reduceMotion);

const measurement = perf.bench();
checkTrue("the old card covers more than half the cookie", measurement.baseline.cookieCovered > 0.5);
check("the centered cookie is not covered", 0, measurement.improved.cookieCovered);
checkTrue("the old layout hides at least 3 bubbles", measurement.baseline.bubblesHidden >= 3);
check("the ring hides no bubbles", 0, measurement.improved.bubblesHidden);
checkTrue("the centered cookie is larger", measurement.improved.cookieArea > measurement.baseline.cookieArea);
check("bottleneck description", perf.BOTTLENECK, measurement.bottleneck);
checkTrue("performance report states expected and observed", perf.formatReport(measurement).includes("Expected:") && perf.formatReport(measurement).includes("Observed:"));
const ring = perf.improvedLayout();
checkTrue("ring bubbles stay on the stage", ring.bubbles.every((bubble) => bubble.x >= 0 && bubble.y >= 0 && bubble.x + bubble.w <= ring.stage.width && bubble.y + bubble.h <= ring.stage.height));

const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const sceneSrc = fs.readFileSync(path.join(root, "scene.js"), "utf8");
const appSrc = fs.readFileSync(path.join(root, "app.js"), "utf8");
const missionSrc = fs.readFileSync(path.join(root, "logic/mission.js"), "utf8");
const settingsSrc = fs.readFileSync(path.join(root, "logic/settings.js"), "utf8");
const fortunesSrc = fs.readFileSync(path.join(root, "fortunes.js"), "utf8");
const fortuneSrc = fs.readFileSync(path.join(root, "logic/fortune.js"), "utf8");
const progressSrc = fs.readFileSync(path.join(root, "logic/progress.js"), "utf8");
const ink = css.match(/--ink:\s*(#[0-9a-fA-F]{6})/)[1];
const muted = css.match(/--muted:\s*(#[0-9a-fA-F]{6})/)[1];
const bg = css.match(/--bg:\s*(#[0-9a-fA-F]{6})/)[1];
const inkContrast = contrast(ink, bg);
const mutedContrast = contrast(muted, bg);
checkTrue("ink on the page background is at least 4.5 to 1 (observed " + inkContrast.toFixed(2) + ")", inkContrast >= 4.5);
checkTrue("muted text on the page background is at least 4.5 to 1 (observed " + mutedContrast.toFixed(2) + ")", mutedContrast >= 4.5);
checkTrue("styles include a visible keyboard focus ring", css.includes(":focus-visible"));
checkTrue("styles include larger text", css.includes("body.large-text"));
checkTrue("styles include reduced motion", css.includes("body.reduce-motion"));
checkTrue("text is set in Arial", css.includes("Arial"));
checkTrue("sparkles sit in the background", css.includes("magic-field"));

[
  "crackBtn",
  "leaveEarlyBtn",
  "spawnBubblesBtn",
  "flipSlipBtn",
  "saveJarBtn",
  "volumeSlider",
  "sensitivitySlider",
  "largeTextInput",
  "reduceMotionInput",
  "downloadProgressBtn",
  "loadProgressBtn",
  "downloadSettingsBtn",
  "loadSettingsBtn",
  "runPerfBtn",
  "backWordBtn"
].forEach((id) => checkTrue("page includes #" + id, html.includes('id="' + id + '"')));
checkTrue("page announces status changes", html.includes('aria-live="polite"'));
checkTrue("the word prompt asks which word calls to you", html.includes("which word calls to you?"));
checkTrue("the grounding button is named", html.includes("try grounding exercise"));
checkTrue("run guide names the test command", readme.includes("node tests/run-tests.mjs"));
checkTrue("scene keeps the crack close to center", sceneSrc.includes("CRACK_SPLIT = 0.48"));
checkTrue("scene measures the cookie layout", sceneSrc.includes("LuckyPerf.bench"));
checkTrue("scene exposes camera sensitivity", sceneSrc.includes("setCameraSensitivity"));
checkTrue("particle system stays off until the first burst", (sceneSrc.match(/particleSystem\.start\(\)/g) || []).length === 1);
checkTrue("app applies volume", appSrc.includes("setVolume"));
checkTrue("try another returns to the prompts without saving", appSrc.includes("✨ try another") && appSrc.includes('type: "carry"') && !appSrc.includes("rememberNote();\n  const next"));
checkTrue("app reads the word into a digit", appSrc.includes("reduceWord"));
checkTrue("app can import a jar file", appSrc.includes("importText"));
checkTrue("app always starts a fresh visit", appSrc.includes("LuckyProgress.createSession()"));
checkTrue("mission module does not touch storage", !missionSrc.includes("localStorage"));
checkTrue("mission module does not turn letters into digits", !missionSrc.includes("charCodeAt"));
checkTrue("mission module does not know about sensitivity", !missionSrc.includes("sensitivity"));
checkTrue("screen steps do not write a save file", !progressSrc.includes("localStorage"));
checkTrue("settings module does not know the fortune digit", !settingsSrc.includes("reduceWord"));
checkTrue("fortune math does not touch storage", !fortuneSrc.includes("localStorage"));
checkTrue("scenic categories are not stored on the feelings", !fortunesSrc.includes("shores"));
checkTrue("fortune data does not touch storage", !fortunesSrc.includes("localStorage"));
check("jar and settings use different storage keys", true, jarApi.KEY !== settingsApi.KEY);

const evidenceDir = path.join(root, "evidence");
fs.mkdirSync(evidenceDir, { recursive: true });
["sample-harbor.json", "sample-threshold.json", "damaged-progress.json"].forEach((name) => {
  const target = path.join(evidenceDir, name);
  if (fs.existsSync(target)) fs.unlinkSync(target);
});
fs.writeFileSync(path.join(evidenceDir, "sample-jar.json"), firstJar.serialize());
fs.writeFileSync(path.join(evidenceDir, "damaged-jar.json"), "{\n");
fs.writeFileSync(path.join(evidenceDir, "sample-settings.json"), settingsStore.serialize(settingsStore.load().settings));
fs.writeFileSync(path.join(evidenceDir, "damaged-settings.json"), JSON.stringify({
  version: 1,
  kind: "lucky-zip-settings",
  volume: 4,
  sensitivity: 1,
  largeText: false,
  reduceMotion: false,
  musicOn: false
}, null, 2));
fs.writeFileSync(path.join(evidenceDir, "performance.json"), JSON.stringify(measurement, null, 2));
fs.writeFileSync(path.join(evidenceDir, "sample-cloud-note.txt"), cloudCondition + "\n" + cloudNote.note + "\n");
fs.writeFileSync(path.join(evidenceDir, "sample-meadow-note.txt"), meadowCondition + "\n" + meadowNote.note + "\n");

const summary = failed === 0
  ? "All " + lines.length + " checks passed."
  : failed + " of " + lines.length + " checks failed.";
const report = [
  "lucky.zip expected versus observed",
  summary,
  "",
  "Fortune branch: cloud → digit " + cloud.digit + " → " + cloudNote.note,
  "Fortune branch: meadow → digit " + meadow.digit + " → " + meadowNote.note,
  "Cookie coverage baseline: " + measurement.baseline.cookieCovered,
  "Cookie coverage improved: " + measurement.improved.cookieCovered,
  "Bubbles hidden baseline: " + measurement.baseline.bubblesHidden,
  "Bubbles hidden improved: " + measurement.improved.bubblesHidden,
  "Contrast ink/background: " + inkContrast.toFixed(2) + ":1",
  "Contrast muted/background: " + mutedContrast.toFixed(2) + ":1",
  "",
  lines.join("\n\n")
].join("\n");
fs.writeFileSync(path.join(evidenceDir, "test-results.txt"), report);
console.log("\n" + summary);
if (failed > 0) process.exit(1);
