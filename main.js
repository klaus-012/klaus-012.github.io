{
  const caps = [
    ['Data platforms', 'Dashboards. Pipelines. Signal.'],
    ['Product MVPs', 'Auth, roles, payments. Prod-ready.'],
    ['Backend systems', 'Clean boundaries. Event-driven.'],
    ['Integrity layers', 'Tamper-proof audit trails.'],
    ['Automation', 'Ops that run themselves.'],
    ['Infrastructure', 'Built to become a company.']
  ];
  document.getElementById('caps').innerHTML = caps.map(([h, p]) => `<article class="card"><h3>${h}</h3><p>${p}</p></article>`).join('');

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const t0 = Date.now(), pad = n => String(n).padStart(2, '0');
  const uptime = () => { const s = Math.floor((Date.now() - t0) / 1000); return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; };
  setInterval(() => { const u = document.getElementById('uptime'); if (u) u.textContent = uptime(); }, 1000);

  const term = document.getElementById('term');
  const lines = [
    '> agent_k --diagnostics',
    '  [OK] core systems',
    '  [OK] data layer',
    '  [OK] security & roles',
    '  [OK] automation',
    '  [OK] uplink: github',
    '  all systems nominal.'
  ];
  let busy = false;
  document.getElementById('diag').addEventListener('click', () => {
    if (busy) return; busy = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { term.textContent = lines.join('\n'); busy = false; return; }
    term.textContent = ''; let i = 0;
    const step = () => { term.textContent += (i ? '\n' : '') + lines[i++]; if (i < lines.length) setTimeout(step, 280); else busy = false; };
    step();
  });
}
