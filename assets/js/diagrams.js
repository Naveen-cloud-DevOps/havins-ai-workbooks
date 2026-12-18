/* Havins AI Workbooks — animated diagram library (SVG/CSS, no dependencies) */
window.addEventListener("error", e => { document.documentElement.setAttribute("data-error", (e.message || "") + " @" + (e.lineno || "") + ":" + (e.filename || "").split("/").pop()); });
window.HV = window.HV || {};
HV.levels = HV.levels || {};
HV.register = function (d) { HV.levels[d.level] = d; };
HV.PRINT = /[?&]print=1/.test(location.search);

HV.el = function (tag, attrs, html) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === 'class') e.className = attrs[k];
    else if (k === 'style') e.style.cssText = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  if (html != null) e.innerHTML = html;
  return e;
};
HV.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Original mascot: "Havi" the learning robot */
HV.mascot = function (opts) {
  opts = opts || {};
  const c = opts.color || 'var(--c1)';
  const mood = opts.mood || 'happy';
  const mouth = mood === 'think' ? '<path d="M86 96 q14 -6 28 0" stroke="#212529" stroke-width="5" fill="none" stroke-linecap="round"/>'
    : mood === 'wow' ? '<ellipse cx="100" cy="98" rx="9" ry="11" fill="#212529"/>'
      : '<path d="M82 92 q18 18 36 0" stroke="#212529" stroke-width="5" fill="none" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 200 230" class="mascot-blink mascot-wave" aria-label="Havi the robot">
  <line x1="100" y1="12" x2="100" y2="38" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="100" cy="12" r="10" fill="#ffd43b" stroke="${c}" stroke-width="4"><animate attributeName="r" values="9;12;9" dur="1.6s" repeatCount="indefinite"/></circle>
  <rect x="30" y="38" width="140" height="104" rx="40" fill="#fff" stroke="${c}" stroke-width="7"/>
  <rect x="48" y="56" width="104" height="66" rx="26" fill="#e7f5ff"/>
  <g class="eye"><ellipse cx="78" cy="78" rx="10" ry="12" fill="#212529"/><ellipse cx="122" cy="78" rx="10" ry="12" fill="#212529"/>
  <circle cx="82" cy="73" r="4" fill="#fff"/><circle cx="126" cy="73" r="4" fill="#fff"/></g>
  ${mouth}
  <circle cx="58" cy="100" r="7" fill="#ffc9c9"/><circle cx="142" cy="100" r="7" fill="#ffc9c9"/>
  <rect x="22" y="80" width="12" height="26" rx="6" fill="${c}"/><rect x="166" y="80" width="12" height="26" rx="6" fill="${c}"/>
  <rect x="56" y="146" width="88" height="62" rx="22" fill="${c}"/>
  <circle cx="100" cy="174" r="13" fill="#ffd43b"/><path d="M94 174 l5 5 9 -10" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="arm"><rect x="14" y="112" width="44" height="14" rx="7" fill="${c}" transform="rotate(-35 20 112)"/></g>
  <rect x="142" y="152" width="40" height="14" rx="7" fill="${c}" transform="rotate(25 142 152)"/>
  <rect x="68" y="206" width="20" height="18" rx="6" fill="#495057"/><rect x="112" y="206" width="20" height="18" rx="6" fill="#495057"/>
</svg>`;
};

HV.diagrams = {};

/* flow: steps connected by arrows with travelling dots */
HV.diagrams.flow = function (s, box) {
  const w = HV.el('div', { class: 'd-flow' });
  s.steps.forEach((st, i) => {
    if (i) { const a = HV.el('div', { class: 'd-arrow' }, '<i></i>'); a.firstChild.style.animationDelay = (i * 0.4) + 's'; w.appendChild(a); }
    const n = HV.el('div', { class: 'd-node', style: `animation-delay:${i * 0.35}s` },
      `<span class="di" style="animation-delay:${i * 0.3}s">${st.i}</span><b>${st.t}</b>${st.s ? `<small>${st.s}</small>` : ''}`);
    if (st.c) n.style.borderColor = st.c;
    w.appendChild(n);
  });
  box.appendChild(w);
};

/* cycle: nodes around a rotating ring, highlight travels round */
HV.diagrams.cycle = function (s, box) {
  const w = HV.el('div', { class: 'd-cycle' });
  const n = s.steps.length, T = n * 1.4;
  w.appendChild(HV.el('div', { class: 'ring' }));
  w.appendChild(HV.el('div', { class: 'center' }, s.center || ''));
  s.steps.forEach((st, i) => {
    const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
    const x = 50 + 37 * Math.cos(ang), y = 50 + 37 * Math.sin(ang);
    const c = HV.el('div', { class: 'cn', style: `left:${x}%;top:${y}%;--T:${T}s;animation-delay:${i * 1.4}s` },
      `<span class="di">${st.i}</span><b>${st.t}</b>${st.s ? `<small>${st.s}</small>` : ''}`);
    w.appendChild(c);
  });
  box.appendChild(w);
};

/* hub: centre with spokes */
HV.diagrams.hub = function (s, box) {
  const w = HV.el('div', { class: 'd-hub' });
  const n = s.spokes.length;
  let lines = '';
  const pos = s.spokes.map((sp, i) => {
    const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [50 + 38 * Math.cos(ang), 50 + 36 * Math.sin(ang)];
  });
  pos.forEach(p => { lines += `<line x1="50" y1="50" x2="${p[0]}" y2="${p[1]}" vector-effect="non-scaling-stroke"/>`; });
  w.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>`;
  w.appendChild(HV.el('div', { class: 'hc', style: 'left:50%;top:50%' }, `<div><span class="di">${s.center.i}</span>${s.center.t}</div>`));
  s.spokes.forEach((sp, i) => {
    w.appendChild(HV.el('div', { class: 'hs', style: `left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:${0.3 + i * 0.25}s` },
      `<span class="di">${sp.i}</span><b>${sp.t}</b>${sp.s ? `<br><small>${sp.s}</small>` : ''}`));
  });
  box.appendChild(w);
};

