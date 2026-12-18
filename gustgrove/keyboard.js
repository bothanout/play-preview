// Keyboard control for Gust Grove: arrows or WASD drive a virtual pointer.
// The game reads pointer events on the canvas, so this only dispatches those;
// nothing in the game logic changes.
(() => {
  const H = 0.55;   // horizontal screen fraction per second
  const V = 0.45;   // vertical screen fraction per second
  const LEFT = new Set(['ArrowLeft', 'a', 'A']);
  const RIGHT = new Set(['ArrowRight', 'd', 'D']);
  const UP = new Set(['ArrowUp', 'w', 'W']);
  const DOWN = new Set(['ArrowDown', 's', 'S']);
  const ALL = new Set([...LEFT, ...RIGHT, ...UP, ...DOWN]);

  let canvas = null, rect = null, down = false, px = 0, py = 0, last = 0, raf = 0;
  const held = new Set();

  const point = (type, extra) => new PointerEvent(type, Object.assign({
    clientX: rect.left + px, clientY: rect.top + py,
    pointerId: 1, isPrimary: true, bubbles: true, cancelable: true,
    pointerType: 'mouse', button: 0, buttons: type === 'pointerup' ? 0 : 1
  }, extra || {}));

  const send = (type) => { try { canvas.dispatchEvent(point(type)); } catch (e) {} };

  function ensure() {
    if (!canvas) canvas = document.querySelector('#app canvas') || document.querySelector('canvas');
    if (canvas) rect = canvas.getBoundingClientRect();
    return !!canvas && rect.width > 0;
  }

  function start() {
    if (down) return;
    if (!ensure()) return;
    if (!px && !py) { px = rect.width / 2; py = rect.height * 0.62; }
    down = true; last = performance.now();
    send('pointerdown');
    raf = requestAnimationFrame(tick);
  }

  function stop() {
    if (!down) return;
    down = false;
    cancelAnimationFrame(raf);
    send('pointerup');
  }

  function tick(now) {
    if (!down) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    let dx = 0, dy = 0;
    held.forEach(k => {
      if (LEFT.has(k)) dx -= 1; else if (RIGHT.has(k)) dx += 1;
      else if (UP.has(k)) dy -= 1; else if (DOWN.has(k)) dy += 1;
    });
    if (dx || dy) {
      const len = Math.hypot(dx, dy) || 1;
      px += (dx / len) * rect.width * H * dt;
      py += (dy / len) * rect.height * V * dt;
      px = Math.max(6, Math.min(rect.width - 6, px));
      py = Math.max(6, Math.min(rect.height - 6, py));
      send('pointermove');
    }
    raf = requestAnimationFrame(tick);
  }

  addEventListener('keydown', (e) => {
    if (!ALL.has(e.key) || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    if (!held.has(e.key)) held.add(e.key);
    start();
  }, { passive: false });

  addEventListener('keyup', (e) => {
    if (!ALL.has(e.key)) return;
    e.preventDefault();
    held.delete(e.key);
    if (!held.size) stop();
  }, { passive: false });

  addEventListener('blur', () => { held.clear(); stop(); });
  addEventListener('resize', () => { if (canvas) rect = canvas.getBoundingClientRect(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { held.clear(); stop(); } });
})();
