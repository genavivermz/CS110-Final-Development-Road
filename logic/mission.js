// Check-in steps only. The note branch lives in logic/fortune.js.
// This file does not save, play sound, or turn letters into digits.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckyMission = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const PHASES = ["arrived", "checked_in", "word_chosen", "cookie_cracked", "in_ritual"];

  function createState() {
    return {
      phase: "arrived",
      feeling: null,
      word: null,
      digit: 0,
      noteIndex: 0,
      popped: 0,
      needed: 5
    };
  }

  function illegal(state, reason) {
    return { ok: false, reason: reason, state: state };
  }

  function legal(state) {
    return { ok: true, reason: "", state: state };
  }

  function text(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function sameNoteFields(state, extra) {
    return {
      phase: extra.phase,
      feeling: state.feeling,
      word: state.word,
      digit: state.digit,
      noteIndex: state.noteIndex,
      popped: extra.popped,
      needed: state.needed
    };
  }

  function reduce(state, event) {
    if (!event || typeof event.type !== "string") return illegal(state, "bad_event");

    if (event.type === "choose_feeling") {
      if (state.phase !== "arrived") return illegal(state, "illegal_transition");
      if (!text(event.feeling)) return illegal(state, "bad_feeling");
      return legal({
        phase: "checked_in",
        feeling: event.feeling,
        word: null,
        digit: 0,
        noteIndex: 0,
        popped: 0,
        needed: 5
      });
    }

    if (event.type === "choose_word") {
      if (state.phase !== "checked_in") return illegal(state, "illegal_transition");
      if (!text(event.word)) return illegal(state, "bad_word");
      const digit = event.digit;
      if (digit < 1 || digit > 9 || digit !== Math.floor(digit)) return illegal(state, "bad_digit");
      if (event.noteIndex !== digit) return illegal(state, "digit_mismatch");
      return legal({
        phase: "word_chosen",
        feeling: state.feeling,
        word: event.word,
        digit: digit,
        noteIndex: digit,
        popped: 0,
        needed: 5
      });
    }

    if (event.type === "crack") {
      if (state.phase !== "word_chosen") return illegal(state, "illegal_transition");
      return legal(sameNoteFields(state, { phase: "cookie_cracked", popped: 0 }));
    }

    if (event.type === "begin_ritual") {
      if (state.phase !== "cookie_cracked") return illegal(state, "illegal_transition");
      return legal(sameNoteFields(state, { phase: "in_ritual", popped: 0 }));
    }

    if (event.type === "pop") {
      if (state.phase !== "in_ritual") return illegal(state, "illegal_transition");
      if (state.popped >= state.needed) return illegal(state, "illegal_transition");
      return legal(sameNoteFields(state, { phase: "in_ritual", popped: state.popped + 1 }));
    }

    if (event.type === "carry") {
      if (state.phase !== "cookie_cracked" && state.phase !== "in_ritual") {
        return illegal(state, "illegal_transition");
      }
      return legal(createState());
    }

    if (event.type === "restart") {
      if (state.phase !== "checked_in" && state.phase !== "word_chosen") {
        return illegal(state, "illegal_transition");
      }
      return legal(createState());
    }

    return illegal(state, "bad_event");
  }

  function ritualGuide(state) {
    if (!state) return "";
    if (state.phase === "cookie_cracked") return "The bubbles stay around the cookie.";
    if (state.phase === "in_ritual" && state.popped >= state.needed) return "The reset is complete.";
    if (state.phase === "in_ritual") return state.popped + " of " + state.needed + " popped.";
    return "";
  }

  return {
    PHASES: PHASES,
    createState: createState,
    reduce: reduce,
    ritualGuide: ritualGuide
  };
});
