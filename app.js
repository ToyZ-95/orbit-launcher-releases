const SCREENS = [
  {
    src: 'assets/screenshots/home-screen.jpg',
    caption: 'Home Screen',
    tag: '01 / 07 • HOME EXPERIENCE',
    title: 'Focus-First Home Screen',
    desc: 'Your wallpaper breathes behind an adaptive stacked clock, live battery & date chip, time-of-day greeting, and a clean vertical list of your favorite apps and folders. Swipe up or left to open the drawer; swipe down for notifications.',
    bullets: [
      'Long-press clock to reposition vertically on your home screen',
      'Reorderable favorites and animated folder popups',
      'Work profile & cloned app disambiguation built in'
    ]
  },
  {
    src: 'assets/screenshots/clock-customization.jpg',
    caption: 'Clock Studio (23 Styles)',
    tag: '02 / 07 • CLOCK STUDIO',
    title: '23 Clock Styles with Live Studio Controls',
    desc: 'Preview changes in real time across Niagara Stacked, Digital Blocks, Material You, Nothing, Pixel, OnePlus, iOS, Futurism, and custom analog faces—then fine-tune alignment, scale, weight, opacity, and format.',
    bullets: [
      'Scale from 0.7× to 1.3× and font weight from W100 to W900',
      'Left, Center, or Right alignment with 12h/24h & AM/PM toggles',
      'Optional date, battery level, and opacity slider (25%–100%)'
    ]
  },
  {
    src: 'assets/screenshots/favorites-and-folders.jpg',
    caption: 'Favorites & Folders',
    tag: '03 / 07 • FAVORITES & FOLDERS',
    title: 'Organize Apps & Custom Folders Your Way',
    desc: 'Pin only the apps you truly need on Home, drag to reorder them anytime, and group related apps into named folders with custom icons.',
    bullets: [
      'Separate Reorder and Select App tabs for effortless editing',
      'Create custom folders with tailored icons from icon packs',
      'Filter apps instantly while curating your home list'
    ]
  },
  {
    src: 'assets/screenshots/app-drawer.jpg',
    caption: 'A–Z Wave Drawer',
    tag: '04 / 07 • APP DRAWER',
    title: 'Interactive A–Z Wave Alphabet Rail',
    desc: 'Glide through every installed app with one hand using the haptic A–Z + # wave rail. Newly installed or removed apps sync immediately.',
    bullets: [
      'Fluid wave displacement with haptic feedback & floating letter bubble',
      'Independent drawer font size, font weight, icon scale & padding',
      'Optional screen-time chips & hidden apps manager'
    ]
  },
  {
    src: 'assets/screenshots/universal-search.jpg',
    caption: 'Universal Search',
    tag: '05 / 07 • UNIVERSAL SEARCH',
    title: 'Instant Search Beyond Just Apps',
    desc: 'Launch apps with fuzzy matching, solve math or unit conversions inline, jump straight into system settings, message contacts, or trigger instant in-app searches.',
    bullets: [
      'Quick Actions for YouTube, Instagram, Facebook, X, LinkedIn & more',
      'Direct phone & WhatsApp contacts plus Android app shortcuts',
      'Configurable initial result limits with Show More / Show Less'
    ]
  },
  {
    src: 'assets/screenshots/search-settings.jpg',
    caption: 'Search Controls',
    tag: '06 / 07 • SEARCH CONTROLS',
    title: 'Granular Control Over Every Search Source',
    desc: 'Open Search Settings directly from the search bar anytime to decide which sources appear and how many results show before expanding.',
    bullets: [
      'Adjust initial search result limit with a live slider',
      'Toggle System Settings, Contacts, Shortcuts & Quick Actions',
      'Optionally include hidden apps or auto-open the keyboard'
    ]
  },
  {
    src: 'assets/screenshots/launcher-settings.jpg',
    caption: 'Launcher Settings Hub',
    tag: '07 / 07 • SETTINGS HUB',
    title: 'Every Customization, Searchable in One Place',
    desc: 'From 12 theme presets and dynamic wallpaper color extraction to third-party icon packs, 12 Google Fonts, screen transitions, and immersive mode—everything is seconds away.',
    bullets: [
      'Dynamic Vibrant, Muted, and Deep theming from your wallpaper',
      '4 transition styles (Fade & Scale, Slide & Parallax, Slide Up, Instant)',
      'Forced maximum display refresh rate & factory reset option'
    ]
  }
];

function initHeroSwitcher() {
  const previewImg = document.getElementById('hero-preview-img');
  const chips = document.querySelectorAll('[data-hero-src]');
  if (!previewImg || !chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const nextSrc = chip.getAttribute('data-hero-src');
      const nextAlt = chip.getAttribute('data-hero-alt');
      if (!nextSrc) return;

      previewImg.src = nextSrc;
      if (nextAlt) previewImg.alt = nextAlt;

      chips.forEach((btn) => btn.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });
}

