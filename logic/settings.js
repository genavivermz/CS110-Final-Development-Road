// Volume, camera sensitivity, text size, and motion. Stored apart from the ritual.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LuckySettings = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const KEY = "lucky_zip_settings_v1";

  const REASONS = {
    not_json: "That file is not valid JSON. Settings were not changed.",
    not_an_object: "That file does not contain settings. Settings were not changed.",
    wrong_kind: "That file is not a lucky.zip settings file. Settings were not changed.",
    bad_version: "That settings version is not supported. Settings were not changed.",
    bad_volume: "Volume must be a number from 0 to 1. Settings were not changed.",
    bad_sensitivity: "Sensitivity must be a number from 0.4 to 2. Settings were not changed.",
    bad_flag: "A settings toggle was not true or false. Settings were not changed.",
    storage_failed: "The browser could not store settings. The sliders were not saved."
  };

  function defaults(reduceMotion) {
    return {
      version: 1,
      kind: "lucky-zip-settings",
      volume: 1,
      sensitivity: 1,
      largeText: false,
      reduceMotion: !!reduceMotion,
      musicOn: false
    };
  }

  function reasonMessage(code) {
    return REASONS[code] || "Settings could not be read. Settings were not changed.";
  }

  function flag(value) {
    return typeof value === "boolean";
  }

  function parse(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      return { ok: false, reason: "not_json" };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, reason: "not_an_object" };
    }
    if (data.kind !== "lucky-zip-settings") return { ok: false, reason: "wrong_kind" };
    if (data.version !== 1) return { ok: false, reason: "bad_version" };
    if (typeof data.volume !== "number" || !Number.isFinite(data.volume) || data.volume < 0 || data.volume > 1) {
      return { ok: false, reason: "bad_volume" };
    }
    if (typeof data.sensitivity !== "number" || !Number.isFinite(data.sensitivity) || data.sensitivity < 0.4 || data.sensitivity > 2) {
      return { ok: false, reason: "bad_sensitivity" };
    }
    if (!flag(data.largeText) || !flag(data.reduceMotion) || !flag(data.musicOn)) {
      return { ok: false, reason: "bad_flag" };
    }
    return {
      ok: true,
      reason: "",
      settings: {
        version: 1,
        kind: "lucky-zip-settings",
        volume: data.volume,
        sensitivity: data.sensitivity,
        largeText: data.largeText,
        reduceMotion: data.reduceMotion,
        musicOn: data.musicOn
      }
    };
  }

  function createSettingsStore(storage) {
    function load() {
      const raw = storage.getItem(KEY);
      if (raw == null || raw === "") return { ok: true, fresh: true, settings: null };
      const parsed = parse(raw);
      if (!parsed.ok) return { ok: false, reason: parsed.reason, settings: null };
      return { ok: true, fresh: false, settings: parsed.settings };
    }

    function save(settings) {
      const parsed = parse(JSON.stringify(settings));
      if (!parsed.ok) return { ok: false, reason: parsed.reason };
      try {
        storage.setItem(KEY, JSON.stringify(parsed.settings));
      } catch (err) {
        return { ok: false, reason: "storage_failed" };
      }
      return { ok: true, settings: parsed.settings };
    }

    function importText(text) {
      const parsed = parse(text);
      if (!parsed.ok) return parsed;
      const written = save(parsed.settings);
      if (!written.ok) return written;
      return { ok: true, reason: "", settings: written.settings };
    }

    return {
      KEY: KEY,
      load: load,
      save: save,
      importText: importText,
      serialize: function (settings) {
        return JSON.stringify(parse(JSON.stringify(settings)).settings, null, 2);
      }
    };
  }

  function boot(store, reduceMotion) {
    const loaded = store.load();
    if (loaded.ok && loaded.settings) {
      return { settings: loaded.settings, notice: "restored", reason: "" };
    }
    const settings = defaults(reduceMotion);
    if (!loaded.ok) {
      store.save(settings);
      return { settings: settings, notice: "damaged", reason: loaded.reason };
    }
    return { settings: settings, notice: "fresh", reason: "" };
  }

  return {
    KEY: KEY,
    REASONS: REASONS,
    defaults: defaults,
    parse: parse,
    reasonMessage: reasonMessage,
    createSettingsStore: createSettingsStore,
    boot: boot
  };
});
