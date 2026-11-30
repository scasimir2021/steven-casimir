(() => {
  const menu = document.querySelector('[data-menu]');
  const panel = document.querySelector('[data-mobile-panel]');
  if (menu && panel) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      panel.dataset.open = String(open);
    });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', 'false'); panel.dataset.open = 'false';
    }));
  }
  const filterRoot = document.querySelector('[data-filter-root]');
  if (filterRoot) {
    const cards = [...filterRoot.querySelectorAll('[data-work-card]')];
    const buttons = [...document.querySelectorAll('[data-filter]')];
    const input = document.querySelector('[data-search]');
    const count = document.querySelector('[data-result-count]');
    const empty = document.querySelector('[data-empty]');
    let category = 'all';
    const update = () => {
      const q = (input?.value || '').trim().toLowerCase(); let visible = 0;
      cards.forEach(card => {
        const pass = (category === 'all' || card.dataset.category === category) && card.textContent.toLowerCase().includes(q);
        card.hidden = !pass;
        if (pass) visible++;
      });
      if (count) count.textContent = String(visible);
      if (empty) empty.style.display = visible ? 'none' : 'block';
    };
    buttons.forEach(b => b.addEventListener('click', () => {
      category = b.dataset.filter;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === b)));
      update();
    }));
    input?.addEventListener('input', update);update();
  }
  const sectionLinks = document.querySelectorAll('.sidebar a[href^="#"]');
  if ('IntersectionObserver' in window && sectionLinks.length) {
    const lookup = new Map([...sectionLinks].map(a => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){sectionLinks.forEach(a=>a.classList.remove('active'));lookup.get(e.target.id)?.classList.add('active')}}), {rootMargin:'-15% 0px -68% 0px'});
    lookup.forEach((link,id)=>{const el=document.getElementById(id);if(el)obs.observe(el)});
  }
})();
