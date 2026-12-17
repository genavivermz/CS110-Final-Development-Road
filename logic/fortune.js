// The fortune branch. A feeling has nine notes. The word is only a scenic
// choice: its letters become digits, those digits collapse to one digit,
// and that digit opens one of the nine notes. This file does not save,
// draw the cookie, or know about settings.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckyFortune = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // Four words are drawn from four of these categories. The categories do
  // not change with the feeling. The feeling only chooses which note list
  // the finished digit reads from.
  const CATEGORIES = {
    shores: ["tide", "cove", "lake", "ripple", "harbor"],
    skies: ["cloud", "moon", "star", "dawn", "dusk"],
    groves: ["meadow", "fern", "moss", "pine", "willow"],
    lights: ["glow", "lantern", "candle", "ember", "spark"],
    stones: ["pebble", "quartz", "stone", "marble", "flint"],
    weather: ["mist", "rain", "dew", "breeze", "hush"]
  };

  function letterValue(letter) {
    const code = String(letter || "").toLowerCase().charCodeAt(0);
    if (code < 97 || code > 122) return 0;
    return code - 96;
  }

  function addDigits(value) {
    let sum = 0;
    let current = value;
    while (current > 0) {
      sum += current % 10;
      current = Math.floor(current / 10);
    }
    return sum;
  }

  // a = 1 … z = 26. Add the letters, then keep adding the digits of that
  // sum until one digit from 1 to 9 remains. That digit is the note number.
  function reduceWord(word) {
    const letters = [];
    let sum = 0;
    const text = String(word || "").toLowerCase();
    for (let i = 0; i < text.length; i++) {
      const value = letterValue(text.charAt(i));
      if (!value) continue;
      letters.push({ letter: text.charAt(i), value: value });
      sum += value;
    }
    const steps = [];
    let digit = sum;
    while (digit > 9) {
      digit = addDigits(digit);
      steps.push(digit);
    }
    return { word: text, letters: letters, sum: sum, steps: steps, digit: digit };
  }

  function pickNote(notes, digit) {
    if (!Array.isArray(notes) || notes.length !== 9) return null;
    if (digit < 1 || digit > 9 || digit !== Math.floor(digit)) return null;
    return { index: digit, note: notes[digit - 1] };
  }

  function condition(feeling, word) {
    const reduced = reduceWord(word);
    const parts = reduced.letters.map((item) => item.letter + item.value).join(" ");
    const folded = reduced.steps.length ? reduced.steps.join(" → ") : String(reduced.digit);
    return feeling + " + " + reduced.word + ": " + parts + " sums to " + reduced.sum + ", then " + folded + ". Note " + reduced.digit + " opens.";
  }

  function shuffle(items, rng) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  function keyFor(words) {
    return words.map((item) => item.word).sort().join("|");
  }

  // One word from each of four categories. Which four categories, and which
  // word inside each, is random. The feeling is not an input.
  function pickFour(previousKey, rng) {
    const names = shuffle(Object.keys(CATEGORIES), rng).slice(0, 4);
    const words = names.map((category) => {
      const bank = CATEGORIES[category];
      const index = Math.floor(rng() * bank.length);
      return { word: bank[index], category: category };
    });
    let key = keyFor(words);
    if (key === previousKey) {
      const last = words[3];
      const replacement = CATEGORIES[last.category].find((item) => item !== last.word);
      if (replacement) {
        words[3] = { word: replacement, category: last.category };
        key = keyFor(words);
      }
    }
    return { words: words, key: key, categories: names };
  }

  return {
    CATEGORIES: CATEGORIES,
    letterValue: letterValue,
    reduceWord: reduceWord,
    pickNote: pickNote,
    condition: condition,
    pickFour: pickFour
  };
});
