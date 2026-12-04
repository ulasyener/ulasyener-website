document.addEventListener('DOMContentLoaded', () => {
  initScene();
  initGrain();
  initHeroScramble();
});

function initHeroScramble() {
  const nameEl = document.getElementById('name');
  const subEl  = document.getElementById('sub');

  // Ş yerine S + altında x/o/+/- işaretlerinden oluşan küçük animasyon
  const nameFinal = 'ULAS YENER';
  const S_INDEX   = 3;               // nameFinal içinde S'nin yeri
  const MARK_FINAL = 'x';            // animasyonun son hali: '-' ya da 'x'
  nameEl.setAttribute('aria-label', 'Ula\u015f Yener');
  const subFinal  = t('Architect \u00b7 Media Artist \u00b7 PhD Researcher');

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' +
                '\u2022\u2013\u2014\u00b7\u00d7\u25a0\u25b2\u25cf' +
                '\u2212\u002b\u003d\u007c\u002f\u005c\u005f' +
                'IV X L C D M' +
                '\u03b1\u03b2\u03b3\u03a3\u03a9\u0394\u03a6' +
                '.-/+=[]:;!?#%&';

  function scramble(el, finalText, duration, delay, fadeIn, onDone) {
    if (fadeIn) {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s ease';
    }

    setTimeout(() => {
      if (fadeIn) el.style.opacity = '1';

      const steps = Math.floor(duration / 30);
      let step = 0;

      const iv = setInterval(() => {
        const progress = step / steps;
        const revealed = Math.floor(progress * finalText.length);
        let out = '';
        for (let i = 0; i < finalText.length; i++) {
          if (finalText[i] === ' ' || finalText[i] === '\u00b7') { out += finalText[i]; continue; }
          out += i < revealed ? finalText[i] : chars[Math.floor(Math.random() * chars.length)];
        }
        el.textContent = out;
        step++;
        if (step > steps) { el.textContent = finalText; clearInterval(iv); if (onDone) onDone(); }
      }, 30);
    }, delay);
  }

  const isFirstLoad = !nameEl.dataset.scrambled;
  nameEl.dataset.scrambled = '1';

  scramble(nameEl, nameFinal, 3200, 400, isFirstLoad, () => {
    nameEl.innerHTML =
      nameFinal.slice(0, S_INDEX) +
      '<span class="s-mark">' + nameFinal[S_INDEX] + '<span class="s-mark-glyph"></span></span>' +
      nameFinal.slice(S_INDEX + 1);
    animateMark(nameEl.querySelector('.s-mark-glyph'), MARK_FINAL);
  });
  scramble(subEl,  subFinal,  3000, 900, isFirstLoad);
}

// S altındaki işaret: geometrik − × + ○ (SVG, eşit çizgi kalınlığı)
// giderek yavaşlayarak döner, MARK_FINAL'da durur ('-' ya da 'x')
const MARK_SHAPES = {
  '-': '<line x1="1" y1="5" x2="9" y2="5"/>',
  '+': '<line x1="1" y1="5" x2="9" y2="5"/><line x1="5" y1="1" x2="5" y2="9"/>',
  'x': '<line x1="2" y1="2" x2="8" y2="8"/><line x1="8" y1="2" x2="2" y2="8"/>',
  'o': '<circle cx="5" cy="5" r="3.3"/>'
};
function markSvg(key) {
  return '<svg viewBox="0 0 10 10" aria-hidden="true">' + MARK_SHAPES[key] + '</svg>';
}

function animateMark(el, finalGlyph) {
  if (!el) return;
  const glyphs = Object.keys(MARK_SHAPES);
  const final  = MARK_SHAPES[finalGlyph] ? finalGlyph : '-';
  let delay = 30;                    // başlangıç hızı (ms) — küçük = hızlı
  let last  = '';
  function tick() {
    if (!document.body.contains(el)) return;
    if (delay > 200) { el.innerHTML = markSvg(final); return; }
    let g;
    do { g = glyphs[Math.floor(Math.random() * glyphs.length)]; } while (g === last);
    last = g;
    el.innerHTML = markSvg(g);
    delay *= 1.06;                   // yavaşlama oranı — 1'e yakın = daha uzun sürer
    setTimeout(tick, delay);
  }
  tick();
}

function initGrain() {
  const canvas = document.getElementById('grain');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // Sadece fps throttle — canvas boyutuna dokunmuyoruz
  const TARGET_FPS = 12;
  const FRAME_MS   = 1000 / TARGET_FPS;
  let   lastTime   = 0;

  function drawGrain(now) {
    requestAnimationFrame(drawGrain);
    if (now - lastTime < FRAME_MS) return;
    lastTime = now;

    const w = canvas.width;
    const h = canvas.height;
    const imageData = ctx.createImageData(w, h);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const v = Math.random() * 255;
      data[i]     = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 120;
    }

    ctx.putImageData(imageData, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(drawGrain);
}
