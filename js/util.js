/* أدوات مشتركة لكل الألعاب */
(function (w) {
  // مولد أرقام عشوائية قابل للتثبيت (للاختبار)
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const params = new URLSearchParams(location.search);
  const seedParam = params.get('seed');
  const rand = seedParam ? mulberry32(parseInt(seedParam, 10) || 1) : Math.random;

  function shuffle(arr, r) {
    r = r || rand;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  const pick = (arr) => arr[Math.floor(rand() * arr.length],;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.prototype.slice.call((el || document).querySelectorAll(s));

  // أفضل نتيجة محفوظة
  const store = {
    get(k, d) { try { const v = localStorage.getItem('games.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('games.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function best(k, value, lowerIsBetter) {
    const cur = store.get(k, null);
    if (cur === null || (lowerIsBetter ? value < cur : value > cur)) { store.set(k, value); return true; }
    return false;
  }

  // أسهم/سحب بالإصبع
  function swipe(el, cb) {
    let sx = 0, sy = 0, active = false;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; active = true;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!active) return; active = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      cb(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    }, { passive: true });
  }

  w.G = { rand, shuffle, pick, $, $$, store, best, swipe, seed: seedParam };
})(window);
