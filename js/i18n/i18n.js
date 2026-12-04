// ─── i18n çekirdeği ───────────────────────────────────────────────────────
// Kaynak dil İngilizce. Çeviri sözlükleri (de.js, tr.js) İngilizce metni
// anahtar olarak kullanır: t('Works') → 'Arbeiten'. Sözlükte karşılığı
// olmayan her metin İngilizce kalır, yani yeni içerik eklendiğinde site
// bozulmaz, sadece çevrilene kadar İngilizce görünür.
// Uzun metinler (bio vb.) kısa anahtarla tutulur: t('about.bio.1', fallback).

window.I18N_DICT = window.I18N_DICT || {};

const I18N_LANGS = ['en', 'de', 'tr'];
const I18N_HTML_LANG = { en: 'en', de: 'de', tr: 'tr' };

function _detectLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && I18N_LANGS.includes(q)) return q;
  } catch (e) {}
  try {
    const s = localStorage.getItem('lang');
    if (s && I18N_LANGS.includes(s)) return s;
  } catch (e) {}
  return 'en';
}

let LANG = _detectLang();

function t(key, fallback) {
  if (key == null || key === '') return key;
  const dict = window.I18N_DICT[LANG];
  if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  return fallback !== undefined ? fallback : key;
}

// Konum / dönem metinleri: "Stuttgart, Germany", "2012 – Present · Turkey · Germany"
// Parçalara bölüp her parçayı ayrı çevirir; şehir adları sözlükte yoksa aynen kalır.
function tLoc(str) {
  if (!str || LANG === 'en') return str;
  const whole = window.I18N_DICT[LANG] && window.I18N_DICT[LANG][str];
  if (whole) return whole;
  return str
    .split(/(, | · )/)
    .map(part => (part === ', ' || part === ' · ') ? part : t(part))
    .join('')
    .replace(/Present/g, t('Present'));
}

function tList(arr) {
  return Array.isArray(arr) ? arr.map(x => t(x)) : arr;
}

// Proje JSON'unu aktif dile göre kopyalar (orijinal nesneye dokunmaz)
function localizeProject(p) {
  if (!p || LANG === 'en') return p;
  const out = Object.assign({}, p);
  if (p.title)            out.title            = t(p.title);
  if (p.subtitle)         out.subtitle         = t(p.subtitle);
  if (p.location)         out.location         = tLoc(p.location);
  if (p.program)          out.program          = t(p.program);
  if (p.description)      out.description      = t(p.description);
  if (p.responsibilities) out.responsibilities = tList(p.responsibilities);
  if (p.credits)          out.credits          = tList(p.credits);
  return out;
}

function fetchProject(pid) {
  return fetch(`data/projects/${pid}.json`)
    .then(r => r.json())
    .then(localizeProject);
}

// works.json ağacını aktif dile göre kopyalar
function localizeWorks(data) {
  if (!data || LANG === 'en') return data;
  const walk = node => {
    const out = Object.assign({}, node);
    if (node.label)       out.label       = t(node.label);
    if (node.description) out.description = t(node.description);
    if (node.subcategories) out.subcategories = node.subcategories.map(walk);
    return out;
  };
  return { categories: data.categories.map(walk) };
}

// ─── Statik DOM (index.html) ──────────────────────────────────────────────
function applyStaticI18n() {
  document.documentElement.lang = I18N_HTML_LANG[LANG];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.dataset.i18nSrc) el.dataset.i18nSrc = el.textContent;
    el.textContent = t(el.dataset.i18nSrc);
  });
  document.querySelectorAll('#lang-switch [data-lang]').forEach(a => {
    a.classList.toggle('active', a.dataset.lang === LANG);
  });
}

// ─── Dil değiştirme ───────────────────────────────────────────────────────
function setLang(lang) {
  if (!I18N_LANGS.includes(lang) || lang === LANG) return;
  LANG = lang;
  try { localStorage.setItem('lang', lang); } catch (e) {}

  // URL'de ?lang= tut — hash rotası korunur
  const url = new URL(window.location.href);
  if (lang === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url.pathname + url.search + url.hash);

  // works.json önbelleğini sıfırla, yeni dilde tekrar kurulsun
  if (typeof _worksData !== 'undefined') _worksData = null;

  runGlitch(() => {
    applyStaticI18n();
    const lb = document.getElementById('lightbox');
    if (lb) lb.remove();
    const onHome = !window.location.hash || window.location.hash === '#';
    if (onHome) {
      if (typeof initHeroScramble === 'function') initHeroScramble();
    } else {
      parseAndNavigate();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyStaticI18n();
  document.querySelectorAll('#lang-switch [data-lang]').forEach(a => {
    a.addEventListener('click', () => setLang(a.dataset.lang));
  });
});
