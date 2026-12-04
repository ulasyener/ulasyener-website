// ─── ACADEMIC ─────────────────────────────────────────────────────────────
function renderAcademic() {
  const sections = [
    {
      id: 'articles',
      label: t('Publications'),
      subs: [
        { id: 'essays',   label: t('Essays') },
        { id: 'reviews',  label: t('Reviews') },
        { id: 'writings', label: t('Writings') }
      ]
    },
    {
      id: 'archive',
      label: t('Archive'),
      subs: [
        { id: 'fremde-tueren', label: 'Fremde Türen / El Kapıları' }
      ]
    }
  ];

  const root = getPanelRoot();
  const el   = document.createElement('div');
  el.className = 'panel';

  const label = document.createElement('div');
  label.className = 'sec-label sec-label--home';
  label.textContent = t('Academic');
  label.addEventListener('click', goHome);
  el.appendChild(label);

  const list = document.createElement('div');
  list.className = 'category-list';

  sections.forEach(s => {
    const item = document.createElement('div');
    item.className = 'category-item';
    item.innerHTML = `
      <div class="cat-label">${s.label}</div>
      <div class="subcat-list-inline">${s.subs.map(sub => sub.label).join(' &middot; ')}</div>
    `;
    item.addEventListener('click', () => showAcademicSection(s));
    list.appendChild(item);
  });

  el.appendChild(list);
  root.appendChild(el);
}

// ─── Academic alt sayfa ────────────────────────────────────────────────────
function showAcademicSection(section) {
  if (section.id === 'archive')  { showArchiveSection(section); return; }
  if (section.id === 'articles') { showAcademicArticles(section); return; }

  runGlitch(() => {
    pushHash('academic/' + section.id);
    const root = getPanelRoot();
    clearPanel();
    const el = document.createElement('div');
    el.className = 'panel';
    el.appendChild(makePanelNav([
      { label: t('Academic'), action: () => showSection('academic') },
      { label: section.label }
    ]));
    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = section.label;
    label.addEventListener('click', () => runGlitch(() => showSection('academic')));
    el.appendChild(label);
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = t('— coming soon —');
    el.appendChild(empty);
    root.appendChild(el);
  });
}

