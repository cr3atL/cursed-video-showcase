// Stage 4: Full-screen interactive horror movie climax.
// Phase 1 (0–11s): Pitch-black hallway illuminated ONLY by the user's flickering mouse flashlight.
//   Scrawled blood warnings & claw marks cover the walls; a pale entity lurks at the edge of the beam,
//   vanishing when directly lit and reappearing closer.
// Phase 2 (11–12.4s): Flashlight sputters and dies -> total dead silence & darkness.
// Phase 3 (12.4–14.2s): Visceral horror cinema apparition lunge + chromatic split + audio stinger.
// Phase 4 (14.2s+): Haunting SIGNAL LOST aftermath screen with replay option.

class HorrorClimax {
  constructor(overlayEl, canvasEl, hudEl, timerEl, hintEl, aftermathEl, audio, onReset) {
    this.overlay = overlayEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.hud = hudEl;
    this.timerEl = timerEl;
    this.hintEl = hintEl;
    this.aftermathEl = aftermathEl;
    this.audio = audio;
    this.onReset = onReset;

    this.active = false;
    this.rafId = null;
    this.startTime = 0;
    this.mouseX = window.innerWidth * 0.5;
    this.mouseY = window.innerHeight * 0.5;

    // Entity stalking position (normalized 0..1)
    this.entity = { x: 0.78, y: 0.52, scale: 0.75, spottedCount: 0, cooldown: 0 };
    this.scareTriggered = false;
    this.silenceTriggered = false;
    this.aftermathTriggered = false;

    this.wallWritings = [
      { x: 0.16, y: 0.24, text: '别转头', size: 42, rot: -0.09 },
      { x: 0.76, y: 0.22, text: '它看见你了', size: 36, rot: 0.08 },
      { x: 0.22, y: 0.74, text: '门没锁', size: 48, rot: -0.06 },
      { x: 0.72, y: 0.76, text: '就在你身后', size: 40, rot: 0.05 },
      { x: 0.48, y: 0.16, text: '不要关掉手电', size: 28, rot: 0.02 },
      { x: 0.5, y: 0.85, text: 'RUN // 逃不掉', size: 32, rot: -0.04 },
    ];

    this._onPointerMove = this._onPointerMove.bind(this);
    this._onResize = this._onResize.bind(this);
    this._loop = this._loop.bind(this);
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.scareTriggered = false;
    this.silenceTriggered = false;
    this.aftermathTriggered = false;
    this.entity = { x: 0.78, y: 0.52, scale: 0.82, spottedCount: 0, cooldown: 0 };

    this.overlay.classList.remove('hidden');
    this.aftermathEl.classList.add('hidden');
    this.hud.classList.remove('hidden');
    this.hintEl.textContent = '移动光标，用手电筒照亮黑暗...';
    this.hintEl.style.opacity = '0.85';

    this._onResize();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove);

    this.startTime = performance.now();
    this.audio.playGlitchBurst(0.35, 0.35);
    this.audio.updateDread(96);

    // Stereo knock shortly after entering darkness
    setTimeout(() => {
      if (this.active && !this.silenceTriggered) this.audio.playKnock(0.85);
    }, 3200);
    setTimeout(() => {
      if (this.active && !this.silenceTriggered) this.audio.playWhisperSweep();
    }, 6800);

