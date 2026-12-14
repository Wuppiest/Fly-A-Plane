// Keyboard + mouse + touch input (swipe to look, pinch to zoom on tablets). Uses KeyboardEvent.code so QWERTZ/QWERTY/AZERTY
// layouts all map to the same physical keys.
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.down = new Set();
    this.queue = []; // edge-triggered key presses
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.wheel = 0;
    this.rightDown = false;
    this.leftDown = false;
    this.locked = false;
    this.enabled = false;
    const block = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab']);
    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      if (block.has(e.code)) e.preventDefault();
      if (!e.repeat) this.queue.push(e.code);
      this.down.add(e.code);
    });
    window.addEventListener('keyup', (e) => { this.down.delete(e.code); });
    window.addEventListener('blur', () => this.down.clear());
    document.addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.locked || this.leftDown) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; }
    });
    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 2) this.rightDown = true;
      if (e.button === 0) this.leftDown = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.rightDown = false;
      if (e.button === 0) this.leftDown = false;
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => { if (this.enabled) { this.wheel += Math.sign(e.deltaY); e.preventDefault(); } }, { passive: false });
    // --- touch: one finger swipes the view, two fingers pinch-zoom,
    // double tap re-centres the view, three-finger tap pauses.
    this.touches = new Map();
    this.pinchDist = 0;
    this.lastTap = 0;
    this.tapStart = null;
    const dist = () => {
      const [a, b] = [...this.touches.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) this.touches.set(t.identifier, { x: t.clientX, y: t.clientY });
      if (this.touches.size === 2) { this.pinchDist = dist(); this.twoTap = { time: performance.now(), d: this.pinchDist }; } else if (this.touches.size > 2) this.twoTap = null;
      if (!this.enabled) return;
      if (this.touches.size === 3) { this.queue.push('Escape'); this.tapStart = null; return; }
      if (this.touches.size === 1) {
        const t = e.changedTouches[0];
        this.tapStart = { x: t.clientX, y: t.clientY, time: performance.now() };
      } else this.tapStart = null;
    }, { passive: false });
    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const prev = this.touches.get(t.identifier);
        if (!prev) continue;
        if (this.enabled && this.touches.size === 1) {
          // finger movement in CSS px; a bit stronger than the mouse so a
          // swipe across the screen turns the head about 90-120 degrees
          this.mouseDX += (t.clientX - prev.x) * 1.4;
          this.mouseDY += (t.clientY - prev.y) * 1.4;
        }
        prev.x = t.clientX; prev.y = t.clientY;
      }
      if (this.touches.size === 2) {
        const d = dist();
        if (this.twoTap && Math.abs(d - this.twoTap.d) > 18) this.twoTap = null;
        if (this.enabled && this.pinchDist > 0) this.wheel -= (d - this.pinchDist) / 40;
        this.pinchDist = d;
      }
    }, { passive: false });
    const touchEnd = (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) this.touches.delete(t.identifier);
      if (this.touches.size < 2) this.pinchDist = 0;
      const ts = this.tapStart;
      if (this.enabled && ts && this.touches.size === 0 && e.type === 'touchend') {
        const t = e.changedTouches[0];
        const now = performance.now();
        if (now - ts.time < 250 && Math.hypot(t.clientX - ts.x, t.clientY - ts.y) < 12) {
          if (now - this.lastTap < 350) { this.queue.push('KeyV'); this.lastTap = 0; } else this.lastTap = now;
        }
      }
      // quick two-finger tap (no pinch): open / close the map
      if (this.touches.size === 0 && this.twoTap) {
        if (this.enabled && e.type === 'touchend' && performance.now() - this.twoTap.time < 300) this.queue.push('Tab');
        this.twoTap = null;
      }
      if (this.touches.size === 0) this.tapStart = null;
    };
    canvas.addEventListener('touchend', touchEnd, { passive: false });
    canvas.addEventListener('touchcancel', touchEnd, { passive: false });
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === canvas; });
  }

  key(code) { return this.down.has(code); }
  shift() { return this.down.has('ShiftLeft') || this.down.has('ShiftRight'); }

  takePresses() { const q = this.queue; this.queue = []; return q; }
  takeMouse() { const r = [this.mouseDX, this.mouseDY, this.wheel]; this.mouseDX = this.mouseDY = this.wheel = 0; return r; }

  requestLock() {
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* not available: drag-to-look still works */ }
  }
  releaseLock() { if (document.pointerLockElement) document.exitPointerLock(); }
  reset() { this.down.clear(); this.queue = []; this.touches.clear(); this.pinchDist = 0; this.tapStart = null; this.takeMouse(); }
}
