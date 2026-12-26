const REPO = 'ToyZ-95/orbit-launcher-releases';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The page takes on the colors of the home in the middle. */
function initHomes() {
  const row = document.getElementById('homes');
  const homes = [...row.querySelectorAll('.home')];
  const root = document.documentElement.style;
  const bar = document.querySelector('meta[name="theme-color"]');
  let now = -1;

  function show(index) {
    if (index === now) return;
    homes[now]?.classList.remove('is-now');
    now = index;
    const home = homes[index];
    home.classList.add('is-now');
    const [bg, ink, accent, onAccent] = home.dataset.colors.split(' ');
    root.setProperty('--bg', bg);
    root.setProperty('--ink', ink);
    root.setProperty('--accent', accent);
    root.setProperty('--on-accent', onAccent);
    bar.content = bg;
  }

  function nearest() {
    const middle = row.scrollLeft + row.clientWidth / 2;
    let best = 0;
    homes.forEach((home, i) => {
      const away = (h) => Math.abs(h.offsetLeft - row.offsetLeft + h.offsetWidth / 2 - middle);
      if (away(home) < away(homes[best])) best = i;
    });
    return best;
  }

  function go(index, smooth = !still) {
    const home = homes[Math.max(0, Math.min(homes.length - 1, index))];
    row.scrollTo({
      left: home.offsetLeft - row.offsetLeft - (row.clientWidth - home.offsetWidth) / 2,
      behavior: smooth ? 'smooth' : 'instant',
    });
  }

  let waiting = false;
  row.addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      show(nearest());
    });
  }, { passive: true });
  row.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    go(now + step);
  });
  homes.forEach((home, i) => home.addEventListener('click', () => go(i)));
  document.getElementById('prev').addEventListener('click', () => go(now - 1));
  document.getElementById('next').addEventListener('click', () => go(now + 1));
  // One with others on both sides, so it is plain that the row moves.
  const first = homes.indexOf(document.getElementById('first'));
  go(first, false);
  show(first);
}

/** On a phone, a button at the bottom while neither of the others is seen. */
function initDock() {
  const dock = document.getElementById('dock');
  const seen = new Set();
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    dock.hidden = seen.size > 0;
  });
  watch.observe(document.getElementById('hero-download'));
  watch.observe(document.getElementById('download'));
}

/** The kind of processor in this phone. Anything unknown gets the usual one. */
async function detectAbi() {
  try {
    const hints = await navigator.userAgentData?.getHighEntropyValues(['architecture', 'bitness', 'platform']);
    if (hints?.platform === 'Android') {
      if (hints.architecture === 'x86') return 'x86_64';
      if (hints.architecture === 'arm' && hints.bitness === '32') return 'armeabi-v7a';
      if (hints.architecture === 'arm') return 'arm64-v8a';
    }
  } catch {
    // Not every browser tells.
  }
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) {
    if (/armv7|armeabi/.test(ua) && !/arm64|aarch64|armv8/.test(ua)) return 'armeabi-v7a';
    if (/x86_64|x64/.test(ua)) return 'x86_64';
  }
  return 'arm64-v8a';
}

/** Points the buttons at the newest file. Without it they lead to GitHub. */
async function loadRelease() {
  try {
    const response = await fetch('./latest.json', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    const wanted = await detectAbi();
    const abi = data.apks?.[wanted] ? wanted : data.defaultAbi;
    const file = data.apks?.[abi] ?? data;
    if (!file.apkUrl?.startsWith(`https://github.com/${REPO}/`)) return;
    const size = Math.round(file.sizeBytes / 1024 / 1024);
    document.querySelectorAll('.js-download').forEach((a) => { a.href = file.apkUrl; });
    document.querySelectorAll('.js-meta').forEach((p) => {
      p.textContent = `Version ${data.version}, ${size} MB, for Android 7.0 and later`;
    });
    document.querySelector('.js-sha').textContent = `${file.sha256} (${abi})`;
  } catch {
    // The links in the page still work.
  }
}

initHomes();
initDock();
loadRelease();
