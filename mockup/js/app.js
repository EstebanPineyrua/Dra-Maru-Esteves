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
  document.querySelectorAll(`[${panelAttr}]`).forEach(p => {
    p.style.display = p.getAttribute(panelAttr) === target ? '' : 'none';
  });
}
