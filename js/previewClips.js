/**
 * previewClips.js — Short clips of the live apps on the project cards
 *
 * Each screenshot link can name a clip in `data-clip`. Hovering a card (or
 * reaching its links with the keyboard) plays the clip, silent and looping,
 * over the screenshot; leaving brings the screenshot back. A clip is only
 * downloaded the first time its card is hovered.
 *
 * Off on touch screens, which have no hover, and for visitors who prefer
 * reduced motion or have data saver on. They keep the screenshots.
 */

const HOVER_DELAY_MS = 150; // so passing over a card doesn't download its clip

export function initPreviewClips() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!canHover || navigator.connection?.saveData) return;

  document.querySelectorAll('.project-shot[data-clip]').forEach((shot) => {
    const card = shot.closest('.project-card');
    const frame = shot.querySelector('.project-shot-frame');
    if (!card || !frame) return;

    let video = null;
    let timer = 0;
    let active = false;

    function play() {
      if (!active || reducedMotion.matches) return;
      if (!video) {
        video = document.createElement('video');
        video.className = 'project-clip';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.tabIndex = -1;
        video.src = shot.dataset.clip;
        // Show it only once frames are moving, so a slow or missing clip leaves the screenshot
        video.addEventListener('playing', () => { if (active) video.classList.add('is-playing'); });
        frame.appendChild(video);
      }
      video.currentTime = 0;
      video.play().catch(() => {}); // interrupted or blocked: the screenshot stays
    }

    function start() {
      if (active) return;
      active = true;
      timer = setTimeout(play, HOVER_DELAY_MS);
    }

    function stop() {
      if (card.matches(':hover') || card.querySelector(':focus-visible')) return;
      active = false;
      clearTimeout(timer);
      video?.classList.remove('is-playing');
      video?.pause();
    }

    card.addEventListener('mouseenter', start);
    card.addEventListener('mouseleave', stop);
    card.addEventListener('focusin', (event) => { if (event.target.matches(':focus-visible')) start(); });
    card.addEventListener('focusout', () => setTimeout(stop));
  });
}
