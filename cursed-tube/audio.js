// Procedural Web Audio Engine: Cozy Lo-Fi -> Uncanny Detune -> Dread Heartbeat -> Horror Movie Climax
class HorrorAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.initialized = false;
    this.corruption = 0;

    this.masterGain = null;
    this.ambientGain = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneGain = null;
    this.droneFilter = null;

    this.lofiTimer = null;
    this.heartbeatTimer = null;
    this.whisperTimer = null;
    this.inClimax = false;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.enabled ? 0.75 : 0;
    this.masterGain.connect(this.ctx.destination);

    // Subtle background drone (silent initially, rises with corruption)
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.0;

    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = "lowpass";
    this.droneFilter.frequency.value = 160;
    this.droneFilter.Q.value = 4.5;

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc1.type = "sawtooth";
    this.droneOsc2.type = "triangle";
    this.droneOsc1.frequency.value = 46.25; // F#1
    this.droneOsc2.frequency.value = 65.41; // C2 (tritone relationship)

    this.droneOsc1.connect(this.droneFilter);
    this.droneOsc2.connect(this.droneFilter);
    this.droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    this.droneOsc1.start();
    this.droneOsc2.start();

    this.initialized = true;
    this.startLoops();
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.75 : 0, this.ctx.currentTime, 0.08);
    }
    return this.enabled;
  }

  setCorruption(value) {
    this.corruption = Math.max(0, Math.min(100, value));
    if (!this.initialized || !this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.inClimax) return;

    // Drone rises starting from corruption 25+
    const droneLevel = this.corruption < 22 ? 0 : Math.min(0.28, ((this.corruption - 22) / 78) * 0.28);
    this.droneGain.gain.setTargetAtTime(droneLevel, now, 0.4);

    // Unsettling frequency drift
    const detune = this.corruption > 35 ? Math.sin(now * 1.7) * (this.corruption - 30) * 1.4 : 0;
    this.droneOsc2.detune.setTargetAtTime(detune, now, 0.2);
    this.droneFilter.frequency.setTargetAtTime(120 + this.corruption * 3.2, now, 0.3);
  }

  startLoops() {
    // Cozy Lo-Fi notes that progressively warp & decay
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 349.23], // Fmaj7
      [196.0, 246.94, 293.66, 392.0]   // G6
    ];
    let chordIdx = 0;

    const scheduleLofi = () => {
      if (!this.initialized) return;
      if (!this.inClimax && this.corruption < 72 && window.__videoPlaying !== false) {
        const chord = chords[chordIdx % chords.length];
        chordIdx++;
        this.playLofiChord(chord);
      }
      const nextMs = 2600 + Math.random() * 800;
      this.lofiTimer = setTimeout(scheduleLofi, nextMs);
    };
    scheduleLofi();

    // Heartbeat loop (active above corruption 45)
    const scheduleHeartbeat = () => {
      if (!this.initialized) return;
      if (this.corruption >= 45 || this.inClimax) {
        const intensity = this.inClimax ? 0.85 : Math.min(0.65, (this.corruption - 40) / 70);
        this.playHeartbeat(intensity);
      }
      const bpm = this.inClimax ? 148 : 58 + (this.corruption / 100) * 78;
      const intervalMs = Math.max(360, (60 / bpm) * 1000);
      this.heartbeatTimer = setTimeout(scheduleHeartbeat, intervalMs);
    };
    scheduleHeartbeat();

    // Eerie stereo whisper / scrape loop (active above corruption 38)
    const scheduleWhisper = () => {
      if (!this.initialized) return;
      if (!this.inClimax && this.corruption >= 38 && Math.random() < this.corruption / 115) {
        this.playEerieWhisper();
      }
      this.whisperTimer = setTimeout(scheduleWhisper, 3200 + Math.random() * 4000);
    };
    scheduleWhisper();
  }

  playLofiChord(freqs) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const warp = this.corruption > 18 ? (this.corruption - 18) * 0.9 : 0;

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = this.corruption > 50 ? "sawtooth" : "sine";
      // Detune & flatten notes into uncanny microtones as corruption grows
      const corruptShift = this.corruption > 25 && idx === 1 ? -13 * (this.corruption / 60) : 0;
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      osc.detune.setValueAtTime((Math.random() - 0.5) * warp * 3 + corruptShift, now + idx * 0.06);

      filter.type = "lowpass";
      filter.frequency.value = this.corruption > 45 ? 480 : 1200;

      const peak = Math.max(0.01, 0.045 * (1 - this.corruption / 85));
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(peak, now + idx * 0.06 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 2.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 2.2);
    });
  }

  playClick() {
    this.init();
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    if (this.corruption < 28) {
      // Pleasant UI pop
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (this.corruption < 65) {
      // Distorted VHS tape click + hollow metallic ring
      this.playStaticBurst(0.07, 0.12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(148 + Math.random() * 40, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      // Visceral bone-thud + glitch shriek transient
      this.playStaticBurst(0.14, 0.24);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(29, now + 0.28);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.31);
    }
  }

  playStaticBurst(duration = 0.12, volume = 0.18) {
    if (!this.ctx || !this.enabled) return;
    const sampleCount = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.6));
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400 + Math.random() * 1800;

    const gain = this.ctx.createGain();
    gain.gain.value = volume;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();
  }

  playHeartbeat(intensity = 0.4) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    const thump = (offset, freqStart, amp) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freqStart, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.14);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(amp, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.2);
    };

    thump(0, 68, intensity * 0.55);
    thump(0.17, 56, intensity * 0.38);
  }

  playEerieWhisper() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const duration = 0.9 + Math.random() * 0.8;
    const sampleCount = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Syllable-like amplitude envelope simulating whispered speech behind the listener
    for (let i = 0; i < sampleCount; i++) {
      const t = i / this.ctx.sampleRate;
      const syllableEnv = Math.pow(Math.max(0, Math.sin(t * 14) * Math.sin(t * 4.5)), 1.5);
      data[i] = (Math.random() * 2 - 1) * syllableEnv;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const formant = this.ctx.createBiquadFilter();
    formant.type = "bandpass";
    formant.frequency.setValueAtTime(900 + Math.random() * 1200, now);
    formant.Q.value = 7;

    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.16;

    src.connect(formant);
    if (panner) {
      panner.pan.setValueAtTime(Math.random() < 0.5 ? -0.85 : 0.85, now);
      formant.connect(panner);
      panner.connect(gain);
    } else {
      formant.connect(gain);
    }
    gain.connect(this.masterGain);
    src.start(now);
  }

  triggerClimaxStart() {
    this.init();
    this.inClimax = true;
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    // Power-down heavy sub-drop + fluorescent 60Hz buzz
    this.droneGain.gain.setTargetAtTime(0.34, now, 0.2);
    this.droneOsc1.frequency.setValueAtTime(36.7, now);
    this.droneOsc2.frequency.setValueAtTime(51.9, now);

    const dropOsc = this.ctx.createOscillator();
    const dropGain = this.ctx.createGain();
    dropOsc.type = "sine";
    dropOsc.frequency.setValueAtTime(130, now);
    dropOsc.frequency.exponentialRampToValueAtTime(24, now + 1.1);
    dropGain.gain.setValueAtTime(0.5, now);
    dropGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    dropOsc.connect(dropGain);
    dropGain.connect(this.masterGain);
    dropOsc.start(now);
    dropOsc.stop(now + 1.25);
  }

  playFootstep(pan = 0, closeness = 0.5) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(115 + closeness * 40, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.11);

    gain.gain.setValueAtTime(0.12 + closeness * 0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      osc.connect(panner);
      panner.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);

    this.playStaticBurst(0.04, 0.05 + closeness * 0.1);
  }

  triggerFinalShatterScare() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    // 1. Glass impact noise burst
    this.playStaticBurst(0.85, 0.65);

    // 2. Horror movie dissonant string/brass cluster stab (Penderecki-inspired cluster)
    const clusterFreqs = [110, 116.5, 233.08, 311.13, 440, 466.16, 622.25, 880, 932.33, 1244.5];
    clusterFreqs.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * (0.94 + Math.random() * 0.12), now + 2.2);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.7);
    });

    // 3. Massive sub impact
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(95, now);
    sub.frequency.exponentialRampToValueAtTime(22, now + 1.5);
    subGain.gain.setValueAtTime(0.7, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 1.65);
  }

  reset() {
    this.inClimax = false;
    this.setCorruption(0);
    if (this.droneOsc1 && this.ctx) {
      this.droneOsc1.frequency.setValueAtTime(46.25, this.ctx.currentTime);
      this.droneOsc2.frequency.setValueAtTime(65.41, this.ctx.currentTime);
    }
  }
}

window.horrorAudio = new HorrorAudioEngine();
