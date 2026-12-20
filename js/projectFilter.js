/**
 * projectFilter.js — Filter buttons for the Projects section
 *
 * Each project card lists its areas in `data-categories` (for example
 * "ml data cloud"). Clicking a button hides the cards outside that area and
 * updates the count line. The counts on the buttons are worked out from the
 * cards, so adding a project only means adding its card.
 *
 * The button row ships with the `hidden` attribute, so visitors without
 * JavaScript never see buttons that do nothing. This module reveals it.
 * It also fills in any element marked `data-project-count` (the "live
 * projects" number in About) with the number of project cards.
 */

export function initProjectFilter() {
  const group = document.querySelector('.project-filters');
  const cards = [...document.querySelectorAll('.projects-grid .project-card')];
  if (!group || !cards.length) return;

  const buttons = [...group.querySelectorAll('.project-filter')];
  const countLine = document.querySelector('.project-count');
  const total = cards.length;
  const categoriesOf = (card) => (card.dataset.categories || '').split(/\s+/).filter(Boolean);
  const matches = (card, filter) => filter === 'all' || categoriesOf(card).includes(filter);

  // Keep the About "live projects" number in step with the cards
  document.querySelectorAll('[data-project-count]').forEach((el) => { el.textContent = total; });

  // Fill in the number on each button
  buttons.forEach((button) => {
    const badge = button.querySelector('.project-filter-count');
    if (badge) badge.textContent = cards.filter((card) => matches(card, button.dataset.filter)).length;
  });

  function apply(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const visible = matches(card, filter);
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (countLine) {
      countLine.textContent = filter === 'all'
        ? `${total} projects · every one is live`
        : `Showing ${shown} of ${total}`;
    }
  }

  group.addEventListener('click', (event) => {
    const button = event.target.closest('.project-filter');
    if (button) apply(button.dataset.filter);
  });

  apply('all');
  group.hidden = false;
}
