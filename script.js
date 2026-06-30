const header = document.querySelector('.site-header');
const tabButtons = Array.from(document.querySelectorAll('.tab-button'));
const panels = Array.from(document.querySelectorAll('.tab-panel'));
function setHeaderState() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

function activateTab(id, shouldScroll) {
  tabButtons.forEach(function(button) {
    const active = button.dataset.tab === id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });

  panels.forEach(function(panel) {
    const active = panel.id === id;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });

  if (shouldScroll) {
    document.querySelector('.workspace-tabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

tabButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    const id = button.dataset.tab;
    history.replaceState(null, '', '#' + id);
    activateTab(id, true);
  });
});

window.addEventListener('scroll', setHeaderState, { passive: true });
window.addEventListener('hashchange', function() {
  const id = location.hash.replace('#', '');
  if (document.getElementById(id) && ['interiors', 'services', 'contacts'].includes(id)) {
    activateTab(id, true);
  }
});

if (location.hash) {
  const initial = location.hash.replace('#', '');
  if (document.getElementById(initial) && ['interiors', 'services', 'contacts'].includes(initial)) {
    activateTab(initial, false);
  }
}

setHeaderState();