    this.rafId = requestAnimationFrame(this._loop);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    this.overlay.classList.add('hidden');
    this.aftermathEl.classList.add('hidden');
  }

  _onResize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  _onPointerMove(e) {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  }

  _formatTimer(sec) {
    const s = Math.floor(sec);
    const ms = Math.floor((sec - s) * 100);
    return `03:14:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  }

  _loop(now) {
    if (!this.active) return;
    const elapsed = (now - this.startTime) / 1000;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;

    this.timerEl.textContent = this._formatTimer(elapsed);

    if (elapsed < 10.6) {
      this._renderFlashlightPhase(ctx, w, h, elapsed);
    } else if (elapsed < 12.1) {
      // Phase 2: Complete blackout & dead silence (maximum dread before drop)
      if (!this.silenceTriggered) {
        this.silenceTriggered = true;
        this.audio.silenceAll();
        this.hintEl.textContent = '手电筒熄灭了...';
      }
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
    } else if (elapsed < 14.0) {
      // Phase 3: Full-screen horror apparition jumpscare!
      if (!this.scareTriggered) {
        this.scareTriggered = true;
        this.hud.classList.add('hidden');
        this.audio.playClimaxScare();
      }
      this._renderJumpscare(ctx, w, h, elapsed - 12.1);
    } else {
      // Phase 4: Haunting aftermath
      if (!this.aftermathTriggered) {
        this.aftermathTriggered = true;
        this.aftermathEl.classList.remove('hidden');
      }
      return;
    }

    this.rafId = requestAnimationFrame(this._loop);
  }

  _renderFlashlightPhase(ctx, w, h, t) {
    // 1. Draw grimy dark room & terrifying wall writings underneath
    ctx.fillStyle = '#110d0e';
    ctx.fillRect(0, 0, w, h);

    // Subtle tiled/concrete texture lines
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Claw scratch marks
    ctx.strokeStyle = 'rgba(130, 12, 16, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.34 + i * 11, h * 0.36);
      ctx.lineTo(w * 0.4 + i * 13, h * 0.54);
      ctx.stroke();
    }

    // Blood-scrawled wall messages
    this.wallWritings.forEach((item) => {
      ctx.save();
      ctx.translate(item.x * w, item.y * h);
      ctx.rotate(item.rot);
      ctx.fillStyle = 'rgba(165, 16, 22, 0.88)';
      ctx.font = `900 ${item.size}px "Microsoft YaHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(item.text, 0, 0);
      ctx.restore();
    });

    // Stalking entity check: if user shines light directly on it, it vanishes & teleports closer!
    const ex = this.entity.x * w;
    const ey = this.entity.y * h;
    const dist = Math.hypot(this.mouseX - ex, this.mouseY - ey);

    if (t > this.entity.cooldown) {
      this._drawStalker(ctx, ex, ey, this.entity.scale, t);

      if (dist < 135) {
        this.entity.spottedCount++;
        this.entity.cooldown = t + 0.55;
        this.audio.playGlitchBurst(0.18, 0.32);
        // Relocate to opposite side, larger & closer
        this.entity.x = this.mouseX < w * 0.5 ? 0.68 + Math.random() * 0.2 : 0.14 + Math.random() * 0.22;
        this.entity.y = 0.36 + Math.random() * 0.32;
        this.entity.scale = Math.min(1.85, this.entity.scale + 0.26);
        this.hintEl.textContent =
          this.entity.spottedCount === 1
            ? '有什么东西在黑暗里动了...'
            : '它离你越来越近了。';
      }
    }

    // 2. Flashlight mask: pitch black everywhere outside the flickering cone
    let flicker = 1;
    if (t > 7.5) {
      // Dying battery sputter
      flicker = Math.sin(t * 37) * Math.sin(t * 13) > 0.35 ? 0.12 : 0.88;
    } else if (Math.sin(t * 21) > 0.94) {
      flicker = 0.45;
    }

    const radius = Math.min(w, h) * 0.34 * (0.85 + flicker * 0.22);
    const mask = ctx.createRadialGradient(
      this.mouseX,
      this.mouseY,
      radius * 0.12,
      this.mouseX,
      this.mouseY,
      radius
    );
    mask.addColorStop(0, `rgba(0, 0, 0, ${1 - flicker * 0.95})`);
    mask.addColorStop(0.55, `rgba(0, 0, 0, ${0.42 + (1 - flicker) * 0.55})`);
    mask.addColorStop(1, 'rgba(0, 0, 0, 0.992)');

    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, w, h);

    // Subtle film grain
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 90; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }

  _drawStalker(ctx, x, y, scale, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Gaunt shadow body
    ctx.fillStyle = '#040406';
    ctx.beginPath();
    ctx.moveTo(-24, -10);
    ctx.quadraticCurveTo(-75, 35, -62, 220);
    ctx.lineTo(62, 220);
    ctx.quadraticCurveTo(75, 35, 24, -10);
    ctx.closePath();
    ctx.fill();

    // Pale, elongated uncanny face
    ctx.fillStyle = '#cfc9be';
    ctx.beginPath();
    ctx.ellipse(0, -58, 30, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hollow sunken black eyes + tiny red pinpoint stare
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(-12, -64, 8, 10, -0.1, 0, Math.PI * 2);
    ctx.ellipse(12, -64, 8, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff2020';
    ctx.beginPath();
    ctx.arc(-12, -64, 2, 0, Math.PI * 2);
    ctx.arc(12, -64, 2, 0, Math.PI * 2);
    ctx.fill();

    // Unnaturally stretched screaming mouth
    ctx.fillStyle = '#050000';
    ctx.beginPath();
    ctx.ellipse(0, -34, 12, 20 + Math.sin(t * 25) * 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _renderJumpscare(ctx, w, h, st) {
    // Rapid violent camera shake + lunge zoom
    const shakeX = (Math.random() - 0.5) * 46;
    const shakeY = (Math.random() - 0.5) * 46;
    const lunge = 1.0 + Math.min(1.4, st * 2.4);

    // Strobe background (dark crimson / stark white / pitch black)
    const strobe = Math.floor(st * 24) % 3;
    ctx.fillStyle = strobe === 0 ? '#050000' : strobe === 1 ? '#290306' : '#0b0a0a';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w * 0.5 + shakeX, h * 0.52 + shakeY);
    ctx.scale(lunge, lunge);

    const baseR = Math.min(w, h) * 0.28;

    // Chromatic aberration red/cyan ghost layers
    const drawNightmareFace = (ox, oy, tint, alpha) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.globalAlpha = alpha;

      // Gaunt skull/head
      ctx.fillStyle = tint;
      ctx.beginPath();
      ctx.ellipse(0, -baseR * 0.08, baseR * 0.72, baseR * 1.04, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cracked dark veins
      ctx.strokeStyle = 'rgba(20, 0, 0, 0.75)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * baseR * 0.2, Math.sin(ang) * baseR * 0.2);
        ctx.lineTo(Math.cos(ang + 0.15) * baseR * 0.65, Math.sin(ang - 0.1) * baseR * 0.85);
        ctx.stroke();
      }

      // Massive hollow staring eye sockets
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.ellipse(-baseR * 0.28, -baseR * 0.22, baseR * 0.19, baseR * 0.24, -0.15, 0, Math.PI * 2);
      ctx.ellipse(baseR * 0.28, -baseR * 0.22, baseR * 0.19, baseR * 0.24, 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Wide manic glowing irises
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-baseR * 0.28, -baseR * 0.22, baseR * 0.055, 0, Math.PI * 2);
      ctx.arc(baseR * 0.28, -baseR * 0.22, baseR * 0.055, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(-baseR * 0.28, -baseR * 0.22, baseR * 0.022, 0, Math.PI * 2);
      ctx.arc(baseR * 0.28, -baseR * 0.22, baseR * 0.022, 0, Math.PI * 2);
      ctx.fill();

      // Unhinged gaping screaming jaw
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.ellipse(0, baseR * 0.42, baseR * 0.32, baseR * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();

      // Jagged needle teeth
      ctx.fillStyle = '#d6cfc2';
      for (let t = -4; t <= 4; t++) {
        const tx = t * baseR * 0.062;
        // Upper teeth
        ctx.beginPath();
        ctx.moveTo(tx - 6, baseR * 0.06);
        ctx.lineTo(tx + 6, baseR * 0.06);
        ctx.lineTo(tx, baseR * 0.21);
        ctx.closePath();
        ctx.fill();
        // Lower teeth
        ctx.beginPath();
        ctx.moveTo(tx - 5, baseR * 0.78);
        ctx.lineTo(tx + 5, baseR * 0.78);
        ctx.lineTo(tx, baseR * 0.63);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    };

    drawNightmareFace(-14, 0, '#dc2626', 0.42);
    drawNightmareFace(14, 0, '#0ea5e9', 0.32);
    drawNightmareFace(0, 0, '#d6d1c7', 0.96);

    ctx.restore();

    // Heavy VHS tear & static snow
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 320; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, Math.random() * 14, 2);
    }
  }
}
