// In-memory check-in. The notes that survive a reload live in logic/jar.js.
(function (root, factory) {
  const api = typeof module === "object" && module.exports
    ? factory(require("./mission.js"))
    : factory(root.LuckyMission);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckyProgress = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (mission) {
  function createSession() {
    return {
      mission: mission.createState(),
      draw: null,
      wordOptions: null,
      previousWordKey: ""
    };
  }

  function copyDraw(draw) {
    if (draw == null) return null;
    return {
      feeling: draw.feeling,
      word: draw.word,
      digit: draw.digit,
      noteIndex: draw.noteIndex,
      note: draw.note,
      grounding: draw.grounding,
      date: draw.date
    };
  }

  function wordChoices(options) {
    if (!options) return null;
    return options.map((item) => ({ word: item.word, category: item.category || "" }));
  }

  function validDraw(draw) {
    if (!draw || typeof draw !== "object") return false;
    if (typeof draw.feeling !== "string" || typeof draw.word !== "string") return false;
    if (typeof draw.note !== "string" || !draw.note) return false;
    if (typeof draw.grounding !== "string" || !draw.grounding) return false;
    if (typeof draw.date !== "string") return false;
    return draw.digit >= 1 && draw.digit <= 9 && draw.noteIndex === draw.digit;
  }

  function apply(session, event, extras) {
    extras = extras || {};
    if (event && event.type === "choose_word") {
      const options = session.wordOptions || [];
      if (!options.some((item) => item.word === event.word)) {
        return { ok: false, reason: "word_not_in_draw", session: session };
      }
    }
    if (event && event.type === "choose_feeling") {
      if (!Array.isArray(extras.wordOptions) || extras.wordOptions.length !== 4) {
        return { ok: false, reason: "bad_words", session: session };
      }
    }
    if (event && event.type === "crack" && !validDraw(extras.draw)) {
      return { ok: false, reason: "bad_draw", session: session };
    }

    const reduced = mission.reduce(session.mission, event);
    if (!reduced.ok) return { ok: false, reason: reduced.reason, session: session };

    const next = {
      mission: reduced.state,
      draw: copyDraw(session.draw),
      wordOptions: wordChoices(session.wordOptions),
      previousWordKey: session.previousWordKey || ""
    };

    if (event.type === "choose_feeling") {
      next.wordOptions = wordChoices(extras.wordOptions);
      next.previousWordKey = extras.previousWordKey || "";
      next.draw = null;
    }
    if (event.type === "crack") next.draw = copyDraw(extras.draw);
    if (event.type === "restart" || event.type === "carry") {
      next.draw = null;
      next.wordOptions = null;
      next.previousWordKey = "";
    }
    return { ok: true, reason: "", session: next };
  }

  function beginFeeling(session, feeling, extras) {
    return apply(session, { type: "choose_feeling", feeling: feeling }, extras);
  }

  return {
    createSession: createSession,
    apply: apply,
    beginFeeling: beginFeeling
  };
});
