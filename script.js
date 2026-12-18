(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');

  /* Theme toggle (remembered per browser) */
  try {
    const saved = localStorage.getItem('theme');
    if (saved) root.dataset.theme = saved;
  } catch (_) {}
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
  });

  /* ---------- Language (KR / EN) ---------- */
  const STRINGS = {
    ko: {
      heroIntro: '반갑습니다, <a class="animated-underline" href="about.html">Developer Relations 오민석</a>입니다.<br />개발자뿐만 아니라 조직 전체가 성장할 방법을 고민합니다.',
      contactHeading: '소통과 제안은<br />언제나 환영해요.',
      imwebRole: 'Developer Relations / 피플팀',
      imwebPeriod: '2026.05 – 현재',
      imwebSummary: 'SMB, 미드마켓을 타깃으로 브랜드를 구축하는 B2B 기업이에요.<br />조직 진단을 비롯한 Tech HRBP 역할부터 테크니컬 라이팅, 기술 행사까지 개발 문화의 체계를 만들었어요.',
      woowaRole: 'Developer Relations / 테크그로스실',
      woowaPeriod: '2024.03 – 2026.03',
      woowaSummary: '퀵커머스 플랫폼 \'배달의민족\'을 운영해요.<br />CTO 직속으로 개발 문화를 개선하는 일부터 수천 명 규모의 컨퍼런스 기획까지 경험했어요.',
      greppRole: 'Project Manager / 교육개발팀',
      greppPeriod: '2023.09 – 2024.03',
      greppSummary: '코딩 테스트 플랫폼 \'프로그래머스\'를 운영해요.<br />개발자를 양성하는 교육 과정을 설계했어요.',
      likelionRole: 'Project Manager / 교육사업부',
      likelionPeriod: '2022.01 – 2023.07',
      likelionSummary: 'IT 커뮤니티 \'멋쟁이사자처럼\'을 운영하는 에듀테크 기업이에요.<br />대학생 대상 커뮤니티와 교육 프로그램을 설계했어요.',
      aboutTitle: '저를 소개할게요',
      aboutIntro: '반갑습니다, Developer Relations 오민석입니다.<br />개발자뿐만 아니라 조직 전체가 성장할 방법을 고민합니다.',
      aboutMore: '조금 더 알고 싶다면',
      contactDescription: '기술, 개발자 생태계, 커리어 이야기를 좋아해요. 커피챗부터 협업 제안까지 부담 없이 연락 주세요.',
      viewAll: '전체 프로젝트 보기',
      sideIntro: '업무에 필요한 도구가 마땅치 않으면 직접 만드는 편이에요.',
      a1Title: '개발자가 되지 않은 컴퓨터공학 전공자',
      a1Short: '취업을 준비하던 때부터 지금까지 가장 많이 받은 질문이에요.',
      a1Lead: '저는 컴퓨터공학을 전공했지만 개발자를 선택하지 않았어요.',
      a1P1: '"왜 개발자를 하지 않았어요?" 취업을 준비하던 때부터 지금까지 꾸준히 듣는 질문이에요. 답을 하려면 학부 시절로 조금 돌아가야 해요.',
      a2Title: '취미처럼 하던 봉사',
      a2Cap: '오지산타 시즌 5, 충북 청주시 금관분교',
      a2Short: '시골 분교 아이들과 보낸 2박 3일, 오지산타 프로젝트예요.',
      a2Lead: '학부생 시절의 저는 봉사활동을 취미처럼 했어요.',
      a2P1: '가장 오래 기억에 남는 건 오지산타 프로젝트예요. 전교생이 열 명도 되지 않는 시골 분교 아이들에게 2박 3일 동안 추억을 선물하는 프로젝트였고, 저는 이 프로젝트를 이끌었어요. 주변 사람들의 도움으로 후원금 900만 원을 모았고, 30여 명의 자원봉사자와 함께 아이들을 찾아갔어요. 그렇게 하나둘 쌓인 봉사 시간이 1365 기준으로 200시간을 넘었어요.',
      a3Title: '봉사의 본질을 직업으로',
      a3Short: '나로 인해 남을 이롭게 하는 일을 IT 교육에서 찾았어요.',
      a3Lead: '봉사를 밥벌이로 삼기에는 현실적인 문제 앞에서 망설여졌어요.',
      a3P1: '고민하던 중에 봉사의 본질이 무엇인지 다시 생각해 봤어요. 제게 봉사는 나로 인해 남을 이롭게 하는 일이었어요. 꼭 봉사라는 이름이 아니어도 그 가치를 일로 이어갈 수 있겠다고 생각했고, 전공을 살린 IT 교육으로 커리어를 시작했어요.',
      a3P2: '멋쟁이사자처럼에서는 대학생을 위한 커뮤니티와 교육 프로그램을, 그렙에서는 개발자를 기르는 교육 과정을 설계했어요. 우아한형제들에서도 채용으로 이어지는 개발자 교육과정 우아한테크캠프를 맡았어요.',
      a3Cap: '교육 현장에서 강의하는 모습',
      a4Title: '현업이 궁금해서 DevRel로',
      a4Short: '교육을 만들다 생긴 궁금증이 직무를 바꿨어요.',
      a4Lead: '대학생과 취업 준비생을 위한 기술 교육을 설계하고 운영하다가, 문득 현업의 이야기가 궁금해졌어요.',
      a4P1: '현업 개발자들은 어떻게 일하고 무엇을 고민하는지 가까이에서 보고 싶었어요. 그래서 Developer Relations로 직무를 옮겼어요. 우아한형제들에서는 이미 자리 잡은 개발 문화를 직군과 조직의 경계 너머로 넓혔고, 아임웹에서는 1호 DevRel로 조직 진단부터 기술 블로그, 대외 밋업까지 개발 문화를 처음부터 만들고 있어요.',
      a4Cap: '우아한히트텍 세션 현장',
      a5Title: '개발자에 한정 짓지 않는 지금',
      a5Short: 'AI로 누구나 만드는 시대에 제가 일하는 방식이에요.',
      a5Lead: '지금은 AI 덕분에 비개발자도 개발자가 되는 세상이에요.',
      a5P1: '그래서 제 역량을 개발자에게만 한정 짓지 않으려고 해요. 사내 첫 AI 해커톤에 비개발 직군이 더 많이 참여하도록 판을 짜고, 비개발자를 위한 UI 가이드를 만든 것도 같은 이유예요.',
      a5P2: '돌아보면 봉사하던 학부생 시절부터 지금까지 하고 싶은 일은 크게 바뀌지 않았어요. 제가 가진 것으로 누군가를 이롭게 하는 일이에요.',
      a5Cap: '플레이아임웹에 참여한 구성원',
      aOutro: '개발 문화와 교육, AI 시대의 일하는 방식에 관심이 있다면 언제든 편하게 연락 주세요.',
      diagTitle: '감에 의존하지 않아요',
      diagBody: '커피챗으로 이야기를 듣고, SPACE 지표를 참고한 익명 서베이로 정량 데이터를 확인해요. 그 결과로 조직의 문제와 해결할 과제를 정해요.',
      diagLink: '조직진단 사례 보기',
      eduTitle: '조직의 경험을 글로 남겨요',
      eduBody: '결정과 시행착오가 사람과 함께 떠나지 않도록, 글쓰기 가이드와 검수 절차로 누가 써도 같은 품질로 남는 기록 문화를 만들어요.',
      eduLink: '기술 블로그 사례 보기',
      axTitle: '필요한 건 직접 만들어요',
      axBody: '정적 페이지부터 사내용 프로그램까지 업무에 필요한 도구는 직접 만들어요.',
      axLink: '사이드 프로젝트 보기',
      blogTitle: '배운 것을 기록하고 나눠요.',
      blog1Label: '아임웹은 어쩌다 사내 해커톤을 하게 되었을까',
      blog1Desc: '비개발자가 더 많이 참여한 사내 첫 AI 해커톤 부시크래프트를 설계하고 운영한 과정이에요.',
      blog2Label: '아임웹의 새로운 기술블로그를 소개합니다',
      blog2Desc: '미디엄을 떠나 자체 플랫폼으로 옮기고, 좋은 글이 계속 나오는 구조를 만든 개편기예요.',
      blog3Label: '우아한히트텍: 직군을 넘어, 개발자를 하나로 잇다',
      blog3Desc: '모든 개발자가 처음으로 함께한 전사 개발자 밋업의 기획부터 현장 후기까지 담았어요.',
    },
    en: {
      heroIntro: 'Nice to meet you, I\'m <a class="animated-underline" href="about.html">Minseok Oh, Developer Relations</a>.<br />I think about how not just developers, but the whole organization can grow.',
      contactHeading: 'Always open to<br />new conversations.',
      imwebRole: 'Developer Relations, People Team',
      imwebPeriod: '2026.05 – Present',
      imwebSummary: 'A B2B company that helps SMB and mid-market businesses build their brands.<br />From Tech HRBP work such as organizational assessment to technical writing and tech events, I built the framework for our engineering culture.',
      woowaRole: 'Developer Relations, Tech Growth Office',
      woowaPeriod: '2024.03 – 2026.03',
      woowaSummary: 'Runs Baemin, a quick-commerce platform.<br />Reporting directly to the CTO, I worked on everything from improving engineering culture to planning conferences for thousands of attendees.',
      greppRole: 'Project Manager, Education Development Team',
      greppPeriod: '2023.09 – 2024.03',
      greppSummary: 'Runs Programmers, a coding test platform.<br />I designed education programs that train new developers.',
      likelionRole: 'Project Manager, Education Business Division',
      likelionPeriod: '2022.01 – 2023.07',
      likelionSummary: 'An edtech company that runs the IT community Likelion.<br />I designed community and education programs for university students.',
      aboutTitle: 'About me',
      aboutIntro: 'Nice to meet you, I\'m Minseok Oh, Developer Relations.<br />I think about how not just developers, but the whole organization can grow.',
      aboutMore: 'If you\'d like to know more',
      contactDescription: 'I love talking about technology, developer ecosystems and careers. From coffee chats to collaboration, feel free to reach out anytime.',
      viewAll: 'View all projects',
      sideIntro: 'When the tool I need for work doesn’t exist, I tend to build it myself.',
      a1Title: 'A computer science major who didn’t become a developer',
      a1Short: 'The question I’ve heard most, from job hunting until now.',
      a1Lead: 'I majored in computer science, but I chose not to become a developer.',
      a1P1: '“Why didn’t you become a developer?” I’ve heard that question steadily since I was job hunting. To answer it, I need to go back to my college days.',
      a2Title: 'Volunteering, almost as a hobby',
      a2Cap: 'Oji Santa season 5 at Geumgwan branch school in Cheongju',
      a2Short: 'Three days with kids at a tiny rural school: the Oji Santa project.',
      a2Lead: 'As a college student, I volunteered almost as a hobby.',
      a2P1: 'The one I remember most is the Oji Santa project, which gave three days and two nights of memories to children at rural branch schools with fewer than ten students in total. I led the project. With help from the people around me, we raised 9 million won in donations and brought about 30 volunteers to visit the children. My volunteer hours, logged on Korea’s 1365 volunteer portal, added up to more than 200.',
      a3Title: 'Turning the heart of volunteering into a job',
      a3Short: 'I found “helping others through what I do” in IT education.',
      a3Lead: 'But making volunteering my livelihood gave me pause for practical reasons.',
      a3P1: 'While I was thinking it over, I asked myself what volunteering really meant. For me, it was doing good for others through what I do. It didn’t have to be called volunteering to carry that value into work, so I started my career in IT education, putting my major to use.',
      a3P2: 'At Likelion I designed community and education programs for university students, and at Grepp I built courses that train developers. At Woowa Bros. I also ran Woowa Tech Camp, a developer program that leads to hiring.',
      a3Cap: 'Teaching a session',
      a4Title: 'Curious about the industry, I moved into DevRel',
      a4Short: 'A question that came up while building education changed my role.',
      a4Lead: 'While designing and running tech education for students and job seekers, I grew curious about what work in the industry was actually like.',
      a4P1: 'I wanted to see up close how working developers do their jobs and what they worry about. So I moved into Developer Relations. At Woowa Bros. I widened an established engineering culture across role and team lines, and at imweb, as the first DevRel, I’m building engineering culture from scratch, from org diagnosis to the tech blog and external meetups.',
      a4Cap: 'A Woowa Heat Tech session',
      a5Title: 'Not limiting myself to developers',
      a5Short: 'How I work now that anyone can build with AI.',
      a5Lead: 'Thanks to AI, non-developers can now become developers too.',
      a5P1: 'So I try not to limit what I do to developers. That’s why I designed the first internal AI hackathon so more non-engineers would join, and why I made a UI guide for non-designers.',
      a5P2: 'Looking back, what I want to do hasn’t changed much since my volunteering days: using what I have to do good for someone else.',
      a5Cap: 'A colleague at Play imweb',
      aOutro: 'If you care about engineering culture, education or how we work in the age of AI, feel free to reach out anytime.',
      diagTitle: 'I don’t run on gut feeling',
      diagBody: 'I listen through coffee chats, then check quantitative data with an anonymous survey based on the SPACE framework. From the results, I define the org’s problems and what to solve.',
      diagLink: 'See the diagnosis case',
      eduTitle: 'I keep the org’s experience in writing',
      eduBody: 'I set up writing guides and a review process so decisions and lessons stay with the org, at the same quality whoever writes.',
      eduLink: 'See the tech blog case',
      axTitle: 'I build what I need',
      axBody: 'From static pages to internal programs, I build the tools I need for work myself.',
      axLink: 'See side projects',
      blogTitle: 'I write down what I learn so others can use it.',
      blog1Label: 'Why imweb ended up running an internal hackathon',
      blog1Desc: 'How I designed and ran Bushcraft, the first internal AI hackathon, where non-engineers outnumbered engineers.',
      blog2Label: 'Introducing imweb’s new tech blog',
      blog2Desc: 'How we left Medium for our own platform and built a structure where good posts keep coming.',
      blog3Label: 'Woowa Heat Tech: connecting developers across roles',
      blog3Desc: 'From planning to on-site feedback for the first meetup that brought every developer together.',
    },
  };
  const LABEL = { ko: 'KR', en: 'EN' };
  const langSwitch = document.querySelector('.lang-switch');
  const langTrigger = langSwitch.querySelector('.lang-switch__trigger');
  const langMenu = langSwitch.querySelector('.lang-switch__menu');

  const applyLang = (lang) => {
    if (!STRINGS[lang]) lang = 'ko';
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const html = STRINGS[lang][el.dataset.i18n];
      if (html != null) el.innerHTML = html;
    });
    langSwitch.querySelector('.lang-switch__current').textContent = LABEL[lang];
    langMenu.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.lang === lang)));
    try { localStorage.setItem('lang', lang); } catch (_) {}
    currentLang = lang;
    langHooks.forEach((fn) => fn(lang));
  };
  let currentLang = 'ko';
  const langHooks = [];
  const setMenu = (open) => { langMenu.hidden = !open; langTrigger.setAttribute('aria-expanded', String(open)); };

  langTrigger.addEventListener('click', (e) => { e.stopPropagation(); setMenu(langMenu.hidden); });
  langMenu.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn) return;
    applyLang(btn.dataset.lang);
    setMenu(false);
  });
  document.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Projects: grid + modal (home only) ---------- */
  const PROJECTS = window.PROJECTS || [];
  const SIDE = window.SIDE_PROJECTS || [];
  const ALL = [...PROJECTS, ...SIDE];
  const sideGrid = document.querySelector('[data-side-grid]');
  const grid = document.querySelector('[data-project-grid]');
  const modal = document.querySelector('.brief-modal');
  const modalBody = modal && modal.querySelector('[data-modal-body]');
  const t = (v) => (v && typeof v === 'object' ? v[currentLang] ?? v.ko : v);
  const todo = (html) => String(html).replace(/\[\[(.+?)\]\]/g, '<mark class="pm-todo">[$1]</mark>');
  const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let openId = null;

  const coverHtml = (p, cls) => p.cover
    ? `<img class="${cls}${p.contain ? ' is-contain' : ''}" src="${p.cover}" alt="" loading="lazy" />`
    : `<span class="${cls} project-cover--${p.tone || 'blue'}"><span>${t(p.title)}</span></span>`;

  const GROUPS = window.GROUPS || [{ id: null }];
  const renderGrid = () => {
    if (!grid) return;
    let n = 0;
    const card = (p) => {
      n += 1;
      return `
      <button class="project-card" type="button" data-project="${p.id}">
        ${coverHtml(p, 'project-card__media')}
        <span class="project-card__title">${t(p.title)}</span>
        <span class="project-card__summary">${t(p.summary).replace(/\s*\[\[.+?\]\]/g, '')}</span>
      </button>`;
    };
    grid.innerHTML = GROUPS.map((g) => {
      const items = PROJECTS.filter((p) => !g.id || p.group === g.id);
      return `
      <section class="project-group">
        <div class="project-grid">${items.map(card).join('')}</div>
      </section>`;
    }).join('');
  };

  const renderSide = () => {
    if (!sideGrid) return;
    sideGrid.innerHTML = SIDE.map((p, i) => `
      <button class="project-card" type="button" data-project="${p.id}">
        ${coverHtml(p, 'project-card__media')}
        <span class="project-card__title">${t(p.title)}</span>
        <span class="project-card__summary">${t(p.summary)}</span>
      </button>`).join('');
  };

  const renderModal = (p) => {
    const gallery = (p.gallery || []).map((g) => `
      <figure class="pm-figure${g.contain ? ' is-contain' : ''}">
        <img src="${g.src}" alt="${esc(t(g.alt))}" loading="lazy" />
        <figcaption>${t(g.alt)}</figcaption>
      </figure>`).join('');
    const story = (p.story || []).map((c, i) => `
      <section class="pm-chapter">
        <h4><span>${String(i + 1).padStart(2, '0')}</span>${t(c.h)}</h4>
        <p>${todo(t(c.p))}</p>
        ${c.fig && c.fig.skeleton ? `<figure class="pm-figure"><div class="pm-skeleton" role="img" aria-label="${esc(t(c.fig.alt))}"></div><figcaption>${t(c.fig.alt)}</figcaption></figure>` : ''}
        ${c.fig && !c.fig.skeleton ? `<figure class="pm-figure${c.fig.contain ? ' is-contain' : ''}${c.fig.natural ? ' is-natural' : ''}"><img src="${c.fig.src}" alt="${esc(t(c.fig.alt))}" loading="lazy" /><figcaption>${t(c.fig.alt)}</figcaption></figure>` : ''}
        ${c.pair ? `<div class="pm-pair${c.pairNatural ? ' is-natural' : ''}">${c.pair.map((f) => `<figure class="pm-figure"><img src="${f.src}" alt="${esc(t(f.alt))}" loading="lazy" /><figcaption>${t(f.alt)}</figcaption></figure>`).join('')}</div>` : ''}
        ${c.fig2 ? `<figure class="pm-figure${c.fig2.natural ? ' is-natural' : ''}"><img src="${c.fig2.src}" alt="${esc(t(c.fig2.alt))}" loading="lazy" /><figcaption>${t(c.fig2.alt)}</figcaption></figure>` : ''}
        ${c.next ? `<button class="pm-next" type="button" data-project="${c.next.id}">${t(c.next.label)} <span aria-hidden="true">→</span></button>` : ''}
      </section>`).join('');
    modalBody.innerHTML = `
      <h3 class="brief-modal__title" id="modal-title">${t(p.title)}</h3>
      <p class="pm-lead">${todo(t(p.summary))}</p>
      ${p.info || p.stack ? `<dl class="pm-rows">${(p.info || []).map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}${p.stack ? `<div><dt>${currentLang === 'en' ? 'Tech stack' : '기술 스택'}</dt><dd>${p.stack.map(([k, v]) => `<b>${k}</b> ${t(v)}`).join('<br>')}</dd></div>` : ''}</dl>` : ''}
      <div class="pm-story">${story}${p.insight ? `<p class="pm-outro">${t(p.insight)}</p>` : ''}</div>
      <div class="pm-gallery pm-gallery--${Math.min((p.gallery || []).length, 5)}">${gallery}</div>
      ${(p.links || (p.link ? [p.link] : [])).length ? `<div class="pm-links">${(p.links || [p.link]).map((l, i) => `<a class="button pm-link${i ? ' is-secondary' : ''}" href="${l.href}" target="_blank" rel="noopener">${t(l.label)} ↗</a>`).join('')}</div>` : ''}`;
  };

  const openProject = (id) => {
    const p = ALL.find((x) => x.id === id);
    if (!p || !modal) return;
    openId = id;
    renderModal(p);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  };

  if (modal) {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-project]');
      if (trigger) openProject(trigger.dataset.project);
    });
    modal.querySelector('.brief-modal__close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', () => { openId = null; });
  }
  langHooks.push(() => {
    renderGrid();
    renderSide();
    if (openId) renderModal(ALL.find((x) => x.id === openId));
  });

  let savedLang = 'ko';
  try { savedLang = localStorage.getItem('lang') || 'ko'; } catch (_) {}
  applyLang(savedLang);

  /* Header turns into a compact pill after scrolling */
  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('is-compact', scrolled);
    document.body.classList.toggle('is-scrolled', scrolled);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Career timeline: highlight the item nearest the viewport center */
  const items = [...document.querySelectorAll('.home-career__item')];
  const updateActive = () => {
    const mid = window.innerHeight * 0.5;
    let best = null, bestDist = Infinity;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = r.top < mid && r.bottom > mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
      if (d < bestDist) { bestDist = d; best = el; }
    });
    items.forEach((el) => el.classList.toggle('is-active', el === best));
  };
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();

  /* Draggable stickers: drag anywhere, double‑click or Home key to reset */
  document.querySelectorAll('.practice-sticker').forEach((el) => {
    let startX = 0, startY = 0, baseX = 0, baseY = 0, dragging = false;
    const set = (x, y) => { el.style.setProperty('--dx', x + 'px'); el.style.setProperty('--dy', y + 'px'); };
    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
      startX = e.clientX; startY = e.clientY;
      baseX = parseFloat(el.style.getPropertyValue('--dx')) || 0;
      baseY = parseFloat(el.style.getPropertyValue('--dy')) || 0;
    });
    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      set(baseX + e.clientX - startX, baseY + e.clientY - startY);
    });
    const end = () => { dragging = false; el.classList.remove('is-dragging'); };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('dblclick', () => set(0, 0));
    el.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 40 : 10;
      const x = parseFloat(el.style.getPropertyValue('--dx')) || 0;
      const y = parseFloat(el.style.getPropertyValue('--dy')) || 0;
      const map = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (map[e.key]) { e.preventDefault(); set(x + map[e.key][0], y + map[e.key][1]); }
      if (e.key === 'Home' || e.key === 'Escape') { e.preventDefault(); set(0, 0); }
    });
  });

  /* Fade-in on scroll */
  const targets = document.querySelectorAll('.editorial-title, .home-practice__note, .project-card, .home-knowledge__link, .home-contact > *, .about-highlights, .about-letter > section');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  targets.forEach((t, i) => { t.classList.add('reveal'); t.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(t); });
})();
