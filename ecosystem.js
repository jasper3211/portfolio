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
  const out = document.querySelector('.eco-out');
  const tools = [...document.querySelectorAll('.tool')];
  if (!out || !tools.length) return;
  const idle = out.innerHTML;

  const show = (btn) => {
    const used = USED[btn.textContent.trim().toLowerCase()];
    tools.forEach((t) => t.classList.toggle('on', t === btn));
    out.innerHTML = used
      ? `<b>${btn.textContent.trim()}</b><span aria-hidden="true"> → </span>${used}`
      : `<b>${btn.textContent.trim()}</b><span aria-hidden="true"> → </span>A core practice across my QA work`;
  };
  const reset = () => { tools.forEach((t) => t.classList.remove('on')); out.innerHTML = idle; };

  tools.forEach((t) => {
    t.addEventListener('pointerenter', () => show(t));
    t.addEventListener('focus', () => show(t));
    t.addEventListener('click', () => show(t)); // touch devices
  });
  document.querySelector('.skills')?.addEventListener('pointerleave', reset);
})();
