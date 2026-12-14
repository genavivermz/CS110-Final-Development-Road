class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientInterval = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.startAmbient();
      this.playChime(523.25, 0.8);
    } else {
      this.stopAmbient();
    }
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
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, this.ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playMusicNote(freq, duration, volume) {
    if (!this.enabled) return;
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
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playSparkle() {
    if (!this.enabled) return;
    [659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playChime(f, 0.9, 0.04), idx * 90);
    });
  }

  playCookieCrack() {
    if (!this.enabled) return;
    this.init();
    // Crisp filtered noise burst for cookie snap
    const bufferSize = this.ctx.sampleRate * 0.18;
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
    gain.connect(this.ctx.destination);
    noise.start();
  }
}

const soundFX = new SoundEngine();
