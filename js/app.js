(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  let lang = localStorage.getItem('portfolio-language') || 'en';
  let activeFilter = 'all';
  let galleryItems = [];
  let lightboxIndex = 0;

  const applyLanguage = () => {
    const dict = window.PORTFOLIO_TRANSLATIONS?.[lang] || window.PORTFOLIO_TRANSLATIONS.en;
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value) el.textContent = value;
    });
    const switcher = $('#language-switch');
    if (switcher) switcher.textContent = lang === 'en' ? 'ES' : 'EN';
    const location = $('#location-text');
    if (location) location.textContent = lang === 'en' ? 'Andalusia, Spain' : 'Andalucía, España';
    const availability = $('#availability-text');
    if (availability) availability.textContent = lang === 'en' ? 'Open to opportunities' : 'Disponible para oportunidades';
    renderGallery();
  };

  const renderGallery = () => {
    const grid = $('#work-grid');
    if (!grid) return;
    const items = galleryItems.filter(item => activeFilter === 'all' || (item.categories || []).includes(activeFilter));
    if (!items.length) {
      grid.innerHTML = `<article class="empty-state"><h3>${lang === 'en' ? 'Your selected work will appear here' : 'Aquí aparecerán tus trabajos seleccionados'}</h3><p>${lang === 'en' ? 'No artwork has been added to this category yet.' : 'Todavía no se han añadido trabajos a esta categoría.'}</p></article>`;
      return;
    }
    grid.innerHTML = items.map((item, index) => {
      const title = item.title?.[lang] || item.title?.en || 'Untitled';
      const category = item.categoryLabel?.[lang] || item.categoryLabel?.en || '';
      const image = item.image ? `<img src="${item.image}" alt="${escapeHtml(item.alt?.[lang] || item.alt?.en || title)}" loading="lazy">` : `<div class="work-placeholder">${escapeHtml(title)}</div>`;
      return `<button class="work-card" type="button" data-gallery-index="${index}" aria-label="${escapeHtml(title)}">${image}<span class="work-card-meta"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(category)}</small></span></button>`;
    }).join('');
    $$('.work-card', grid).forEach(btn => btn.addEventListener('click', () => openLightbox(Number(btn.dataset.galleryIndex))));
  };

  const escapeHtml = str => String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const openLightbox = index => {
    const item = galleryItems.filter(item => activeFilter === 'all' || (item.categories || []).includes(activeFilter))[index];
    if (!item?.image) return;
    lightboxIndex = index;
    const box = $('#lightbox');
    $('#lightbox-image').src = item.image;
    $('#lightbox-image').alt = item.alt?.[lang] || item.alt?.en || '';
    $('#lightbox-caption').textContent = item.title?.[lang] || item.title?.en || '';
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };
  const closeLightbox = () => {
    const box = $('#lightbox');
    if (!box) return;
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };
  const moveLightbox = direction => {
    const visible = galleryItems.filter(item => activeFilter === 'all' || (item.categories || []).includes(activeFilter));
    if (!visible.length) return;
    lightboxIndex = (lightboxIndex + direction + visible.length) % visible.length;
    const item = visible[lightboxIndex];
    $('#lightbox-image').src = item.image;
    $('#lightbox-image').alt = item.alt?.[lang] || item.alt?.en || '';
    $('#lightbox-caption').textContent = item.title?.[lang] || item.title?.en || '';
  };

  const initMenus = () => {
    $$('.nav-trigger').forEach(button => button.addEventListener('click', () => {
      const menu = button.nextElementSibling;
      const isOpen = menu.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
    }));
    $$('.dropdown [data-filter]').forEach(link => link.addEventListener('click', () => {
      activeFilter = link.dataset.filter;
      $$('.filter-button').forEach(b => b.classList.toggle('active', b.dataset.filter === activeFilter));
      renderGallery();
    }));
    const menuToggle = $('.menu-toggle');
    if (menuToggle) menuToggle.addEventListener('click', () => {
      const nav = $('.main-nav');
      const open = nav.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  };

  const init = async () => {
    $('#year') && ($('#year').textContent = new Date().getFullYear());
    try {
      const response = await fetch((location.pathname.includes('/projects/') ? '../' : '') + 'data/portfolio.json');
      if (response.ok) {
        const data = await response.json();
galleryItems = data.works || [];

const heroImage = $('#hero-image');
if (heroImage && data.heroImage) {
  heroImage.src = (location.pathname.includes('/projects/') ? '../' : '') + data.heroImage;
}
      }
    } catch (e) { console.warn('Portfolio data could not be loaded.', e); }

    $$('.filter-button').forEach(button => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      $$('.filter-button').forEach(b => b.classList.toggle('active', b === button));
      renderGallery();
    }));
    $('#language-switch')?.addEventListener('click', () => {
      lang = lang === 'en' ? 'es' : 'en';
      localStorage.setItem('portfolio-language', lang);
      applyLanguage();
    });
    $('#copy-email')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('pedrocarballalredondo@gmail.com');
        $('#copy-feedback').textContent = lang === 'en' ? 'Email copied.' : 'Correo copiado.';
      } catch {
        $('#copy-feedback').textContent = 'pedrocarballalredondo@gmail.com';
      }
    });
    $('#lightbox-close')?.addEventListener('click', closeLightbox);
    $('#lightbox-prev')?.addEventListener('click', () => moveLightbox(-1));
    $('#lightbox-next')?.addEventListener('click', () => moveLightbox(1));
    $('#lightbox')?.addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeLightbox();
      if ($('#lightbox')?.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') moveLightbox(-1);
        if (e.key === 'ArrowRight') moveLightbox(1);
      }
    });
    initMenus();
    applyLanguage();
  };
  document.addEventListener('DOMContentLoaded', init);
})();