// ─── Archive → Fremde Türen listesi ───────────────────────────────────────
function showAcademicArticles(section) {
  runGlitch(() => {
    pushHash('academic/' + section.id);
    const root = getPanelRoot();
    clearPanel();

    const el = document.createElement('div');
    el.className = 'panel';

    el.appendChild(makePanelNav([
      { label: t('Academic'), action: () => showSection('academic') },
      { label: t('Publications') }
    ]));

    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = t('Publications');
    label.addEventListener('click', () => runGlitch(() => showSection('academic')));
    el.appendChild(label);

    const list = document.createElement('div');
    list.className = 'category-list';

    section.subs.forEach(sub => {
      const item = document.createElement('div');
      item.className = 'category-item accordion-item';
      item.innerHTML = `
        <div class="cat-label">${sub.label}</div>
        <div class="cat-arrow accordion-arrow">&#x002B;</div>
        <div class="accordion-body"></div>
      `;

      function toggle() {
        const isOpen = item.classList.contains('is-open');
        const arrow  = item.querySelector('.accordion-arrow');
        const body   = item.querySelector('.accordion-body');

        // Diğer açık accordion'ları kapat
        list.querySelectorAll('.accordion-item.is-open').forEach(other => {
          if (other === item) return;
          const otherArrow = other.querySelector('.accordion-arrow');
          const otherBody  = other.querySelector('.accordion-body');
          other.classList.remove('is-open');
          otherArrow.innerHTML = '&#x002B;';
          otherBody.style.maxHeight = '0';
          setTimeout(() => { otherBody.innerHTML = ''; }, 350);
        });

        if (isOpen) {
          item.classList.remove('is-open');
          arrow.innerHTML = '&#x002B;';
          body.style.maxHeight = '0';
          setTimeout(() => { body.innerHTML = ''; }, 350);
        } else {
          item.classList.add('is-open');
          arrow.innerHTML = '&#x2212;';
          body.innerHTML  = `<div class="accordion-content"><p class="empty-state" style="margin-top:16px;text-align:left;">${t(t('— coming soon —'))}</p></div>`;
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      }

      item.querySelector('.cat-label').addEventListener('click', toggle);
      item.querySelector('.accordion-arrow').addEventListener('click', toggle);
      list.appendChild(item);
    });

    el.appendChild(list);
    root.appendChild(el);
  });
}

// ─── Archive → Fremde Türen listesi ───────────────────────────────────────
function showArchiveSection(section) {
  runGlitch(() => {
    pushHash('academic/archive');
    const root = getPanelRoot();
    clearPanel();

    const el = document.createElement('div');
    el.className = 'panel';

    el.appendChild(makePanelNav([
      { label: t('Academic'), action: () => showSection('academic') },
      { label: section.label }
    ]));

    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = section.label;
    label.addEventListener('click', () => runGlitch(() => showSection('academic')));
    el.appendChild(label);

    const list = document.createElement('div');
    list.className = 'subcategory-list';

    section.subs.forEach(sub => {
      const item = document.createElement('div');
      item.className = 'subcat-item';
      item.innerHTML = `<div class="subcat-label">${sub.label}</div>`;
      item.addEventListener('click', () => showFremdeTueren(section));
      list.appendChild(item);
    });

    el.appendChild(list);
    root.appendChild(el);

    if (window.PortraitField && typeof window.PortraitField.show === 'function') {
      window.PortraitField.show();
    }
  });
}

// ─── Fremde Türen sayfası ─────────────────────────────────────────────────
const FREMDE_SECTIONS = [
  {
    title: 'Archive',
    items: [
      { label: 'Texts',         desc: 'Literature, poetry, stories, and written narratives related to Turkish migration to Germany.' },
      { label: 'Music',         desc: 'Albums, songs, records, and cassette tapes preserving sonic memories and cultural expressions.' },
      { label: 'Moving Images', desc: 'Films, television programmes, posters, video recordings, and visual representations of migration.' },
      { label: 'Printed Media', desc: 'Newspapers, magazines, brochures, and other printed materials documenting migration histories.' },
      { label: 'Voices',        desc: 'Interviews, testimonies, conversations, and audio recordings collected through oral history practices.' },
      { label: 'Documents',     desc: 'Letters, manuscripts, personal collections, and various archival materials.' },
      { label: 'Sources',       desc: 'Written, visual, and audiovisual references, bibliographies, and external archives.' }
    ]
  },
  {
    title: 'Research',
    items: [
      { label: 'Methods',   desc: 'Autoethnography · Oral History · Media Archaeology · Practice-Based Artistic Research · Marxist Research Methods' },
      { label: 'Theory',    desc: 'Marxist Theory · Memory Studies · Migration Studies · Media Theory · Spatial Theory' },
      { label: 'Practices', desc: 'Documentary Practices · Archival Reconstruction · Spatial Storytelling · Audiovisual Experiments · Interactive Media · Radio & Podcast Production · Digital Heritage · Worldbuilding' },
      { label: 'Outputs',   desc: 'PhD Project · Essays · Articles · Publications · Conference Papers · Lectures · Documents · Bibliographies' }
    ]
  },
  {
    title: 'Works',
    items: [
      { label: 'Films',             desc: 'Documentary Films · Video Essays' },
      { label: 'Audio',             desc: 'Radio Programmes · Podcasts · Sound Works' },
      { label: 'Installations',     desc: 'Multimedia Installations · Spatial Installations' },
      { label: 'Interactive Media', desc: 'XR Experiences · Interactive Narratives · Digital Archives' },
      { label: 'Games',             desc: 'Open World Environments · Narrative Experiments' },
      { label: 'Web',               desc: 'Websites · Online Platforms' },
      { label: 'Exhibitions',       desc: 'Exhibitions · Screenings · Presentations' }
    ]
  }
];

function showFremdeTueren(archiveSection) {
  runGlitch(() => {
    pushHash('academic/archive/fremde-tueren');
    const root = getPanelRoot();
    clearPanel();

    const el = document.createElement('div');
    el.className = 'panel';

    el.appendChild(makePanelNav([
      { label: t('Academic'), action: () => showSection('academic') },
      { label: t('Archive'),  action: () => showArchiveSection(archiveSection) },
      { label: 'Fremde Türen / El Kapıları' }
    ]));

    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = 'Fremde Türen / El Kapıları';
    label.addEventListener('click', () => runGlitch(() => showArchiveSection(archiveSection)));
    el.appendChild(label);

    // ─── Story · Shared History (timeline) — opening entry ───
    const story = document.createElement('div');
    story.className = 'category-item fremde-story-item';
    story.innerHTML = `
      <div class="cat-label">${t('Story · Timeline')}</div>
    `;
    story.addEventListener('click', () => openTimelineOverlay());
    el.appendChild(story);

    FREMDE_SECTIONS.forEach(sec => {
      const secItem = document.createElement('div');
      secItem.className = 'category-item fremde-sec-item';
      secItem.innerHTML = `
        <div class="cat-label">${t(sec.title)}</div>
        <div class="fremde-sec-body"></div>
      `;

      const body = secItem.querySelector('.fremde-sec-body');

      function buildBody() {
        if (body.children.length) return;
        const list = document.createElement('div');
        list.className = 'subcategory-list';
        sec.items.forEach(item => {
          const div = document.createElement('div');
          div.className = 'subcat-item';
          div.innerHTML = `
            <div class="subcat-label">${t(item.label)}</div>
            <div class="cat-desc">${t(item.desc)}</div>
          `;
          div.addEventListener('click', (e) => {
            e.stopPropagation();
            if (sec.title === 'Works' && item.label === 'Web') { openDossierOverlay(); return; }
            showFremdeTuerenItem(item, sec, archiveSection);
          });
          list.appendChild(div);
        });
        body.appendChild(list);
      }

      secItem.addEventListener('click', () => {
        buildBody();
        const isOpen = secItem.classList.contains('is-open');
        if (isOpen) {
          body.style.maxHeight = '0';
          secItem.classList.remove('is-open');
        } else {
          body.style.maxHeight = body.scrollHeight + 'px';
          secItem.classList.add('is-open');
        }
      });

      el.appendChild(secItem);
    });

    root.appendChild(el);
  });
}

// ─── Fremde Türen bölüm sayfası ───────────────────────────────────────────
function showFremdeTuerenSection(sec, archiveSection) {
  runGlitch(() => {
    const root = getPanelRoot();
    clearPanel();

    const el = document.createElement('div');
    el.className = 'panel';

    el.appendChild(makePanelNav([
      { label: t('Academic'),                    action: () => showSection('academic') },
      { label: t('Archive'),                     action: () => showArchiveSection(archiveSection) },
      { label: 'Fremde Türen / El Kapıları',  action: () => showFremdeTueren(archiveSection) },
      { label: t(sec.title) }
    ]));

    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = t(sec.title);
    label.addEventListener('click', () => showFremdeTueren(archiveSection));
    el.appendChild(label);

    const list = document.createElement('div');
    list.className = 'subcategory-list';

    sec.items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'subcat-item';
      div.innerHTML = `
        <div class="subcat-label">${t(item.label)}</div>
        <div class="cat-desc">${t(item.desc)}</div>
      `;
      div.addEventListener('click', () => {
        if (sec.title === 'Works' && item.label === 'Web') { openDossierOverlay(); return; }
        showFremdeTuerenItem(item, sec, archiveSection);
      });
      list.appendChild(div);
    });

    el.appendChild(list);
    root.appendChild(el);
  });
}

