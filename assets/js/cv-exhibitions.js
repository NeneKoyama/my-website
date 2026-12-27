(() => {
  const modal = document.getElementById('cv-image-dialog');
  if (!modal || typeof modal.showModal !== 'function') return;
  const full = modal.querySelector('#cv-image-full');
  const title = modal.querySelector('#cv-image-title');
  const label = modal.querySelector('#cv-image-label');
  const credit = modal.querySelector('#cv-image-credit');
  const prev = modal.querySelector('[data-prev]');
  const next = modal.querySelector('[data-next]');
  let group = [], current = 0, origin = null;
  const show = (index) => {
    current = (index + group.length) % group.length;
    const link = group[current];
    full.src = link.href;
    full.alt = link.querySelector('img').alt;
    title.textContent = link.dataset.title;
    label.textContent = link.dataset.label + (group.length > 1 ? '  ' + (current + 1) + ' / ' + group.length : '');
    credit.textContent = link.dataset.credit ? modal.dataset.sourceLabel + link.dataset.credit : '';
    prev.hidden = next.hidden = group.length < 2;
  };
  document.addEventListener('click', ev => {
    const link = ev.target.closest('a[data-cv-poster]');
    if (!link || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    origin = link;
    group = [...link.closest('.cv-entry-posters').querySelectorAll('a[data-cv-poster]')];
    show(group.indexOf(link));
    modal.showModal();
  });
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  modal.querySelector('[data-close]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) modal.close();
  });
  modal.addEventListener('keydown', e => {
    if (group.length < 2) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  modal.addEventListener('close', () => { full.removeAttribute('src'); if (origin) origin.focus(); });
})();
