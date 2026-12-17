// Music and soft effects. Volume is a setting, not part of the ritual save.
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.volume = 1;
    this.ambientInterval = null;
    this.armListener = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (!this.master) {
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.master && this.ctx) {
      this.master.gain.setValueAtTime(volume, this.ctx.currentTime);
    }
  }

  cancelArm() {
    if (!this.armListener) return;
    window.removeEventListener("pointerdown", this.armListener);
    window.removeEventListener("keydown", this.armListener);
    this.armListener = null;
  }

  arm() {
    this.enabled = true;
    this.cancelArm();
    const start = () => {
      this.cancelArm();
      if (!this.enabled) return;
      this.init();
      this.startAmbient();
    };
    this.armListener = start;
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
  }

  setEnabled(on) {
    if (on) {
      this.enabled = true;
      this.cancelArm();
      this.init();
      this.startAmbient();
      return;
    }
    this.enabled = false;
    this.cancelArm();
    this.stopAmbient();
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) this.playChime(523.25, 0.8);
    return this.enabled;
  }

  startAmbient() {
    if (this.ambientInterval) return;
    const progression = [
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66]
    ];
    const arpeggio = [0, 1, 2, 1];
    let beat = 0;
    this.ambientInterval = setInterval(() => {
      if (!this.enabled) return;
      const phraseBeat = beat % (progression.length * arpeggio.length);
      const chord = progression[Math.floor(phraseBeat / arpeggio.length)];
      this.playMusicNote(chord[arpeggio[phraseBeat % arpeggio.length]], 1.35, 0.012);
      if (phraseBeat % arpeggio.length === 0) {
        this.playMusicNote(chord[0] / 2, 2.8, 0.0045);
      }
      beat += 1;
    }, 850);
  }

  stopAmbient() {
    clearInterval(this.ambientInterval);
    this.ambientInterval = null;
  }

  playChime(freq = 587.33, duration = 1.2, volume = 0.05) {
    if (!this.enabled || this.volume <= 0) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, this.ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playMusicNote(freq, duration, volume) {
    if (!this.enabled || this.volume <= 0) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, now);
    filter.Q.setValueAtTime(0.55, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration);
  }

  playSparkle() {
    if (!this.enabled) return;
    [659.25, 783.99, 1046.5].forEach((freq, index) => {
      setTimeout(() => this.playChime(freq, 0.9, 0.04), index * 90);
    });
  }

  playCookieCrack() {
    if (!this.enabled || this.volume <= 0) return;
    this.init();
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.18);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.035));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 1.4;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.18);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start();
  }
}

const soundFX = new SoundEngine();