/* compare: two sides */
HV.diagrams.compare = function (s, box) {
  const w = HV.el('div', { class: 'd-compare' });
  const side = (d, r) => {
    const el = HV.el('div', { class: 'd-side' + (r ? ' r' : '') });
    el.innerHTML = `<span class="di">${d.i}</span><h5>${d.t}</h5><ul>${d.items.map((it, k) => `<li style="animation-delay:${0.4 + k * 0.5 + (r ? 0.25 : 0)}s">${it}</li>`).join('')}</ul>`;
    return el;
  };
  w.appendChild(side(s.left));
  w.appendChild(HV.el('div', { class: 'd-vs' }, `<span>${s.vs || 'VS'}</span>`));
  w.appendChild(side(s.right, 1));
  box.appendChild(w);
};

/* chat: messages appear one by one with typing indicator */
HV.diagrams.chat = function (s, box) {
  const w = HV.el('div', { class: 'd-chat' });
  box.appendChild(w);
  const add = m => {
    const who = m.who === 'user' ? (s.userName || 'Student') : m.who === 'ai' ? (s.aiName || 'AI Assistant') : '';
    w.appendChild(HV.el('div', { class: 'msg ' + m.who }, (who ? `<span class="who">${who}</span>` : '') + m.t));
  };
  if (HV.PRINT) { s.msgs.forEach(add); return; }
  let i = 0;
  const next = () => {
    if (!w.isConnected || i >= s.msgs.length) return;
    const m = s.msgs[i++];
    if (m.who === 'ai') {
      const t = HV.el('div', { class: 'typing' }, '<i></i><i></i><i></i>');
      w.appendChild(t);
      setTimeout(() => { t.remove(); add(m); setTimeout(next, 900); }, 1100);
    } else { add(m); setTimeout(next, 900); }
  };
  HV.whenVisible(box, next);
};

/* sort: items are classified one by one into bins */
HV.diagrams.sort = function (s, box) {
  const w = HV.el('div', { class: 'd-sort' });
  w.innerHTML = `<div class="chute"><span class="brain">${s.machine || '🤖'}</span><span class="current">${s.startText || 'Ready…'}</span></div>`;
  const bins = HV.el('div', { class: 'bins' });
  const binEls = s.bins.map(b => { const e = HV.el('div', { class: 'bin' }, `<h6>${b.i} ${b.t}</h6>`); if (b.c) e.style.borderColor = b.c; bins.appendChild(e); return e; });
  w.appendChild(bins); box.appendChild(w);
  const cur = w.querySelector('.current');
  const place = it => binEls[it.bin].appendChild(HV.el('span', { class: 'it' }, it.t));
  if (HV.PRINT) { s.items.forEach(place); cur.textContent = 'All sorted!'; return; }
  let i = 0;
  const next = () => {
    if (!w.isConnected) return;
    if (i >= s.items.length) { cur.textContent = '✅ All sorted!'; return; }
    const it = s.items[i++];
    cur.style.animation = 'none'; void cur.offsetWidth; cur.style.animation = '';
    cur.innerHTML = it.t;
    setTimeout(() => { place(it); setTimeout(next, 500); }, 1000);
  };
  HV.whenVisible(box, next);
};

