// Saved fortune notes. This is the progress that survives a reload.
// Settings use a different key. A damaged file does not replace the jar.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckyJar = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const KEY = "lucky_zip_jar_v1";
  const KIND = "lucky-zip-jar";

  const REASONS = {
    not_json: "That file is not valid JSON. Nothing was changed.",
    not_an_object: "That file does not contain a save object. Nothing was changed.",
    wrong_kind: "That file is not a lucky.zip jar. Nothing was changed.",
    bad_version: "That save version is not supported. Nothing was changed.",
    bad_notes: "That jar file is missing its notes. Nothing was changed.",
    storage_failed: "The browser could not store the jar. The notes on screen were kept."
  };

  function reasonMessage(code) {
    return REASONS[code] || "The jar could not be read. Nothing was changed.";
  }

  function shortText(value, max) {
    return typeof value === "string" && value.length > 0 && value.length <= max;
  }

  function cleanNote(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    if (!shortText(item.feeling, 80) || !shortText(item.word, 40)) return null;
    if (!shortText(item.note, 500) || !shortText(item.grounding, 500)) return null;
    if (typeof item.date !== "string" || item.date.length > 40) return null;
    if (item.digit < 1 || item.digit > 9 || item.digit !== Math.floor(item.digit)) return null;
    return {
      feeling: item.feeling,
      word: item.word,
      digit: item.digit,
      note: item.note,
      grounding: item.grounding,
      date: item.date
    };
  }

  function parse(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      return { ok: false, reason: "not_json" };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) return { ok: false, reason: "not_an_object" };
    if (data.kind !== KIND) return { ok: false, reason: "wrong_kind" };
    if (data.version !== 1) return { ok: false, reason: "bad_version" };
    if (!Array.isArray(data.notes)) return { ok: false, reason: "bad_notes" };
    const notes = [];
    for (let i = 0; i < data.notes.length; i++) {
      const note = cleanNote(data.notes[i]);
      if (!note) return { ok: false, reason: "bad_notes" };
      notes.push(note);
    }
    return { ok: true, reason: "", notes: notes };
  }

  function toRecord(notes) {
    return { version: 1, kind: KIND, notes: notes };
  }

  function createJar(storage) {
    function load() {
      const raw = storage.getItem(KEY);
      if (raw == null || raw === "") return { ok: true, fresh: true, notes: [] };
      const parsed = parse(raw);
      if (!parsed.ok) return { ok: false, reason: parsed.reason, notes: [] };
      return { ok: true, fresh: false, notes: parsed.notes };
    }

    function write(notes) {
      try {
        storage.setItem(KEY, JSON.stringify(toRecord(notes)));
      } catch (err) {
        return { ok: false, reason: "storage_failed" };
      }
      return { ok: true, notes: notes };
    }

    function read() {
      const loaded = load();
      return loaded.ok ? loaded.notes : [];
    }

    function add(entry) {
      const notes = read();
      const note = cleanNote(entry);
      if (!note) return notes;
      const exists = notes.some((item) => item.feeling === note.feeling && item.word === note.word && item.note === note.note);
      if (!exists) notes.unshift(note);
      write(notes);
      return notes;
    }

    function importText(text) {
      const parsed = parse(text);
      if (!parsed.ok) return parsed;
      const written = write(parsed.notes);
      if (!written.ok) return written;
      return { ok: true, reason: "", notes: parsed.notes };
    }

    function serialize() {
      return JSON.stringify(toRecord(read()), null, 2);
    }

    return {
      KEY: KEY,
      load: load,
      read: read,
      add: add,
      write: write,
      importText: importText,
      serialize: serialize
    };
  }

  function boot(jar) {
    const loaded = jar.load();
    if (!loaded.ok) {
      jar.write([]);
      return { notes: [], notice: "damaged", reason: loaded.reason };
    }
    if (loaded.fresh) return { notes: [], notice: "fresh", reason: "" };
    return { notes: loaded.notes, notice: "restored", reason: "" };
  }

  return {
    KEY: KEY,
    KIND: KIND,
    REASONS: REASONS,
    reasonMessage: reasonMessage,
    parse: parse,
    createJar: createJar,
    boot: boot
  };
});
