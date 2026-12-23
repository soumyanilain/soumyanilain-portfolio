/**
 * themePicker.js — Color theme and light/dark mode selector
 *
 * Toggles the dropdown behind the palette button in the top nav. It holds:
 *   • five color swatches, which set `data-theme` on <html> (CSS swaps the
 *     accent colors), saved in localStorage as 'portfolio-theme'
 *   • an Auto / Light / Dark switch, which sets `data-mode` on <html> (CSS
 *     swaps to the dark palette), saved as 'portfolio-mode'. Auto follows the
 *     visitor's device setting and updates live if it changes.
 *
 * The inline script in <head> applies both before the page paints; this
 * module takes over after load.
 */

const THEME_KEY = 'portfolio-theme';
const MODE_KEY = 'portfolio-mode';
const DEFAULT_THEME = 'forest';
const MODES = ['auto', 'light', 'dark'];

function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; /* localStorage may be disabled in private windows */
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

export function initThemePicker() {
  const toggle = document.getElementById('themeToggle');
  const options = document.getElementById('themeOptions');
  if (!toggle || !options) return;

  const swatches = options.querySelectorAll('.theme-swatch');
  const modeButtons = options.querySelectorAll('.theme-mode');
  const root = document.documentElement;
  const systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(name) {
    const theme = name || DEFAULT_THEME;
    if (theme === DEFAULT_THEME) {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    swatches.forEach((sw) => sw.classList.toggle('active', sw.dataset.theme === theme));
    save(THEME_KEY, theme);
  }

  let mode = MODES.includes(load(MODE_KEY)) ? load(MODE_KEY) : 'auto';
  function applyMode(next) {
    mode = next;
    const dark = mode === 'dark' || (mode === 'auto' && Boolean(systemDark && systemDark.matches));
    root.setAttribute('data-mode', dark ? 'dark' : 'light');
    modeButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.modeOption === mode)));
    save(MODE_KEY, mode);
  }

  function close() {
    options.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  // Apply saved choices on load
  applyTheme(load(THEME_KEY));
  applyMode(mode);

  // In Auto, follow the device if it switches between light and dark
  systemDark?.addEventListener?.('change', () => {
    if (mode === 'auto') applyMode('auto');
  });

  // Toggle dropdown
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = options.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Swatch and mode clicks
  swatches.forEach((sw) => {
    sw.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(sw.dataset.theme);
      close();
    });
  });
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyMode(btn.dataset.modeOption);
      close();
    });
  });

  // Close on outside click or Escape
  document.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