function initWalkthrough(openLightboxAt) {
  const tabs = Array.from(document.querySelectorAll('.tour-tab'));
  const panel = document.getElementById('tour-panel');
  const img = document.getElementById('tour-image');
  const tag = document.getElementById('tour-tag');
  const title = document.getElementById('tour-title');
  const desc = document.getElementById('tour-desc');
  const bullets = document.getElementById('tour-bullets');
  const zoomBtn = document.getElementById('tour-zoom-btn');

  if (!tabs.length || !panel || !img || !tag || !title || !desc || !bullets) return;

  let currentIndex = 0;

  function renderSlide(index) {
    const item = SCREENS[index];
    if (!item) return;
    currentIndex = index;

    tabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      if (active) panel.setAttribute('aria-labelledby', tab.id);
    });

    img.src = item.src;
    img.alt = item.title;
    tag.textContent = item.tag;
    title.textContent = item.title;
    desc.textContent = item.desc;

    bullets.replaceChildren(
      ...item.bullets.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      })
    );
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.index);
      renderSlide(idx);
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = (Number(tab.dataset.index) + delta + tabs.length) % tabs.length;
      renderSlide(next);
      tabs[next].focus();
    });
  });

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => openLightboxAt(currentIndex));
  }
}

function initLightbox() {
  const dialog = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const galleryButtons = document.querySelectorAll('[data-gallery-index]');

  if (!dialog || !img || !caption) return () => {};

  let activeIndex = 0;

  function showIndex(index) {
    activeIndex = (index + SCREENS.length) % SCREENS.length;
    const item = SCREENS[activeIndex];
    img.src = item.src;
    img.alt = item.caption;
    caption.textContent = `${item.caption} (${activeIndex + 1} / ${SCREENS.length})`;
  }

  function openAt(index) {
    showIndex(index);
    if (!dialog.open) dialog.showModal();
  }

  galleryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openAt(Number(btn.getAttribute('data-gallery-index')));
    });
  });

  closeBtn?.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => showIndex(activeIndex - 1));
  nextBtn?.addEventListener('click', () => showIndex(activeIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showIndex(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showIndex(activeIndex + 1);
    }
  });

  return openAt;
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

async function hydrateReleaseState() {
  try {
    const response = await fetch('./latest.json', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (!data || data.status === 'coming_soon' || !data.apkUrl || !data.version) {
      return;
    }

    const heroCta = document.getElementById('primary-cta');
    const heroLabel = document.getElementById('primary-cta-label');
    const heroNote = document.getElementById('release-meta-note');
    const statusText = document.getElementById('release-status-text');
    const releaseBtn = document.getElementById('release-download-btn');
    const releaseBtnLabel = document.getElementById('release-download-label');
    const detailsRow = document.getElementById('release-details-row');
    const metaVersion = document.getElementById('meta-version');
    const metaSize = document.getElementById('meta-size');
    const metaSha = document.getElementById('meta-sha');

    if (heroCta && heroLabel) {
      heroCta.classList.remove('is-coming-soon');
      heroCta.removeAttribute('aria-disabled');
      heroCta.href = data.apkUrl;
      heroLabel.textContent = `Download Orbit v${data.version} APK`;
    }

    if (heroNote) {
      heroNote.textContent = `Latest build v${data.version} (${formatBytes(data.sizeBytes)}) • Signed Universal Android APK`;
    }

    if (statusText) {
      statusText.textContent = `LATEST RELEASE • v${data.version} AVAILABLE`;
    }

    if (releaseBtn && releaseBtnLabel) {
      releaseBtn.classList.remove('is-coming-soon');
      releaseBtn.href = data.apkUrl;
      releaseBtn.removeAttribute('target');
      releaseBtnLabel.textContent = `Download v${data.version} APK`;
    }

    if (detailsRow && metaVersion && metaSize && metaSha) {
      detailsRow.hidden = false;
      metaVersion.textContent = `v${data.version}${data.buildNumber ? ` (${data.buildNumber})` : ''}`;
      metaSize.textContent = formatBytes(data.sizeBytes);
      metaSha.textContent = data.sha256 ? `${data.sha256.slice(0, 16)}…` : 'Verified';
    }
  } catch {
    // Keep Coming Soon state when offline or manifest is not yet published.
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroSwitcher();
  const openLightboxAt = initLightbox();
  initWalkthrough(openLightboxAt);
  initScrollReveal();
  hydrateReleaseState();
});
