// Quality in Motion — skills ecosystem. Hovering, focusing or tapping a tool shows where it was
// used. Every mapping comes from facts already on the page; the skills stay readable without it.
(() => {
  const USED = {
    playwright: 'HRIS rebuild · Sales Management System · AI QA skill suite · Playwright suite · BaterboniaPlay · Sample QA report · HRIS E2E suite',
    cypress: 'Financial profit simulation app · QA Engineer automation work',
    'page objects': 'Playwright suite',
    'ci test runs': 'Playwright suite (GitHub Actions) · HRIS rebuild',
    postman: 'API testing as a QA Engineer',
    insomnia: 'API testing as a QA Engineer',
    sql: 'Database validation as a QA Engineer',
    dbeaver: 'Database validation as a QA Engineer',
    mysql: 'Database validation as a QA Engineer',
    javascript: 'Playwright suite · BaterboniaPlay · HRIS redesign prototype · Esports café website',
    typescript: 'HRIS rebuild · Sales Management System · AI listing generator · HRIS E2E suite',
    react: 'HRIS rebuild · Sales Management System · AI listing generator',
    'next.js': 'Sales Management System · AI listing generator',
    'node.js': 'HRIS rebuild (NestJS API)',
    nestjs: 'HRIS rebuild',
    prisma: 'HRIS rebuild · Sales Management System',
    postgresql: 'HRIS rebuild',
    claude: 'AI QA skill suite · HRIS rebuild',
    'ai coding agents': 'HRIS rebuild · AI QA skill suite',
    'ai qa skills': 'AI QA skill suite',
    git: 'Every project listed above',
    'github actions': 'Playwright suite · HRIS rebuild',
    docker: 'HRIS rebuild · Profit simulation · Due-diligence system · Legal document search',
    jira: 'QA Trainee and QA Engineer roles',
    backlog: 'HRIS rebuild · QA Trainee and QA Engineer roles',
    tdd: 'HRIS rebuild',
    'ai-assisted development': 'HRIS rebuild · AI QA skill suite',
    'custom workflows': 'AI QA skill suite · automated test-case sheet recording',
    uat: 'HRIS rebuild (staging acceptance testing)',
  };
  // Original line icons for a scrollable selection of the toolkit.
  const icons = {
    Playwright: '<rect x="2" y="4" width="28" height="24" rx="4"/><path d="M2 11H30M11 19l4 4 7-8"/>',
    React: [0,60,120].map(a => '<ellipse cx="16" cy="16" rx="15" ry="6" transform="rotate('+a+' 16 16)"/>').join('') + '<circle cx="16" cy="16" r="2"/>',
    Git: '<circle cx="7" cy="6" r="4"/><circle cx="7" cy="26" r="4"/><circle cx="25" cy="8" r="4"/><path d="M7 10v12M25 12Q25 21 7 21"/>',
    TypeScript: '<rect x="2" y="2" width="28" height="28" rx="4"/><path d="M6 11h9m-4.5 0v13M25 12c-9-5-10 5-4 5s6 10-3 6"/>',
    SQL: '<ellipse cx="16" cy="7" rx="12" ry="5"/><path d="M4 7v18a12 5 0 0 0 24 0V7M4 16a12 5 0 0 0 24 0"/>',
    Cypress: '<circle cx="16" cy="16" r="14"/><path d="M22 11a8 8 0 1 0 0 10"/>',
    Postman: '<path d="M2 14L30 2 18 30l-4-12zM14 18L30 2"/>',
    'Node.js': '<path d="M16 1l13 8v14l-13 8-13-8V9zM10 22V10l12 12V10"/>'
  };
  const rail = document.createElement('div');
  rail.className = 'tool-rail';
  rail.setAttribute('role','group');
  rail.setAttribute('aria-label','Featured tools and their projects');
  for (const [name, shape] of Object.entries(icons)) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'tool';
    item.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32">' + shape + '</svg>' + name;
    rail.append(item);
  }
  document.querySelector('.skills').before(rail);
  const note = document.createElement('p');
  note.className = 'rail-note';
  note.setAttribute('aria-live', 'polite');
  rail.after(note);
  const out = document.querySelector('.eco-out');
  const tools = [...document.querySelectorAll('.tool')];
  if (!out || !tools.length) return;
  const idle = out.innerHTML;

  const show = (btn) => {
    const used = USED[btn.textContent.trim().toLowerCase()];
    tools.forEach((t) => t.classList.toggle('on', t === btn));
    const target = rail.contains(btn) ? note : out;
    target.innerHTML = used
      ? `<b>${btn.textContent.trim()}</b><span aria-hidden="true"> → </span>${used}`
      : `<b>${btn.textContent.trim()}</b><span aria-hidden="true"> → </span>A core practice across my QA work`;
  };
  const prompt = 'Choose a tool to see where I’ve used it.';
  note.textContent = prompt;
  let visible = false, direction = 1, frame, position, last;
  const stage = document.querySelector('.studio');
  function slide(now) {
    const end = rail.scrollWidth - rail.clientWidth;
    position += direction * Math.min(60, now - last) * .029;
    last = now;
    if (position >= end || position <= 0) direction = position >= end ? -1 : 1;
    position = Math.max(0, Math.min(end, position));
    rail.scrollLeft = position;
    frame = requestAnimationFrame(slide);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || stage.classList.contains('paused') || rail.matches(':hover,:focus-within') || rail.scrollWidth <= rail.clientWidth) return;
    position = rail.scrollLeft;
    last = performance.now();
    frame = requestAnimationFrame(slide);
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(rail);
  new MutationObserver(sync).observe(stage, {attributes:true,attributeFilter:['class']});
  new ResizeObserver(sync).observe(rail);
  for (const event of ['pointerenter','pointerdown','focusin']) rail.addEventListener(event, () => cancelAnimationFrame(frame));
  for (const event of ['pointerleave','focusout']) rail.addEventListener(event, () => requestAnimationFrame(() => {
    if (!rail.matches(':hover,:focus-within')) { note.textContent = prompt; reset(); }
    sync();
  }));
  const reset = () => { tools.forEach((t) => t.classList.remove('on')); out.innerHTML = idle; };

  tools.forEach((t) => {
    t.addEventListener('pointerenter', () => show(t));
    t.addEventListener('focus', () => show(t));
    t.addEventListener('click', () => show(t)); // touch devices
  });
  document.querySelector('.skills')?.addEventListener('pointerleave', reset);
})();
