// Dra. Maru Esteves — mockup interactions (visual only, no backend/business logic)

function toggleMobileMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

function selectCard(el, groupSelector) {
  document.querySelectorAll(groupSelector).forEach(n => n.classList.remove('selected'));
  el.classList.add('selected');
  const continueBtn = document.querySelector('[data-continue]');
  if (continueBtn) continueBtn.removeAttribute('disabled');
}

function setTab(el, groupSelector, panelAttr) {
  document.querySelectorAll(groupSelector).forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  const target = el.getAttribute('data-target');
  const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));
  const current = panels.find(p => p.style.display !== 'none');
  const next = panels.find(p => p.getAttribute(panelAttr) === target);
  if (!next || next === current) return;

  if (!current) { next.style.display = ''; next.classList.add('cat-panel'); return; }

  current.classList.add('cat-panel', 'fade-out');
  setTimeout(() => {
    current.style.display = 'none';
    current.classList.remove('fade-out');
    next.style.display = '';
    next.classList.add('cat-panel', 'fade-out');
    requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove('fade-out')));
  }, 160);
}
