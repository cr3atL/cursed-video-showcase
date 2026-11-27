// Procedural Web Audio API engine: transitions seamlessly from cozy ambient soundscapes
// to psychological dread, stereo knocks, racing heartbeats, and full horror stingers.

class HorrorAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambienceGain = null;
    this.droneGain = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.tinnitusGain = null;
    this.tinnitusOsc = null;
    this.noiseBuffer = null;
    this.rainNode = null;
    this.rainFilter = null;
    this.chordTimer = null;
    this.heartbeatTimer = null;

    this.volume = 0.7;
    this.muted = false;
    this.dread = 0; // 0..100
    this.playing = false;
    this.currentVideoId = null;
    this.initialized = false;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : this.volume;
    this.masterGain.connect(this.ctx.destination);

    // Pre-generate 3 seconds of white noise buffer
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * 3;
    this.noiseBuffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Ambience bus
    this.ambienceGain = this.ctx.createGain();
    this.ambienceGain.gain.value = 0.0001;
    this.ambienceGain.connect(this.masterGain);

    // Sub-bass dread drone
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.0001;
    const droneFilter = this.ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 140;

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sawtooth';
    this.droneOsc1.frequency.value = 41.2; // Low E1

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'triangle';
    this.droneOsc2.frequency.value = 43.0; // Unsettling slow beating

    this.droneOsc1.connect(droneFilter);
    this.droneOsc2.connect(droneFilter);
    droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
    this.droneOsc1.start();
    this.droneOsc2.start();

    // High-pitched subtle tinnitus (only audible at high dread)
    this.tinnitusGain = this.ctx.createGain();
    this.tinnitusGain.gain.value = 0.0001;
    this.tinnitusOsc = this.ctx.createOscillator();
    this.tinnitusOsc.type = 'sine';
    this.tinnitusOsc.frequency.value = 6400;
    this.tinnitusOsc.connect(this.tinnitusGain);
    this.tinnitusGain.connect(this.masterGain);
    this.tinnitusOsc.start();

    // Soft filtered noise bed (rain / room tone / VHS hiss)
    this.rainNode = this.ctx.createBufferSource();
    this.rainNode.buffer = this.noiseBuffer;
    this.rainNode.loop = true;
    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = 'bandpass';
    this.rainFilter.frequency.value = 750;
    this.rainFilter.Q.value = 0.6;
    this.rainNode.connect(this.rainFilter);
    this.rainFilter.connect(this.ambienceGain);
    this.rainNode.start();

    this.initialized = true;
    this.updateDread(this.dread);
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
  }

  startVideoAudio(videoId) {
    this.unlock();
    this.currentVideoId = videoId;
    this.playing = true;
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    this.ambienceGain.gain.setTargetAtTime(0.14, now, 0.35);

    // Tailor noise bed per video
    if (videoId === 'rain' || videoId === 'ocean') {
      this.rainFilter.type = 'lowpass';
      this.rainFilter.frequency.setTargetAtTime(900, now, 0.3);
    } else if (videoId === 'cooking') {
      this.rainFilter.type = 'highpass';
      this.rainFilter.frequency.setTargetAtTime(2200, now, 0.3);
    } else {
      this.rainFilter.type = 'bandpass';
      this.rainFilter.frequency.setTargetAtTime(600, now, 0.3);
    }

    this._startChordLoop();
  }

  stopVideoAudio() {
    this.playing = false;
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.ambienceGain && this.ctx) {
      this.ambienceGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
    }
  }

  _startChordLoop() {
    if (this.chordTimer) clearInterval(this.chordTimer);
    // Gentle lo-fi chords at low dread; increasingly detuned/dissonant as dread rises
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G6
    ];
    let step = 0;

    const playChord = () => {
      if (!this.playing || !this.ctx || this.dread >= 82) return;
      const now = this.ctx.currentTime;
      const notes = chords[step % chords.length];
      step++;

      // Detune & darken as dread rises
      const detuneRatio = this.dread < 20 ? 0 : (this.dread - 20) / 80;
      const pitchDrop = 1 - detuneRatio * 0.28;

      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = detuneRatio > 0.45 ? 'triangle' : 'sine';
        // Introduce dissonant tritone/semitone shift when corrupted
        const corruptionOffset = detuneRatio > 0.35 && idx === 2 ? 0.91 : 1;
        osc.frequency.setValueAtTime(freq * pitchDrop * corruptionOffset, now);
        if (detuneRatio > 0.25) {
          osc.frequency.linearRampToValueAtTime(
            freq * pitchDrop * corruptionOffset * (1 - detuneRatio * 0.06),
            now + 2.4
          );
        }

        const peak = 0.028 * (1 - detuneRatio * 0.55);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(Math.max(0.004, peak), now + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 2.6);
      });
    };

    playChord();
    this.chordTimer = setInterval(playChord, 2800);
  }

  updateDread(dread) {
    this.dread = dread;
    if (!this.initialized || !this.ctx) return;

    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(1, dread / 100));

    // Sub-bass drone ramps up smoothly after dread > 18
    const droneLevel = dread < 18 ? 0.0001 : Math.pow((dread - 18) / 82, 1.5) * 0.32;
    this.droneGain.gain.setTargetAtTime(droneLevel, now, 0.6);
    this.droneOsc2.frequency.setTargetAtTime(41.2 + 1.2 + norm * 3.8, now, 0.5);

    // Subtle high tinnitus at Stage 3+
    const tinLevel = dread < 58 ? 0.0001 : ((dread - 58) / 42) * 0.022;
    this.tinnitusGain.gain.setTargetAtTime(tinLevel, now, 0.8);

    // Heartbeat loop at dread >= 60
    if (dread >= 60 && !this.heartbeatTimer) {
      this._startHeartbeat();
    } else if (dread < 55 && this.heartbeatTimer) {
      clearTimeout(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  _startHeartbeat() {
    const beat = () => {
      if (!this.ctx || this.dread < 55) {
        this.heartbeatTimer = null;
        return;
      }
      this.playHeartbeat(Math.min(1, (this.dread - 50) / 50));
      const interval = Math.max(360, 1050 - (this.dread - 55) * 14);
      this.heartbeatTimer = setTimeout(beat, interval);
    };
    beat();
  }

  playHeartbeat(intensity = 0.7) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.17].forEach((offset, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 64 : 52, now + offset);
      osc.frequency.exponentialRampToValueAtTime(26, now + offset + 0.14);

      const amp = (i === 0 ? 0.36 : 0.24) * intensity;
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(amp, now + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.18);
    });
  }

  // Stereo-panned knocking sound (feels like someone knocking on wood/glass beside you)
  playKnock(pan = -0.75) {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.value = pan;
      panner.connect(this.masterGain);
    }
    const dest = panner || this.masterGain;

    [0, 0.24, 0.52].forEach((delay) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165, now + delay);
      osc.frequency.exponentialRampToValueAtTime(58, now + delay + 0.07);

      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(0.45, now + delay + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.09);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now + delay);
      osc.stop(now + delay + 0.11);
    });
  }

  // Short VHS / static glitch burst
  playGlitchBurst(duration = 0.14, level = 0.22) {
    this.unlock();
    if (!this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 2400;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, Math.random() * 1.5, duration);
  }

  // Creepy whisper-like breath sweep
  playWhisperSweep() {
    this.unlock();
    if (!this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 6;
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(700, now + 1.1);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, 0, 1.2);
  }

  // Sudden dead silence right before the climax drop
  silenceAll() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.stopVideoAudio();
    if (this.heartbeatTimer) {
      clearTimeout(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    this.droneGain.gain.setTargetAtTime(0.0001, now, 0.04);
    this.tinnitusGain.gain.setTargetAtTime(0.0001, now, 0.04);
  }

  // Full horror cinema jumpscare stinger (dissonant bowed screech + sub boom + static roar)
  playClimaxScare() {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // 1. Sub-bass impact boom
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + 1.6);
    subGain.gain.setValueAtTime(0.85, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 2.0);

    // 2. Dissonant shrieking cluster (horror movie brass/strings)
    const screechFreqs = [311.13, 329.63, 466.16, 659.25, 932.33, 1244.5];
    screechFreqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * (1 + (Math.random() - 0.5) * 0.12), now + 1.4);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.8);
    });

    // 3. Harsh static blast
    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.45, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
      noise.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(now, 0, 1.5);
    }
  }
}