// ─── Fremde Türen alt öğe sayfası (coming soon) ───────────────────────────
function showFremdeTuerenItem(item, sec, archiveSection) {
  runGlitch(() => {
    const root = getPanelRoot();
    clearPanel();

    const el = document.createElement('div');
    el.className = 'panel';

    el.appendChild(makePanelNav([
      { label: t('Academic'),                    action: () => showSection('academic') },
      { label: t('Archive'),                     action: () => showArchiveSection(archiveSection) },
      { label: 'Fremde Türen / El Kapıları',  action: () => showFremdeTueren(archiveSection) },
      { label: t(sec.title),                  action: () => showFremdeTuerenSection(sec, archiveSection) },
      { label: t(item.label) }
    ]));

    const label = document.createElement('div');
    label.className = 'sec-label sec-label--home';
    label.textContent = t(item.label);
    label.addEventListener('click', () => showFremdeTuerenSection(sec, archiveSection));
    el.appendChild(label);

    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = t('— coming soon —');
    el.appendChild(empty);

    root.appendChild(el);
  });
}

// ─── Timeline overlay (Shared History) ────────────────────────────────────
function openTimelineOverlay() {
  if (document.querySelector('.timeline-overlay')) return;
  const ov = document.createElement('div');
  ov.className = 'timeline-overlay';
  ov.innerHTML =
    '<button class="timeline-close" aria-label="' + t('Back to archive') + '">&larr; ' + t('BACK TO ARCHIVE') + '</button>' +
    '<iframe class="timeline-frame" src="fremde/timeline.html" title="Shared History Timeline" loading="lazy"></iframe>';
  const close = () => ov.remove();
  ov.querySelector('.timeline-close').addEventListener('click', close);
  document.addEventListener('keydown', function esc(e){ if(e.key==='Escape'){ close(); document.removeEventListener('keydown', esc); } });
  document.body.appendChild(ov);
}

// ─── Dossier overlay (El Kapıları timeline + dossier + 3D takeover) ───────
function openDossierOverlay() {
  if (document.querySelector('.timeline-overlay')) return;
  const ov = document.createElement('div');
  ov.className = 'timeline-overlay';
  ov.innerHTML =
    '<button class="timeline-close" aria-label="' + t('Back to archive') + '">&larr; ' + t('BACK TO ARCHIVE') + '</button>' +
    '<iframe class="timeline-frame" src="fremde/dossier.html" title="El Kapıları — Timeline + Dossier" loading="lazy"></iframe>';
  const close = () => ov.remove();
  ov.querySelector('.timeline-close').addEventListener('click', close);
  document.addEventListener('keydown', function esc(e){ if(e.key==='Escape'){ close(); document.removeEventListener('keydown', esc); } });
  document.body.appendChild(ov);
}