// Measures the old covered cookie against the layout that keeps it in view.
// The scene places bubbles from improvedLayout. This file does not know the story.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckyPerf = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STAGE = { width: 1200, height: 800 };
  const BOTTLENECK = "The note card covered the cracked cookie, and the bubbles sat on that card, so the grounding visual disappeared after one click.";

  function overlapArea(a, b) {
    const width = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
    const height = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    return width * height;
  }

  function coveredRatio(target, cover) {
    const area = target.w * target.h;
    if (!area) return 0;
    return overlapArea(target, cover) / area;
  }

  function hiddenCount(bubbles, cover) {
    return bubbles.filter((bubble) => coveredRatio(bubble, cover) > 0.35).length;
  }

  function baselineLayout() {
    const cookie = { x: 460, y: 260, w: 280, h: 280 };
    const note = { x: 210, y: 160, w: 780, h: 480 };
    const bubbles = [];
    const size = 96;
    for (let i = 0; i < 5; i++) {
      const spread = 14 + (i * 72) / 4;
      const top = 34 + (i % 2) * 10;
      bubbles.push({
        x: (spread / 100) * STAGE.width,
        y: (top / 100) * STAGE.height,
        w: size,
        h: size
      });
    }
    return { stage: STAGE, cookie: cookie, note: note, bubbles: bubbles };
  }

  function improvedLayout() {
    const cookie = { x: 410, y: 120, w: 380, h: 380 };
    const note = { x: 260, y: 650, w: 680, h: 120 };
    const bubbles = [];
    const size = 88;
    const centerX = cookie.x + cookie.w / 2;
    const centerY = cookie.y + cookie.h / 2;
    const radius = 210;
    for (let i = 0; i < 5; i++) {
      const degrees = -155 + (i * 130) / 4;
      const radians = degrees * Math.PI / 180;
      bubbles.push({
        x: centerX + Math.cos(radians) * radius - size / 2,
        y: centerY + Math.sin(radians) * radius - size / 2,
        w: size,
        h: size
      });
    }
    return { stage: STAGE, cookie: cookie, note: note, bubbles: bubbles };
  }

  function measure(layout) {
    return {
      cookieCovered: Math.round(coveredRatio(layout.cookie, layout.note) * 1000) / 1000,
      bubblesHidden: hiddenCount(layout.bubbles, layout.note),
      cookieArea: layout.cookie.w * layout.cookie.h
    };
  }

  function percent(ratio) {
    return Math.round(ratio * 1000) / 10 + "%";
  }

  function bench() {
    const before = baselineLayout();
    const after = improvedLayout();
    return {
      bottleneck: BOTTLENECK,
      stage: STAGE,
      baseline: measure(before),
      improved: measure(after)
    };
  }

  function formatReport(measurement) {
    const before = measurement.baseline;
    const after = measurement.improved;
    return [
      measurement.bottleneck,
      "Stage: " + measurement.stage.width + " by " + measurement.stage.height + ".",
      "Expected: the old card hides most of the cookie and covers bubbles.",
      "Observed: baseline cookie covered " + percent(before.cookieCovered) + ", improved cookie covered " + percent(after.cookieCovered) + ".",
      "Observed: baseline bubbles hidden " + before.bubblesHidden + ", improved bubbles hidden " + after.bubblesHidden + ".",
      "Observed: baseline cookie area " + before.cookieArea + ", improved cookie area " + after.cookieArea + "."
    ].join("\n");
  }

  return {
    STAGE: STAGE,
    BOTTLENECK: BOTTLENECK,
    baselineLayout: baselineLayout,
    improvedLayout: improvedLayout,
    bench: bench,
    formatReport: formatReport
  };
});