/* bars: animated bar chart (null = missing value) */
HV.diagrams.bars = function (s, box) {
  const w = HV.el('div', { class: 'd-bars' });
  const max = Math.max(...s.data.map(d => d[1] || 0)) * 1.15;
  s.data.forEach((d, i) => {
    const miss = d[1] == null;
    const h = miss ? 45 : d[1] / max * 100;
    const b = HV.el('div', { class: 'bar' });
    b.innerHTML = `<span style="bottom:calc(${h}% + 4px)">${miss ? '?' : d[1]}</span><i class="${miss ? 'miss' : ''}" style="height:${h}%;animation-delay:${i * 0.18}s"></i><em>${d[0]}</em>`;
    w.appendChild(b);
  });
  if (s.title) box.appendChild(HV.el('div', { style: 'text-align:center;font-weight:800' }, s.title));
  box.appendChild(w);
};

/* scatter: two classes, boundary line, blinking test points */
HV.diagrams.scatter = function (s, box) {
  const W = 520, H = 320, P = 36;
  const sx = x => P + x / 10 * (W - 2 * P), sy = y => H - P - y / 10 * (H - 2 * P);
  const cls = s.classes;
  let g = `<line x1="${P}" y1="${H - P}" x2="${W - P + 10}" y2="${H - P}" stroke="#868e96" stroke-width="2"/><line x1="${P}" y1="${H - P}" x2="${P}" y2="${P - 10}" stroke="#868e96" stroke-width="2"/>`;
  g += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="14" font-weight="700" fill="#495057">${s.xLabel || ''}</text>`;
  g += `<text x="14" y="${H / 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#495057" transform="rotate(-90 14 ${H / 2})">${s.yLabel || ''}</text>`;
  if (s.line) {
    const [x1, y1, x2, y2] = s.line;
    const len = Math.hypot(sx(x2) - sx(x1), sy(y2) - sy(y1));
    g += `<line class="bound" style="--len:${len}" x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="#212529" stroke-width="3" stroke-dasharray="${len}"/>`;
  }
  s.points.forEach((p, i) => {
    g += `<text class="pt" x="${sx(p[0])}" y="${sy(p[1])}" font-size="22" text-anchor="middle" dominant-baseline="central" style="animation-delay:${i * 0.07}s">${cls[p[2]].i}</text>`;
  });
  (s.test || []).forEach(p => {
    g += `<g class="test"><circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="16" fill="none" stroke="#f03e3e" stroke-width="3" stroke-dasharray="4 3"/><text x="${sx(p[0])}" y="${sy(p[1])}" font-size="16" text-anchor="middle" dominant-baseline="central">❓</text></g>`;
  });
  const w = HV.el('div', { class: 'd-scatter' }, `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`);
  w.appendChild(HV.el('div', { class: 'legend' }, cls.map(c => `<span>${c.i} ${c.t}</span>`).join('') + (s.test ? '<span>❓ new test example</span>' : '') + (s.line ? '<span>— learned boundary</span>' : '')));
  box.appendChild(w);
};

/* grid: table with highlighted cells (confusion / decision matrix) */
HV.diagrams.grid = function (s, box) {
  const w = HV.el('div', { class: 'd-grid' });
  let k = 0;
  let h = '<table>';
  if (s.cols) h += '<tr>' + s.cols.map(c => `<th style="animation-delay:${(k++) * 0.08}s">${c}</th>`).join('') + '</tr>';
  s.rows.forEach((r, ri) => {
    h += '<tr>' + r.map((c, ci) => {
      const mark = (s.marks || {})[ri + ',' + ci] || '';
      const tag = ci === 0 && s.rowHead !== false ? 'th' : 'td';
      return `<${tag} class="${mark}" style="animation-delay:${(k++) * 0.08}s">${c}</${tag}>`;
    }).join('') + '</tr>';
  });
  w.innerHTML = h + '</table>';
  box.appendChild(w);
};

/* layers: blocks stacking into a final result */
HV.diagrams.layers = function (s, box) {
  const w = HV.el('div', { class: 'd-layers' });
  const cols = ['#e8590c', '#7048e8', '#0c8599', '#2f9e44', '#c2255c', '#1971c2'];
  s.blocks.forEach((b, i) => {
    w.appendChild(HV.el('div', { class: 'd-layer', style: `animation-delay:${i * 0.6}s` },
      `<b style="background:${b.c || cols[i % cols.length]}">${b.i || ''} ${b.t}</b><span>${b.s}</span>`));
  });
  if (s.result) w.appendChild(HV.el('div', { class: 'd-result', style: `animation-delay:${s.blocks.length * 0.6 + 0.3}s` }, s.result));
  box.appendChild(w);
};

/* net: neural network with signals */
HV.diagrams.net = function (s, box) {
  const W = 600, H = 300, L = s.layers;
  const xs = L.map((_, i) => 70 + i * (W - 140) / (L.length - 1));
  const ys = L.map(n => Array.from({ length: n }, (_, j) => (H / (n + 1)) * (j + 1)));
  let edges = '', sig = '', nodes = '', labels = '';
  let k = 0;
  for (let i = 0; i < L.length - 1; i++) for (const y1 of ys[i]) for (const y2 of ys[i + 1]) {
    edges += `<line class="edge" x1="${xs[i]}" y1="${y1}" x2="${xs[i + 1]}" y2="${y2}"/>`;
    if ((k++) % 2 === 0) sig += `<line class="sig" x1="${xs[i]}" y1="${y1}" x2="${xs[i + 1]}" y2="${y2}" style="animation-delay:${i * 0.7 + (k % 5) * 0.15}s"/>`;
  }
  ys.forEach((col, i) => col.forEach((y, j) => {
    nodes += `<circle class="n" cx="${xs[i]}" cy="${y}" r="17"/>`;
    const lab = i === 0 ? (s.inLabels || [])[j] : i === L.length - 1 ? (s.outLabels || [])[j] : null;
    if (lab) labels += `<text x="${i === 0 ? xs[i] - 24 : xs[i] + 24}" y="${y + 5}" font-size="14" font-weight="700" text-anchor="${i === 0 ? 'end' : 'start'}" fill="#343a40">${lab}</text>`;
  }));
  const heads = (s.heads || []).map((h, i) => `<text x="${xs[i]}" y="${H - 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#868e96">${h}</text>`).join('');
  box.appendChild(HV.el('div', { class: 'd-net' }, `<svg viewBox="-80 0 ${W + 160} ${H + 6}">${edges}${sig}${nodes}${labels}${heads}</svg>`));
};

/* pixels: picture -> grid of numbers */
HV.diagrams.pixels = function (s, box) {
  const rows = s.grid;
  const n = rows[0].length;
  const mk = nums => {
    let h = `<div class="pgrid" style="grid-template-columns:repeat(${n},30px)">`;
    rows.forEach((r, ri) => [...r].forEach((ch, ci) => {
      const on = ch === '#';
      h += `<i class="${nums ? (on ? 'on' : 'off') : (on ? 'on' : 'off')}" style="animation-delay:${nums ? (ri * n + ci) * 0.012 + 0.8 : 0}s">${nums ? (on ? 1 : 0) : ''}</i>`;
    }));
    return h + '</div>';
  };
  box.appendChild(HV.el('div', { class: 'd-pixels' }, `<div style="text-align:center"><b>What you see</b>${mk(false)}</div><div style="font-size:40px;animation:pulse 1.4s infinite">➡️</div><div style="text-align:center"><b>What the computer sees</b>${mk(true)}</div>`));
};

HV.whenVisible = function (el, fn) {
  if (!('IntersectionObserver' in window)) return fn();
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: 0.25 });
  io.observe(el);
};

HV.renderDiagram = function (spec) {
  const fig = HV.el('figure', { class: 'diagram' });
  fig.style.margin = '22px 0';
  const head = HV.el('div', { class: 'dhead' }, `<b>🎬 ${spec.title || 'Watch it work'}</b>`);
  const rb = HV.el('button', { class: 'replay no-print' }, '↻ Replay');
  head.appendChild(rb);
  fig.appendChild(head);
  const stage = HV.el('div');
  fig.appendChild(stage);
  const draw = () => { stage.innerHTML = ''; (HV.diagrams[spec.type] || (() => { stage.textContent = 'Unknown diagram ' + spec.type; }))(spec, stage); };
  rb.onclick = draw;
  draw();
  if (spec.caption || spec.explain) {
    fig.appendChild(HV.el('figcaption', null,
      (spec.caption ? `<b>What is happening?</b> ${spec.caption}` : '') +
      (spec.explain ? `<ol>${spec.explain.map(x => `<li>${x}</li>`).join('')}</ol>` : '')));
  }
  return fig;
};
