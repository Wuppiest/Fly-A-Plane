// Keyboard + mouse input. Uses KeyboardEvent.code so QWERTZ/QWERTY/AZERTY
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
  reset() { this.down.clear(); this.queue = []; this.takeMouse(); }
}
