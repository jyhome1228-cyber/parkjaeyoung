(() => {
  const INJU_SYMBOL_URL = 'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/13ec1af742c93.png';

  const ensureStylesheet = (href) => {
    const base = href.split('?')[0];
    const existing = document.querySelector(`link[href*="${base}"]`);
    if (existing) {
      existing.href = href;
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  };
  ensureStylesheet('assets/css/korean-first.css?v=20260820-2');
  ensureStylesheet('assets/css/global-ui.css?v=20261207-24');
  ensureStylesheet('assets/css/archive-header.css?v=20261207-1');

  const applyBrandSymbol = () => {
    document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach((link) => link.remove());
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    favicon.href = INJU_SYMBOL_URL;
    document.head.appendChild(favicon);

    const apple = document.createElement('link');
    apple.rel = 'apple-touch-icon';
    apple.href = INJU_SYMBOL_URL;
    document.head.appendChild(apple);

    document.querySelectorAll('.site-logo').forEach((logo) => {
      logo.innerHTML = '<b>PARK JAEYOUNG</b>';
      logo.setAttribute('aria-label','PARK JAEYOUNG 홈');
      const b=logo.querySelector('b');
      b.style.cssText='font-family:Pretendard,-apple-system,BlinkMacSystemFont,sans-serif;font-size:clamp(17px,1.5vw,19px);font-weight:600;letter-spacing:-.03em;line-height:1.2;color:#111';
    });
  };
  applyBrandSymbol();
  document.querySelectorAll('.footer__brand').forEach(el=>{el.innerHTML='<b>PARK JAEYOUNG</b>'});

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector('[data-header]');
  const mainContent=document.querySelector('main');
  if(mainContent){mainContent.id=mainContent.id||'main-content';mainContent.tabIndex=-1;const skip=document.createElement('a');skip.className='pj-skip-link';skip.href='#'+mainContent.id;skip.textContent='본문 바로가기';document.body.prepend(skip);}
  document.querySelectorAll('main img').forEach(img=>{img.decoding='async';if(!img.hasAttribute('loading')&&img.getAttribute('fetchpriority')!=='high')img.loading='lazy'});
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  document.querySelectorAll('.site-action').forEach((action) => {
    const href = action.getAttribute('href') || '';
    if (href.includes('collaborate.html')) action.remove();
  });

  const introItems = [
    ['about.html', '소개 전체 보기'],
    ['career.html', '걸어온 길'], ['resume.html', '이력'], ['business.html', '사업체'], ['capabilities.html', '전문 분야'], ['current.html', '현재 하고 있는 일'], ['partners.html', '함께한 기업']
  ];
  const items = [
    ['projects.html', '프로젝트'], ['side-projects.html', '개인 프로젝트'], ['research.html', '연구'], ['journal.html', '저널'], ['contact.html', '문의']
  ];

  const nav = document.querySelector('.site-nav');
  if (nav) {
    const introLinks = introItems.map(([href, label]) => `<a data-nav href="${href}">${label}</a>`).join('');
    nav.innerHTML = `
      <div class="site-nav__group" data-nav-group>
        <button class="site-nav__trigger" type="button" aria-expanded="false" aria-controls="intro-dropdown">소개 <span aria-hidden="true">⌄</span></button>
        <div class="site-nav__dropdown" id="intro-dropdown" inert>
          ${introLinks}
        </div>
      </div>
      ${items.map(([href, label]) => `<a data-nav href="${href}">${label}</a>`).join('')}
    `;
    nav.setAttribute('aria-label', '박재영 개인사이트 메뉴');

    const group = nav.querySelector('[data-nav-group]');
    const trigger = group?.querySelector('.site-nav__trigger');
    const setOpen = (open) => {
      group?.classList.toggle('is-open', open);
      trigger?.setAttribute('aria-expanded', String(open));
      const dropdown=group?.querySelector('.site-nav__dropdown'); if(dropdown)dropdown.inert=!open;
    };
    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      setOpen(!group?.classList.contains('is-open'));
    });
    group?.addEventListener('focusout', e=>{if(!group.contains(e.relatedTarget))setOpen(false)});
    document.addEventListener('click', (event) => {
      if (group && !group.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && group?.classList.contains('is-open')) {setOpen(false);trigger?.focus();}
    });
  }

  const path = window.location.pathname.split('/').pop() || 'index.html';

  const renderResumeMedia = () => {
    if (path !== 'resume.html' || document.querySelector('.resume-media-hero')) return;
    ensureStylesheet('assets/css/resume-media.css?v=20261207-1');

    const main = document.querySelector('.resume-page main');
    if (!main) return;

    const summarySection = Array.from(main.querySelectorAll('.resume-section')).find((section) => section.querySelector('.evidence-strip'));
    summarySection?.remove();

    const sections = Array.from(main.querySelectorAll('.resume-section'));
    if (!sections.length) return;

    const hero = document.createElement('section');
    hero.className = 'resume-media-hero';
    hero.innerHTML = `
      <div class="shell resume-profile">
        <div class="resume-profile__visual">
          <img class="resume-media-hero__image" src="https://cdn.imweb.me/upload/S20260219b829e728b3f2e/37d5a25f8cd44.png" alt="박재영 프로필 이미지" loading="eager">
        </div>
        <div class="resume-profile__copy">
          <p class="eyebrow">PROFILE</p>
          <h1>박재영</h1>
          <p class="resume-profile__role">디자이너 · 개발자 · 연구자 · 교육자 · 작가</p>
          <p class="resume-profile__intro">브랜드와 기업의 현재와 목표를 함께 살피고, 기획·디자인·개발을 연결해 필요한 결과를 만듭니다. 실무에서 얻은 질문은 연구와 교육, 글쓰기로 확장하고 있습니다.</p>
          <dl class="resume-profile__meta">
            <div><dt>현재</dt><dd>나인웍스 대표</dd></div>
            <div><dt>연구</dt><dd>서울과학기술대학교 IT디자인융합전공 박사과정</dd></div>
            <div><dt>분야</dt><dd>브랜딩 · 디자인 · 웹 · 연구 · 교육</dd></div>
          </dl>
        </div>
      </div>
    `;
    main.insertBefore(hero, sections[0]);

    const gallery = document.createElement('section');
    gallery.className = 'resume-activity';
    gallery.innerHTML = `
      <div class="shell">
        <div class="resume-activity__grid" aria-label="박재영 활동 기록">
          <figure class="resume-activity__item"><img src="https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/97d74de55ef8d.jpeg" alt="박재영 활동 사진 1" loading="lazy"></figure>
          <figure class="resume-activity__item"><img src="https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/ea1f26c2b22a6.jpeg" alt="박재영 활동 사진 2" loading="lazy"></figure>
          <figure class="resume-activity__item"><img src="https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/9d7c684a7e470.jpeg" alt="박재영 활동 사진 3" loading="lazy"></figure>
          <figure class="resume-activity__item"><img src="https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/6741466cc989b.jpeg" alt="박재영 활동 사진 4" loading="lazy"></figure>
        </div>
      </div>
    `;
    sections[0].insertAdjacentElement('afterend', gallery);
  };
  renderResumeMedia();

  const buildMobileMenu = () => {
    const headerInner = document.querySelector('.site-header__inner');
    if (!headerInner || document.querySelector('.mobile-menu-toggle')) return;

    const toggle = document.createElement('button');
    toggle.className = 'mobile-menu-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', '메뉴 열기');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span></span><span></span>';
    headerInner.appendChild(toggle);

    const overlay = document.createElement('aside');
    overlay.className = 'mobile-menu-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.id='mobile-menu'; overlay.inert=true; toggle.setAttribute('aria-controls',overlay.id);
    overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-label','사이트 메뉴'); overlay.setAttribute('aria-modal','true');
    overlay.innerHTML = `
      <div class="mobile-menu-overlay__head">
        <a class="mobile-menu-overlay__brand" href="index.html">
          <strong>PARK JAEYOUNG</strong>
        </a>
        <button class="mobile-menu-close" type="button" aria-label="메뉴 닫기"></button>
      </div>
      <nav class="mobile-menu-overlay__nav" aria-label="모바일 메뉴">
        <div class="mobile-menu-section">
          <span class="mobile-menu-section__label">소개</span>
          ${introItems.map(([href, label]) => `<a data-mobile-nav href="${href}">${label}</a>`).join('')}
        </div>
        <div class="mobile-menu-section mobile-menu-section--main">
          ${items.map(([href, label]) => `<a data-mobile-nav href="${href}">${label}</a>`).join('')}
        </div>
      </nav>
      <div class="mobile-menu-overlay__foot"><span>PARK JAEYOUNG</span><span>Personal Archive</span></div>
    `;
    document.body.appendChild(overlay);

    const close = overlay.querySelector('.mobile-menu-close');
    const openMenu = () => {
      document.body.classList.add('is-menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', '메뉴 닫기');
      overlay.setAttribute('aria-hidden', 'false'); overlay.inert=false;
      document.querySelectorAll('main,footer,[data-header]').forEach(e=>e.inert=true); close?.focus();
    };
    const closeMenu = () => {
      if(!document.body.classList.contains('is-menu-open'))return;
      document.querySelectorAll('main,footer,[data-header]').forEach(e=>e.inert=false);
      toggle.focus(); overlay.inert=true;
      document.body.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
      overlay.setAttribute('aria-hidden', 'true');
    };

    toggle.addEventListener('click', () => {
      document.body.classList.contains('is-menu-open') ? closeMenu() : openMenu();
    });
    close?.addEventListener('click', closeMenu);
    overlay.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
      if(event.key==='Tab' && document.body.classList.contains('is-menu-open')){const links=[...overlay.querySelectorAll('a,button')];const first=links[0],last=links[links.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) closeMenu();
    });
  };
  buildMobileMenu();

  document.querySelectorAll('[data-nav], [data-mobile-nav]').forEach((link) => {
    if (link.getAttribute('href') === path) {
      link.classList.add('is-current');
      link.setAttribute('aria-current', 'page');
    }
  });

  if (introItems.some(([href]) => href === path)) {
    document.querySelector('.site-nav__trigger')?.classList.add('is-current');
  }

  if (path === 'index.html') {
    document.querySelector('.home-hero__top > .eyebrow')?.remove();
    document.querySelector('.footer__center')?.remove();
  }

  const applySentenceBreaks = () => {
    const targets = document.querySelectorAll(
      'main p:not(.eyebrow):not(.home-hero__meta):not(.business-card__meta):not(.current-work-card__meta):not(.project-card__meta)'
    );

    targets.forEach((element) => {
      if (element.dataset.sentenceBreaks === 'true') return;
      if (element.querySelector('br')) return;
      if (element.children.length > 0) return;

      const text = element.textContent.trim();
      if (!/[.!?]\s+/.test(text)) return;

      const parts = text.split(/(?<=[.!?])\s+/).filter(Boolean);
      if (parts.length < 2) return;

      element.textContent = '';
      parts.forEach((part, index) => {
        element.append(document.createTextNode(part));
        if (index < parts.length - 1) element.append(document.createElement('br'));
      });
      element.dataset.sentenceBreaks = 'true';
    });
  };
  // Preserve authored paragraph wrapping.

  const hasHangul = (value = '') => /[가-힣]/.test(value);
  const splitBilingual = (value = '') => {
    const text = value.replace(/\s+/g, ' ').trim();
    if (!text.includes(' / ')) return null;
    const parts = text.split(' / ').map((part) => part.trim()).filter(Boolean);
    if (parts.length < 2) return null;
    const firstKoIndex = parts.findIndex(hasHangul);
    if (firstKoIndex > 0) return { ko: parts.slice(firstKoIndex).join(' / '), en: parts.slice(0, firstKoIndex).join(' / ') };
    if (firstKoIndex === 0) {
      const firstEnIndex = parts.findIndex((part, index) => index > 0 && !hasHangul(part));
      if (firstEnIndex > 0) return { ko: parts.slice(0, firstEnIndex).join(' / '), en: parts.slice(firstEnIndex).join(' / ') };
    }
    return null;
  };

  const renderBilingual = (element) => {
    if (!element || element.dataset.koreanFirst === 'true' || element.querySelector('.record__en')) return;
    const split = splitBilingual(element.textContent || '');
    if (!split) return;
    element.innerHTML = `<span class="ko-primary">${split.ko}</span><span class="en-secondary">${split.en}</span>`;
    element.dataset.koreanFirst = 'true';
  };

  document.querySelectorAll('.record').forEach((record) => {
    const yearText = record.querySelector('.record__year')?.textContent.trim() || '';
    const title = record.querySelector('.record__title');
    const titleText = title?.textContent.trim() || '';
    if ((yearText === 'B.A.' || titleText.includes('학부전공') || titleText.includes('Undergraduate Majors')) && !titleText.includes('한국교통대학교')) {
      if (title) {
        title.innerHTML = '<span class="ko-primary">한국교통대학교</span><span class="en-secondary">Korea National University of Transportation</span>';
        title.dataset.koreanFirst = 'true';
      }
    }
  });

  document.querySelectorAll('.record__title').forEach(renderBilingual);
  document.querySelectorAll('.record__copy b').forEach(renderBilingual);

  document.querySelectorAll('.archive-item').forEach((item) => {
    const main = item.querySelector('h2, h3');
    const sub = item.querySelector('h4');
    if (!main || !sub || item.dataset.koreanFirst === 'true') return;
    if (!hasHangul(main.textContent) && hasHangul(sub.textContent)) {
      const english = main.textContent.trim();
      const korean = sub.textContent.trim();
      main.textContent = korean;
      sub.textContent = english;
      item.dataset.koreanFirst = 'true';
    }
  });

  const decodeGzipBase64 = async (assetPath) => {
    const response=await fetch(assetPath); if(!response.ok)throw Error('Logo asset unavailable');
    const base64 = (await response.text()).trim();
    const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).text();
  };

  const loadBrandLogo = async () => {
    if (!document.querySelector('[data-brand-logo]') || !('DecompressionStream' in window)) return;
    try {
      const svg = await decodeGzipBase64('assets/logo-data.txt');
      const image = document.querySelector('[data-brand-logo]');
      const fallback = document.querySelector('[data-logo-fallback]');
      if (!image) return;
      image.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      image.hidden = false;
      if (fallback) fallback.hidden = true;
    } catch (error) {
      console.warn('Brand logo fallback is being used.', error);
    }
  };
  loadBrandLogo();
  const parentPath = /^research-.*\.html$/.test(path)?'research.html':path==='journal-article.html'?'journal.html':/^project-.*\.html$/.test(path)?'side-projects.html':/^case-.*\.html$/.test(path)?'projects.html':null;
  if(parentPath)document.querySelectorAll('[data-nav],[data-mobile-nav]').forEach(link=>{if(link.getAttribute('href')===parentPath){link.classList.add('is-current');link.setAttribute('aria-current','location')}});
  // Content remains visible without scroll-triggered animation.
})();