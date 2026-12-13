/* Mobile layout for the campaign page (screens up to 768px wide). */
(function () {
  // 1. Correct the viewport so phones stop showing a shrunken desktop page
  var vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement('meta');
    vp.name = 'viewport';
    document.head.appendChild(vp);
  }
  vp.setAttribute('content', 'width=device-width, initial-scale=1.0');

  // 2. Mobile styles (screens up to 768px only)
  var css = `
  .m-menu-btn { display: none; }

  @media screen and (max-width: 768px) {
    body { padding-top: 0 !important; }
    img { max-width: 100%; }
    .container { width: 100% !important; padding-left: 16px !important; padding-right: 16px !important; box-sizing: border-box; }
    .section { padding-top: 36px !important; padding-bottom: 36px !important; }
    .section-title { font-size: 1.5rem !important; line-height: 1.3; }
    .section-subtitle { font-size: 0.95rem !important; }

    /* Header and menu */
    .navbar { position: sticky !important; top: 0 !important; padding: 10px 14px !important; box-sizing: border-box; }
    .nav-container { flex-wrap: wrap !important; gap: 0 !important; }
    .m-menu-btn { display: block; background: none; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 22px; line-height: 1; padding: 8px 12px; color: #0f172a; cursor: pointer; }
    .nav-links { display: none !important; }
    .navbar.m-open .nav-links { display: flex !important; flex-direction: column !important; align-items: stretch !important; width: 100%; gap: 0 !important; margin-top: 10px !important; max-height: calc(100vh - 80px); overflow-y: auto; }
    .nav-links li { display: block; width: 100%; border-top: 1px solid #f1f5f9; }
    .nav-links li a { display: block; padding: 12px 4px; font-size: 15px; }
    .nav-dropdown, .lang-dropdown-wrapper { display: block !important; position: static !important; margin: 0; }
    .dropdown-toggle, .lang-dropdown-btn { width: 100%; justify-content: center; margin: 8px 0; padding: 10px !important; }
    .dropdown-menu-nav, .lang-dropdown-menu { position: static !important; width: 100%; min-width: 0 !important; box-shadow: none !important; }

    /* Hero */
    .hero { padding: 32px 0 !important; min-height: 0 !important; }
    .hero-container { display: flex !important; flex-direction: column !important; align-items: center; text-align: center; gap: 20px; }
    .hero-text h1 { font-size: 1.9rem !important; line-height: 1.25; }
    .hero-slogan { font-size: 1.05rem !important; }
    .hero-tagline { font-size: 0.95rem !important; }
    .hero .badge { font-size: 0.7rem !important; display: inline-block; }
    .candidate-img-circle { width: 230px !important; height: 230px !important; margin: 0 auto; }
    .candidate-img { width: 100% !important; height: 100% !important; object-fit: cover; border-radius: 50%; }

    /* One column for cards and grids */
    .cards-grid,
    .preparedness-card > div,
    .campaign-media-section .container > div,
    #contact .container > div { grid-template-columns: 1fr !important; }
    .card h3 { font-size: 1.1rem !important; }
    .card p, .accordion-body p { font-size: 0.95rem !important; line-height: 1.6; }
    .accordion-header { font-size: 0.95rem !important; text-align: left; gap: 10px; }

    /* Manifesto */
    .parchment-paper { width: 100% !important; box-sizing: border-box; padding: 30px 16px; font-size: 0.95rem; }
    .btn-live-townhall { font-size: 1rem; padding: 12px 20px; }

    /* Countdown */
    .countdown-container { flex-wrap: nowrap !important; gap: 6px !important; }
    .countdown-box { flex: 1; min-width: 0 !important; padding: 12px 2px !important; }
    .countdown-box span:first-child { font-size: 1.5rem !important; }
    .countdown-box span:last-child { font-size: 0.65rem !important; }
    .preparedness-card { padding: 16px !important; }

    /* Slideshow */
    .ad-slides-container { height: 430px !important; }
    .campaign-ad-slide > div { padding: 16px !important; }

    /* Downloads: show whole designs instead of cropping them */
    .campaign-media-section img { height: auto !important; object-fit: contain !important; }

    /* Keep the chat button from covering the footer */
    .footer { padding-bottom: 80px !important; }
  }`;
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // 3. Menu button
  var nav = document.querySelector('.navbar');
  var box = document.querySelector('.nav-container');
  var links = document.querySelector('.nav-links');
  if (!nav || !box || !links) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'm-menu-btn';
  btn.textContent = '☰';
  btn.setAttribute('aria-label', 'Menu');
  btn.setAttribute('aria-expanded', 'false');
  box.insertBefore(btn, links);

  function setOpen(open) {
    nav.classList.toggle('m-open', open);
    btn.textContent = open ? '✕' : '☰';
    btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', function () {
    setOpen(!nav.classList.contains('m-open'));
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
})();
