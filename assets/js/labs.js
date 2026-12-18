/* Havins AI Workbooks — interactive lab widgets (all run locally, no data leaves the browser) */
window.HV = window.HV || {};
HV.labs = {};
(function () {
  const el = (t, a, h) => HV.el(t, a, h);
  const btn = (t, f, cls) => { const b = el('button', { class: 'btn small ' + (cls || '') }, t); b.onclick = f; return b; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ===== generic: sort cards into zones ===== */
  HV.labs.cardSort = function (d, box) {
    let sel = null;
    const pool = el('div', { class: 'cards' });
    const zones = el('div', { class: 'zones' });
    const fb = el('div', { class: 'feedback', style: 'margin-top:8px' });
    const zoneEls = d.cats.map((c, i) => { const z = el('div', { class: 'zone' }, `<h6>${c.i || ''} ${c.t}</h6>`); z.onclick = () => { if (sel) { z.appendChild(sel); sel.classList.remove('sel'); sel._zone = i; sel = null; } }; zones.appendChild(z); return z; });
    const cards = shuffle(d.items).map(it => { const c = el('div', { class: 'card' }, it[0]); c._ans = it[1]; c._why = it[2]; c.onclick = e => { e.stopPropagation(); document.querySelectorAll('.card.sel').forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); }; pool.appendChild(c); return c; });
    pool.onclick = () => { if (sel) { pool.appendChild(sel); sel.classList.remove('sel'); sel._zone = undefined; sel = null; } };
    box.append(el('p', { style: 'margin:0 0 8px' }, d.intro || 'Tap a card, then tap the box where it belongs.'), pool, zones);
    const why = el('ul', { style: 'margin-top:6px' });
    box.appendChild(el('div', { class: 'row', style: 'margin-top:10px' })).append(
      btn('✔ Check', () => {
        let ok = 0; why.innerHTML = '';
        cards.forEach(c => { c.classList.remove('ok', 'no'); if (c._zone === undefined) return; const g = c._zone === c._ans; c.classList.add(g ? 'ok' : 'no'); ok += g; if (!g && c._why) why.insertAdjacentHTML('beforeend', `<li><b>${c.textContent}:</b> ${c._why}</li>`); });
        fb.textContent = `${ok} / ${cards.length} correct` + (ok === cards.length ? ' 🎉' : ''); fb.className = 'feedback ' + (ok === cards.length ? 'good' : 'bad');
      }),
      btn('↺ Reset', () => { cards.forEach(c => { c.classList.remove('ok', 'no'); c._zone = undefined; pool.appendChild(c); }); fb.textContent = ''; why.innerHTML = ''; }, 'ghost'), fb);
    box.appendChild(why);
  };

  /* ===== generic: spot the errors in an AI answer ===== */
  HV.labs.spotError = function (d, box) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro || 'Click every sentence you think is wrong or doubtful. Then press Check.'));
    const card = el('div', { class: 'msg ai', style: 'max-width:100%' }, `<span class="who">${d.aiName || 'AI answer'}</span>`);
    const ss = d.sentences.map(s => { const sp = el('span', { class: 'sentence' }, s[0] + ' '); sp._bad = s[1]; sp._fix = s[2]; sp.onclick = () => sp.classList.toggle('flag'); card.appendChild(sp); return sp; });
    box.appendChild(card);
    const fb = el('div', { class: 'feedback', style: 'margin-top:8px' });
    const notes = el('div');
    box.appendChild(el('div', { class: 'row', style: 'margin-top:10px' })).append(btn('🔍 Check', () => {
      let found = 0, wrong = 0, total = 0; notes.innerHTML = '';
      ss.forEach(s => {
        const f = s.classList.contains('flag'); s.classList.remove('good', 'missed');
        if (s._bad) { total++; if (f) { found++; s.classList.add('good'); } else s.classList.add('missed'); notes.insertAdjacentHTML('beforeend', `<span class="fixnote">✔ Correction: ${s._fix}</span>`); }
        else if (f) wrong++;
      });
      fb.innerHTML = `You found <b>${found}</b> of <b>${total}</b> problems${wrong ? ` and flagged ${wrong} correct sentence(s) by mistake` : ''}. ${found === total && !wrong ? '🕵️ Super fact-checker!' : 'Orange = missed problems.'}`;
    }), btn('↺ Reset', () => { ss.forEach(s => s.classList.remove('flag', 'good', 'missed')); notes.innerHTML = ''; fb.textContent = ''; }, 'ghost'));
    box.append(fb, notes);
  };

  /* ===== generic: simulated chatbot with prepared prompts ===== */
  HV.labs.chatSim = function (d, box) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro || 'Click a prompt to send it. Compare the answers.'));
    const chat = el('div', { class: 'chatbox' });
    chat.appendChild(el('div', { class: 'msg note' }, `🤖 ${d.aiName || 'Havi Bot'} (practice chatbot — answers are pre-written for learning)`));
    const qb = el('div', { class: 'qbtns' });
    d.prompts.forEach(p => qb.appendChild(btn(p.label ? `${p.label}: “${p.q}”` : `“${p.q}”`, () => {
      chat.appendChild(el('div', { class: 'msg user' }, `<span class="who">You</span>${p.q}`));
      const t = el('div', { class: 'typing' }, '<i></i><i></i><i></i>'); chat.appendChild(t); chat.scrollTop = 1e6;
      setTimeout(() => { t.remove(); chat.appendChild(el('div', { class: 'msg ai' }, `<span class="who">${d.aiName || 'Havi Bot'}</span>${p.a}`)); if (p.note) chat.appendChild(el('div', { class: 'msg note' }, '💡 ' + p.note)); chat.scrollTop = 1e6; }, 900);
    }, 'ghost')));
    box.append(chat, qb);
  };

  /* ===== generic: flip cards ===== */
  HV.labs.flipCards = function (d, box) {
    if (d.intro) box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const g = el('div', { class: 'flipcards' });
    d.cards.forEach(c => { const f = el('div', { class: 'flip' }, `<div class="in"><div class="f"><span class="di">${c.i || '❓'}</span>${c.f}<small style="color:var(--muted);margin-top:6px">tap to flip</small></div><div class="b">${c.b}</div></div>`); f.onclick = () => f.classList.toggle('on'); g.appendChild(f); });
    box.appendChild(g);
  };

  /* ===== generic: form -> template builder (prompt recipe, notes, canvases) ===== */
  HV.labs.template = function (d, box, ctx) {
    const saved = ctx.store.get(ctx.key, {});
    if (d.intro) box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const f = el('div', { class: 'formgrid' });
    const inputs = {};
    d.fields.forEach(fl => {
      f.appendChild(el('label', null, `${fl.i || ''} ${fl.label}`));
      let inp;
      if (fl.opts) inp = el('select', null, fl.opts.map(o => `<option>${o}</option>`).join(''));
      else inp = el('input', { placeholder: fl.ph || '' });
      if (saved[fl.k] != null) inp.value = saved[fl.k]; else if (fl.v) inp.value = fl.v;
      inp.oninput = inp.onchange = () => { saved[fl.k] = inp.value; ctx.store.set(ctx.key, saved); upd(); };
      inputs[fl.k] = inp; f.appendChild(inp);
    });
    const out = el('div', { class: 'out' });
    const meter = el('div', { class: 'meter' }, '<i></i>');
    const lbl = el('div', { style: 'font-weight:800' });
    box.append(f, el('div', { style: 'margin-top:10px;font-weight:800' }, d.outTitle || '📋 Your result'), out);
    if (d.score) box.append(meter, lbl);
    const copy = btn('📋 Copy', () => { navigator.clipboard && navigator.clipboard.writeText(out.textContent); copy.textContent = '✔ Copied'; setTimeout(() => copy.textContent = '📋 Copy', 1200); }, 'ghost');
    box.appendChild(el('div', { class: 'row', style: 'margin-top:8px' })).appendChild(copy);
    function upd() {
      let filled = 0;
      const txt = d.template.replace(/\{(\w+)\}/g, (m, k) => { const v = (inputs[k] && inputs[k].value.trim()) || ''; if (v) filled++; return v || `[${(d.fields.find(x => x.k === k) || {}).label || k}]`; });
      out.textContent = txt.replace(/\s+\./g, '.');
      if (d.score) { const p = Math.round(filled / d.fields.length * 100); meter.firstChild.style.width = p + '%'; lbl.textContent = p === 100 ? '⭐ Complete recipe — a clear, specific prompt!' : `Recipe ${p}% complete — fill every part for the best result.`; }
    }
    upd();
  };

  /* ===== L1: robot instructions on a grid ===== */
  HV.labs.robotGrid = function (d, box) {
    let lvl = 0, prog = [];
    const info = el('p', { style: 'margin:0 0 8px' });
    const grid = el('div', { class: 'grid-robot' });
    const cmds = el('div', { class: 'cmds' });
    const fb = el('div', { class: 'feedback' });
    const arrows = { U: '⬆️', D: '⬇️', L: '⬅️', R: '➡️' };
    const draw = (pos, trail) => {
      const P = d.puzzles[lvl]; grid.style.gridTemplateColumns = `repeat(${P.size},46px)`; grid.innerHTML = '';
      for (let r = 0; r < P.size; r++) for (let c = 0; c < P.size; c++) {
        const wall = P.walls.some(w => w[0] === r && w[1] === c);
        const i = el('i', { class: wall ? 'wall' : '' });
        if (pos[0] === r && pos[1] === c) i.textContent = '🤖'; else if (P.goal[0] === r && P.goal[1] === c) i.textContent = P.goalIcon || '⭐'; else if (trail && trail.has(r + ',' + c)) i.textContent = '·';
        grid.appendChild(i);
      }
    };
    const load = () => { prog = []; cmds.innerHTML = '<span style="background:none;color:#9aa3c7">Your program will appear here…</span>'; fb.textContent = ''; const P = d.puzzles[lvl]; info.innerHTML = `<b>Puzzle ${lvl + 1} of ${d.puzzles.length}:</b> ${P.text}`; draw(P.start); };
    const pad = el('div', { class: 'row' });
    Object.keys(arrows).forEach(k => pad.appendChild(btn(arrows[k], () => { if (!prog.length) cmds.innerHTML = ''; prog.push(k); cmds.appendChild(el('span', null, arrows[k])); }, 'ghost')));
    pad.append(btn('▶ Run', () => {
      const P = d.puzzles[lvl]; let pos = P.start.slice(); const trail = new Set(); let i = 0;
      const step = () => {
        if (i >= prog.length) { const win = pos[0] === P.goal[0] && pos[1] === P.goal[1]; fb.innerHTML = win ? `🎉 Reached the goal in ${prog.length} steps! ${prog.length > P.best ? `Can you do it in ${P.best}?` : 'Perfect program!'}` : '🤔 The robot stopped before the goal. Computers do exactly what you say — check your steps!'; fb.className = 'feedback ' + (win ? 'good' : 'bad'); return; }
        const k = prog[i++]; const n = [pos[0] + (k === 'D') - (k === 'U'), pos[1] + (k === 'R') - (k === 'L')];
        if (n[0] < 0 || n[1] < 0 || n[0] >= P.size || n[1] >= P.size || P.walls.some(w => w[0] === n[0] && w[1] === n[1])) { fb.innerHTML = `💥 Bump! Step ${i} hits a wall or the edge. The robot cannot guess what you meant.`; fb.className = 'feedback bad'; return; }
        trail.add(pos.join(',')); pos = n; draw(pos, trail); setTimeout(step, 380);
      };
      step();
    }), btn('⌫ Undo', () => { prog.pop(); cmds.lastChild && cmds.removeChild(cmds.lastChild); }, 'ghost'), btn('🗑 Clear', load, 'ghost'), btn('Next puzzle ➜', () => { lvl = (lvl + 1) % d.puzzles.length; load(); }, 'alt'));
    box.append(info, grid, cmds, pad, fb); load();
  };

  /* ===== L1: teach the machine (nearest-neighbour fruit classifier) ===== */
  HV.labs.teachMachine = function (d, box) {
    const ex = d.examples.map(e => Object.assign({ on: true }, e));
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, '<b>Step 1 — Training:</b> Tap a picture to put it in or take it out of the training set. Only green-bordered pictures are used to teach the AI.'));
    const tr = el('div', { class: 'cards' });
    const drawTr = () => { tr.innerHTML = ''; ex.forEach(e => { const c = el('div', { class: 'card' + (e.on ? ' ok' : ''), title: e.name }, `${e.i} ${e.name}<br><small>label: <b>${e.label}</b></small>`); c.onclick = () => { e.on = !e.on; drawTr(); }; tr.appendChild(c); }); };
    drawTr();
    box.appendChild(tr);
    const pres = el('div', { class: 'row', style: 'margin:8px 0' });
    (d.presets || []).forEach(p => pres.appendChild(btn(p.t, () => { ex.forEach(e => e.on = p.f(e)); drawTr(); res.innerHTML = ''; }, 'ghost')));
    box.appendChild(pres);
    box.appendChild(el('p', { style: 'margin:12px 0 8px' }, '<b>Step 2 — Testing:</b> Show the AI a new picture it has never seen. It finds the training picture that looks most similar.'));
    const tests = el('div', { class: 'row' });
    const res = el('div', { style: 'margin-top:10px' });
    d.tests.forEach(t => tests.appendChild(btn(`${t.i} ${t.name}`, () => {
      const train = ex.filter(e => e.on);
      if (!train.length) { res.innerHTML = '<b class="tag-no">The AI has no training examples, so it cannot learn anything!</b>'; return; }
      let best = null, bd = 1e9;
      train.forEach(e => { const dd = d.features.reduce((s, f) => s + Math.pow((e[f] - t[f]), 2), 0); if (dd < bd) { bd = dd; best = e; } });
      const conf = Math.max(5, Math.round(100 - Math.sqrt(bd) * 9));
      const right = best.label === t.label;
      res.innerHTML = `<div class="msg ai" style="max-width:100%"><span class="who">AI prediction</span>I think ${t.i} is <b>${best.label}</b> (confidence ${conf}%) because it looks most like the training picture ${best.i} <i>${best.name}</i>.</div>
        <p class="${right ? 'tag-ok' : 'tag-no'}">${right ? '✅ Correct!' : `❌ Wrong — it is really ${t.label}. The training examples did not cover this kind of ${t.label.toLowerCase()}. Add more varied examples and test again!`}</p>`;
    }, 'ghost')));
    box.append(tests, res);
  };

  /* ===== L1: keyword spam filter ===== */
  HV.labs.spamFilter = function (d, box, ctx) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'Type words that you think appear in <b>spam</b> messages, separated by commas. Your filter marks a message as spam if it contains any of your words.'));
    const inp = el('input', { class: 'w-input', value: ctx.store.get(ctx.key, 'free, winner') });
    const list = el('div', { style: 'margin-top:10px' });
    const stats = el('div', { class: 'row', style: 'margin-top:10px' });
    const run = () => {
      ctx.store.set(ctx.key, inp.value);
      const words = inp.value.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
      let tp = 0, fp = 0, fn = 0, tn = 0; list.innerHTML = '';
      d.messages.forEach(m => {
        const pred = words.some(w => m[0].toLowerCase().includes(w)); const truth = m[1];
        if (pred && truth) tp++; else if (pred && !truth) fp++; else if (!pred && truth) fn++; else tn++;
        const ok = pred === truth;
        list.appendChild(el('div', { class: 'msg ' + (pred ? 'note' : 'ai'), style: 'max-width:100%;margin:4px 0' }, `${pred ? '🚫 SPAM' : '📥 INBOX'} — ${m[0]} <b class="${ok ? 'tag-ok' : 'tag-no'}">${ok ? '✔' : truth ? '✘ missed spam' : '✘ real message blocked!'}</b>`));
      });
      const acc = Math.round((tp + tn) / d.messages.length * 100);
      stats.innerHTML = `<div class="stat"><b>${acc}%</b><small>accuracy</small></div><div class="stat"><b>${tp}</b><small>spam caught</small></div><div class="stat"><b>${fn}</b><small>spam missed</small></div><div class="stat"><b>${fp}</b><small>real messages blocked</small></div>`;
    };
    inp.oninput = run;
    box.append(inp, stats, list); run();
  };

  /* ===== L2: prompt quality meter ===== */
  HV.labs.promptMeter = function (d, box, ctx) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'Type a prompt. The meter checks for the parts that make a prompt clear. (It checks structure, not whether the topic is good!)'));
    const ta = el('textarea', { class: 'w-input', rows: 3, style: 'width:100%' }); ta.value = ctx.store.get(ctx.key, 'Tell me about volcanoes.');
    const meter = el('div', { class: 'meter' }, '<i></i>');
    const ul = el('ul', { class: 'checks' });
    const ex = el('div', { class: 'row' });
    (d.examples || []).forEach(e => ex.appendChild(btn(e, () => { ta.value = e; run(); }, 'ghost')));
    const rules = [
      ['🎯 Clear task (explain, list, compare, write, create…)', /\b(explain|list|compare|write|create|describe|summari[sz]e|give|make|suggest|plan|draw|design|translate|check|solve|teach|help)\b/i],
      ['👥 Audience (who is it for?)', /\b(for (a|an|my|the)?\s?\w*\s?(student|class|kid|child|children|beginner|friend|grandparent|parent|reader|audience)s?|year[- ]old|class \d|grade \d)\b/i],
      ['📐 Format (bullets, steps, table, poem…)', /\b(bullet|points?|list|table|steps?|paragraphs?|sentences?|poem|quiz|questions?|outline|chart|timetable|slides?|story|email|letter)\b/i],
      ['📏 Limits (how long, how simple)', /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\b.*\b(words?|sentences?|points?|bullets?|lines?|minutes?|questions?|ideas?)\b|\b(simple|short|brief|under|less than|no more than|only|easy)\b/i],
      ['🧩 Context or example (topic details, analogy, situation)', /\b(about|using|use|with|include|example|analogy|because|like|such as|in the context)\b/i],
      ['📝 Enough detail (at least 12 words)', s => s.trim().split(/\s+/).length >= 12]
    ];
    const run = () => {
      ctx.store.set(ctx.key, ta.value); let s = 0; ul.innerHTML = '';
      rules.forEach(r => { const ok = typeof r[1] === 'function' ? r[1](ta.value) : r[1].test(ta.value); s += ok; ul.insertAdjacentHTML('beforeend', `<li>${ok ? '✅' : '⬜'} ${r[0]}</li>`); });
      meter.firstChild.style.width = (s / rules.length * 100) + '%';
      ul.insertAdjacentHTML('beforeend', `<li><b>${s <= 2 ? '🌱 Vague prompt — add more parts.' : s <= 4 ? '🌿 Getting clearer!' : '🌳 Strong, specific prompt!'}</b></li>`);
    };
    ta.oninput = run;
    box.append(ta, meter, ul, el('p', { style: 'margin:6px 0 4px;font-weight:700' }, 'Try these examples:'), ex); run();
  };

  /* ===== L2: study timetable planner ===== */
  HV.labs.timetable = function (d, box, ctx) {
    const s = Object.assign({ subj: 'Maths, Science, English', days: 3, mins: 90, block: 30, brk: 10 }, ctx.store.get(ctx.key, {}));
    const f = el('div', { class: 'formgrid' });
    const mk = (k, label, type) => { f.appendChild(el('label', null, label)); const i = el('input', { type: type || 'text', value: s[k] }); i.oninput = () => { s[k] = type ? +i.value : i.value; ctx.store.set(ctx.key, s); run(); }; f.appendChild(i); };
    mk('subj', '📚 Subjects (comma separated)'); mk('days', '📅 Number of days', 'number'); mk('mins', '⏰ Free minutes per day', 'number'); mk('block', '⏱️ Study block (minutes)', 'number'); mk('brk', '☕ Break (minutes)', 'number');
    const out = el('div'), warn = el('div', { class: 'notice', style: 'margin-top:8px' });
    const run = () => {
      const subs = s.subj.split(',').map(x => x.trim()).filter(Boolean); out.innerHTML = '';
      if (!subs.length || s.days < 1 || s.block < 5) { out.textContent = 'Add subjects, days and a block length.'; return; }
      const per = Math.max(0, Math.floor((s.mins + s.brk) / (s.block + s.brk)));
      let k = 0, h = '<table class="tbl"><tr><th>Day</th><th>Plan</th></tr>';
      for (let day = 1; day <= Math.min(s.days, 14); day++) {
        const items = []; let t = 0;
        for (let b = 0; b < per; b++) { items.push(`🟦 ${subs[k++ % subs.length]} (${s.block} min)`); t += s.block; if (b < per - 1) { items.push(`☕ break ${s.brk} min`); t += s.brk; } }
        h += `<tr><td><b>Day ${day}</b></td><td>${items.join(' → ') || '—'} <small>(${t} min)</small></td></tr>`;
      }
      out.innerHTML = h + '</table>';
      warn.innerHTML = per === 0 ? '⚠️ Your free time is shorter than one study block. Make blocks shorter!' : `🤔 <b>Reality check:</b> ${per} block(s) per day. Is ${s.mins} minutes really free every day? Did you leave time for homework, play, meals and sleep? A good plan is one you can actually follow.`;
    };
    box.append(f, out, warn); run();
  };

  /* ===== L3: data table -> live bar chart ===== */
  HV.labs.dataChart = function (d, box, ctx) {
    const rows = ctx.store.get(ctx.key, null) || d.rows.map(r => r.slice());
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const t = el('table', { class: 'tbl', style: 'max-width:420px' });
    const chart = el('div');
    const stats = el('div', { class: 'row', style: 'margin-top:8px' });
    const draw = () => {
      ctx.store.set(ctx.key, rows);
      const vals = rows.map(r => r[1] === '' || r[1] == null || isNaN(+r[1]) ? null : +r[1]);
      chart.innerHTML = ''; HV.diagrams.bars({ data: rows.map((r, i) => [r[0], vals[i]]) }, chart);
      const known = vals.filter(v => v != null);
      const avg = known.length ? (known.reduce((a, b) => a + b, 0) / known.length) : 0;
      const miss = vals.length - known.length;
      const mx = Math.max(...known), mn = Math.min(...known);
      stats.innerHTML = `<div class="stat"><b>${known.length}</b><small>values</small></div><div class="stat"><b style="color:${miss ? 'var(--bad)' : 'var(--ok)'}">${miss}</b><small>missing</small></div><div class="stat"><b>${avg.toFixed(1)}</b><small>average</small></div><div class="stat"><b>${known.length ? rows[vals.indexOf(mx)][0] : '-'}</b><small>highest</small></div><div class="stat"><b>${known.length ? rows[vals.indexOf(mn)][0] : '-'}</b><small>lowest</small></div>`;
    };
    t.innerHTML = `<tr><th>${d.cols[0]}</th><th>${d.cols[1]}</th></tr>`;
    rows.forEach(r => { const tr = el('tr'); tr.appendChild(el('td', null, `<b>${r[0]}</b>`)); const td = el('td'); const i = el('input', { value: r[1] == null ? '' : r[1], placeholder: 'missing' }); i.oninput = () => { r[1] = i.value; draw(); }; td.appendChild(i); tr.appendChild(td); t.appendChild(tr); });
    box.append(t, chart, stats, el('div', { class: 'row' })); box.lastChild.append(btn('↺ Original data', () => { ctx.store.set(ctx.key, null); box.innerHTML = ''; HV.labs.dataChart(d, box, ctx); }, 'ghost'));
    draw();
  };

  /* ===== shared 2-D canvas plotter ===== */
  function plot2d(box, opts) {
    const W = 520, H = 360, P = 30;
    const cv = el('canvas', { class: 'plot', width: W, height: H });
    const g = cv.getContext('2d');
    const toPx = (x, y) => [P + x / 10 * (W - 2 * P), H - P - y / 10 * (H - 2 * P)];
    const fromPx = (px, py) => [(px - P) / (W - 2 * P) * 10, (H - P - py) / (H - 2 * P) * 10];
    cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); const [x, y] = fromPx((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height); if (x >= 0 && x <= 10 && y >= 0 && y <= 10) opts.onClick(x, y); });
    box.appendChild(cv);
    return {
      clear(shade) {
        g.clearRect(0, 0, W, H);
        if (shade) for (let x = 0; x < 10; x += 0.25) for (let y = 0; y < 10; y += 0.25) { const c = shade(x + 0.125, y + 0.125); if (c == null) continue; g.fillStyle = c; const [px, py] = toPx(x, y + 0.25); g.fillRect(px, py, (W - 2 * P) / 40 + 0.5, (H - 2 * P) / 40 + 0.5); }
        g.strokeStyle = '#868e96'; g.lineWidth = 2; g.beginPath(); g.moveTo(P, P - 10); g.lineTo(P, H - P); g.lineTo(W - P + 10, H - P); g.stroke();
        g.fillStyle = '#495057'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText(opts.xLabel || '', W / 2, H - 8);
        g.save(); g.translate(12, H / 2); g.rotate(-Math.PI / 2); g.fillText(opts.yLabel || '', 0, 0); g.restore();
      },
      emoji(x, y, t, ring) { const [px, py] = toPx(x, y); g.font = '20px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, px, py); if (ring) { g.strokeStyle = ring; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 15, 0, 7); g.stroke(); } },
      line(x1, y1, x2, y2) { const a = toPx(x1, y1), b = toPx(x2, y2); g.strokeStyle = '#212529'; g.lineWidth = 3; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    };
  }

  /* ===== L3: k-nearest-neighbour train/test lab ===== */
  HV.labs.knnLab = function (d, box) {
    const C = d.classes; let pts = [], cur = 0, k = 3, shade = true;
    const preset = name => { pts = d.presets[name].map(p => ({ x: p[0], y: p[1], c: p[2], test: false })); split(false); };
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'Pick a label, then click the chart to add training examples. Then make a test set and see how well the model does on examples it has <b>never seen</b>.'));
    const ctl = el('div', { class: 'row', style: 'margin-bottom:8px' });
    const lbtns = C.map((c, i) => { const b = btn(`${c.i} add ${c.t}`, () => { cur = i; lbtns.forEach((x, j) => x.classList.toggle('ghost', j !== i)); }, i ? 'ghost' : ''); return b; });
    ctl.append(...lbtns);
    const kSel = el('select', { class: 'w-input', style: 'width:auto' }, '<option value="1">k = 1</option><option value="3" selected>k = 3</option><option value="5">k = 5</option>');
    kSel.onchange = () => { k = +kSel.value; draw(); };
    ctl.appendChild(kSel);
    box.appendChild(ctl);
    const P = plot2d(box, { xLabel: d.xLabel, yLabel: d.yLabel, onClick: (x, y) => { pts.push({ x, y, c: cur, test: false }); draw(); } });
    const stats = el('div', { class: 'row', style: 'margin-top:8px' });
    const ctl2 = el('div', { class: 'row', style: 'margin-top:8px' });
    const split = (doDraw = true) => { pts.forEach(p => p.test = false); shuffle(pts).slice(0, Math.round(pts.length * 0.3)).forEach(p => p.test = true); if (doDraw !== false) draw(); else draw(); };
    ctl2.append(btn('✂️ Make test set (30%)', () => split()), btn('🎨 Show/hide model map', () => { shade = !shade; draw(); }, 'ghost'));
    Object.keys(d.presets).forEach(n => ctl2.appendChild(btn('📦 ' + n, () => preset(n), 'ghost')));
    ctl2.appendChild(btn('🗑 Clear', () => { pts = []; draw(); }, 'ghost'));
    box.append(stats, ctl2);
    const predict = (x, y) => { const tr = pts.filter(p => !p.test); if (!tr.length) return null; const nn = tr.map(p => [Math.hypot(p.x - x, p.y - y), p.c]).sort((a, b) => a[0] - b[0]).slice(0, k); const v = C.map((_, i) => nn.filter(n => n[1] === i).length); return v.indexOf(Math.max(...v)); };
    function draw() {
      P.clear(shade ? (x, y) => { const c = predict(x, y); return c == null ? null : C[c].bg; } : null);
      let ok = 0, n = 0; const per = C.map(() => [0, 0]);
      pts.forEach(p => { if (p.test) { const pr = predict(p.x, p.y); const g = pr === p.c; n++; ok += g; per[p.c][1]++; per[p.c][0] += g; P.emoji(p.x, p.y, C[p.c].i, g ? '#2b8a3e' : '#e03131'); } else P.emoji(p.x, p.y, C[p.c].i); });
      stats.innerHTML = `<div class="stat"><b>${pts.filter(p => !p.test).length}</b><small>training</small></div><div class="stat"><b>${n}</b><small>test</small></div><div class="stat"><b>${n ? Math.round(ok / n * 100) + '%' : '–'}</b><small>test accuracy</small></div>` + C.map((c, i) => `<div class="stat"><b>${per[i][1] ? Math.round(per[i][0] / per[i][1] * 100) + '%' : '–'}</b><small>${c.i} ${c.t} correct</small></div>`).join('');
    }
    preset(Object.keys(d.presets)[0]);
  };

  /* ===== L3: confusion matrix (recycling sorter) ===== */
  HV.labs.confusion = function (d, box) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const g = el('div', { class: 'cards' });
    d.items.forEach(it => g.appendChild(el('div', { class: 'card', style: 'cursor:default' }, `${it[0]}<br><small>truth: <b>${d.labels[it[1]]}</b><br>AI said: <b>${d.labels[it[2]]}</b></small>`)));
    box.appendChild(g);
    const cnt = (t, p) => d.items.filter(i => i[1] === t && i[2] === p).length;
    const f = el('div', { style: 'margin-top:12px' });
    f.innerHTML = `<p><b>Count them!</b> Fill in the confusion matrix:</p><table class="tbl" style="max-width:520px"><tr><th></th><th>AI said ${d.labels[0]}</th><th>AI said ${d.labels[1]}</th></tr>
      <tr><th>Really ${d.labels[0]}</th><td><input data-t="0" data-p="0" placeholder="?"></td><td><input data-t="0" data-p="1" placeholder="?"></td></tr>
      <tr><th>Really ${d.labels[1]}</th><td><input data-t="1" data-p="0" placeholder="?"></td><td><input data-t="1" data-p="1" placeholder="?"></td></tr></table>`;
    box.appendChild(f);
    const out = el('div', { style: 'margin-top:8px' });
    box.appendChild(el('div', { class: 'row', style: 'margin-top:8px' })).append(btn('✔ Check my counts', () => {
      let all = true; f.querySelectorAll('input').forEach(i => { const ok = +i.value === cnt(+i.dataset.t, +i.dataset.p) && i.value !== ''; i.className = ok ? 'ok' : 'no'; all = all && ok; });
      const acc = Math.round(d.items.filter(i => i[1] === i[2]).length / d.items.length * 100);
      const groups = [...new Set(d.items.map(i => i[3]))];
      out.innerHTML = (all ? '<p class="tag-ok">🎉 All counts correct!</p>' : '<p class="tag-no">Some counts are off — count again carefully.</p>') +
        `<div class="row"><div class="stat"><b>${acc}%</b><small>overall accuracy</small></div>` + groups.map(gname => { const its = d.items.filter(i => i[3] === gname); const a = Math.round(its.filter(i => i[1] === i[2]).length / its.length * 100); return `<div class="stat"><b style="color:${a < 70 ? 'var(--bad)' : 'var(--ok)'}">${a}%</b><small>${gname} accuracy</small></div>`; }).join('') + `</div><p>🔎 <b>Look closely:</b> ${d.insight}</p>`;
    }));
    box.appendChild(out);
  };

  /* ===== L4: threshold, precision & recall ===== */
  HV.labs.threshold = function (d, box) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const sl = el('input', { type: 'range', min: 5, max: 95, value: 50, class: 'slider' });
    const lab = el('div', { style: 'font-weight:800' });
    const vis = el('div', { class: 'cards', style: 'margin-top:8px' });
    const stats = el('div', { class: 'row', style: 'margin-top:8px' });
    const run = () => {
      const th = +sl.value / 100; let tp = 0, fp = 0, fn = 0, tn = 0; vis.innerHTML = '';
      d.items.slice().sort((a, b) => b[1] - a[1]).forEach(it => {
        const pred = it[1] >= th; const t = it[2];
        if (pred && t) tp++; else if (pred && !t) fp++; else if (!pred && t) fn++; else tn++;
        vis.appendChild(el('div', { class: 'card ' + (pred === !!t ? 'ok' : 'no'), style: 'cursor:default' }, `${pred ? '🚩' : '✅'} ${it[0]}<br><small>score ${Math.round(it[1] * 100)}% · really ${t ? d.pos : d.neg}</small>`));
      });
      const prec = tp + fp ? tp / (tp + fp) : 0, rec = tp + fn ? tp / (tp + fn) : 0, acc = (tp + tn) / d.items.length;
      lab.textContent = `Threshold: flag as ${d.pos} if score ≥ ${sl.value}%`;
      stats.innerHTML = `<div class="stat"><b>${Math.round(acc * 100)}%</b><small>accuracy</small></div><div class="stat"><b>${Math.round(prec * 100)}%</b><small>precision</small></div><div class="stat"><b>${Math.round(rec * 100)}%</b><small>recall</small></div><div class="stat"><b>${fp}</b><small>false alarms</small></div><div class="stat"><b>${fn}</b><small>missed</small></div>`;
    };
    sl.oninput = run;
    box.append(lab, sl, stats, vis); run();
  };

  /* ===== L3: AI agent with guardrails ===== */
  HV.labs.agentSim = function (d, box) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, d.intro));
    const tSel = el('select', { class: 'w-input' }, d.tasks.map((t, i) => `<option value="${i}">${t.goal}</option>`).join(''));
    const guard = el('label', { style: 'display:flex;gap:8px;align-items:center;margin:8px 0;font-weight:800' }, '<input type="checkbox" checked style="width:22px;height:22px"> 🛡️ Guardrails ON: a human must approve risky actions');
    const log = el('div', { class: 'agentlog' });
    let timer = null;
    const run = () => {
      clearTimeout(timer); log.innerHTML = '';
      const T = d.tasks[+tSel.value]; const on = guard.querySelector('input').checked; let i = 0;
      const step = () => {
        if (i >= T.steps.length) { log.appendChild(el('div', { class: 'done' }, '🏁 Agent finished. ' + (on ? 'Every risky step was checked by a human.' : '⚠️ Nobody checked the risky steps. Would you trust this?'))); return; }
        const s = T.steps[i++];
        if (s.risky && on) {
          const row = el('div', { class: 'stop' }, `⏸️ <b>Needs approval:</b> ${s.t} `);
          row.append(btn('✅ Approve', () => { row.innerHTML = `✅ Human approved: ${s.t}`; timer = setTimeout(step, 600); }), btn('⛔ Reject', () => { row.innerHTML = `⛔ Human rejected: ${s.t}. ${s.why || ''}`; timer = setTimeout(step, 600); }, 'ghost'));
          log.appendChild(row); return;
        }
        log.appendChild(el('div', null, `${s.tool ? '🔧' : '🧠'} ${s.t}${s.risky ? ` <b class="tag-no">(risky! ${s.why || ''})</b>` : ''}`));
        timer = setTimeout(step, 750);
      };
      log.appendChild(el('div', null, `🎯 <b>Goal:</b> ${T.goal}`)); timer = setTimeout(step, 600);
    };
    box.append(tSel, guard, btn('▶ Run the agent', run), el('div', { style: 'height:8px' }), log);
  };

  /* ===== L3: weighted decision matrix ===== */
  HV.labs.decisionMatrix = function (d, box, ctx) {
    const s = ctx.store.get(ctx.key, null) || JSON.parse(JSON.stringify(d));
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'Score each option from 1 (poor) to 5 (great) for each criterion. Move the sliders to change how <b>important</b> each criterion is. Watch the winner change!'));
    const wrap = el('div', { style: 'overflow:auto' });
    const out = el('div', { style: 'margin-top:8px' });
    box.append(wrap, out);
    const draw = () => {
      ctx.store.set(ctx.key, s);
      let h = '<table class="tbl"><tr><th>Option ↓ / Criterion →</th>' + s.criteria.map((c, j) => `<th>${c}<br><input type="range" min="0" max="5" value="${s.weights[j]}" data-w="${j}" style="width:100px"><br><small>importance ${s.weights[j]}</small></th>`).join('') + '<th>Total</th></tr>';
      const tot = s.options.map((o, i) => s.scores[i].reduce((a, v, j) => a + v * s.weights[j], 0));
      const best = Math.max(...tot);
      s.options.forEach((o, i) => { h += `<tr><th>${o}</th>` + s.criteria.map((c, j) => `<td><select data-i="${i}" data-j="${j}">${[1, 2, 3, 4, 5].map(v => `<option ${v === s.scores[i][j] ? 'selected' : ''}>${v}</option>`).join('')}</select></td>`).join('') + `<td style="font-weight:800;${tot[i] === best ? 'background:var(--c3)' : ''}">${tot[i]}${tot[i] === best ? ' 🏆' : ''}</td></tr>`; });
      wrap.innerHTML = h + '</table>';
      wrap.querySelectorAll('select').forEach(x => x.onchange = () => { s.scores[+x.dataset.i][+x.dataset.j] = +x.value; draw(); });
      wrap.querySelectorAll('input[data-w]').forEach(x => x.onchange = () => { s.weights[+x.dataset.w] = +x.value; draw(); });
      out.innerHTML = `🏆 Current choice: <b>${s.options[tot.indexOf(best)]}</b>. Total = sum of (score × importance). <i>The matrix helps you think — but people decide which criteria matter.</i>`;
    };
    draw();
    box.appendChild(btn('↺ Reset', () => { ctx.store.set(ctx.key, null); box.innerHTML = ''; HV.labs.decisionMatrix(d, box, ctx); }, 'ghost'));
  };

  /* ===== L3: pitch timer ===== */
  HV.labs.pitchTimer = function (d, box) {
    const total = d.parts.reduce((a, p) => a + p[1], 0);
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, `A ${Math.round(total / 60)}-minute pitch has ${d.parts.length} parts. Press start and practise speaking. The timer moves you through each part.`));
    const list = el('div');
    d.parts.forEach(p => list.appendChild(el('div', { class: 'ws', style: 'margin:6px 0;padding:10px 14px' }, `<b>${p[0]}</b> <span class="chip">${p[1]}s</span><br><small>${p[2]}</small>`)));
    const clock = el('div', { class: 'score', style: 'font-size:34px' }, '0:00');
    let t = null;
    const stop = () => { clearInterval(t); t = null; [...list.children].forEach(c => c.style.borderColor = ''); };
    box.append(el('div', { class: 'row' }), clock, list);
    box.firstChild.nextSibling.append(btn('▶ Start pitch', () => {
      stop(); let sec = 0;
      t = setInterval(() => {
        if (!box.isConnected) return stop();
        sec++; let acc = 0, idx = -1; d.parts.forEach((p, i) => { if (idx < 0 && sec <= acc + p[1]) idx = i; acc += p[1]; });
        clock.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')} / ${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
        [...list.children].forEach((c, i) => { c.style.borderColor = i === idx ? 'var(--c2)' : ''; c.style.background = i === idx ? '#fff4e6' : ''; });
        if (sec >= total) { stop(); clock.textContent += ' ⏰ Time!'; }
      }, 1000);
    }), btn('⏹ Stop', stop, 'ghost'));
  };

  /* ===== L4: learning decision tree (animal guesser) ===== */
  HV.labs.animalTree = function (d, box, ctx) {
    let tree = ctx.store.get(ctx.key, null) || JSON.parse(JSON.stringify(d.tree));
    const tmp = [];
    const area = el('div', { class: 'chatbox' }); const viz = el('div', { class: 'out', style: 'font-size:13px' });
    const say = (t, who) => { area.appendChild(el('div', { class: 'msg ' + (who || 'ai') }, t)); area.scrollTop = 1e6; };
    const show = () => { const r = (n, p) => n.q ? `${p}❓ ${n.q}\n${r(n.y, p + '   ✔ yes → ')}\n${r(n.n, p + '   ✘ no  → ')}` : `${p}🐾 ${n.a}`; viz.textContent = 'The tree so far:\n' + r(tree, ''); };
    const ask = (node, parent, side) => {
      const ctl = el('div', { class: 'row' });
      if (node.q) { say(node.q); ctl.append(btn('Yes', () => { ctl.remove(); say('Yes', 'user'); ask(node.y, node, 'y'); }), btn('No', () => { ctl.remove(); say('No', 'user'); ask(node.n, node, 'n'); }, 'ghost')); }
      else {
        say(`Is it a <b>${node.a}</b>?`);
        ctl.append(btn('Yes! 🎉', () => { ctl.remove(); say('Yes!', 'user'); say('I guessed it! Press “Play again”.'); }), btn('No', () => {
          ctl.remove(); say('No', 'user'); say('I need to learn! What animal were you thinking of, and what yes/no question would tell it apart from a ' + node.a + '?');
          const f = el('div', { class: 'formgrid', style: 'margin-top:6px' }, '<label>Your animal</label><input class="a1" placeholder="e.g. penguin"><label>Question</label><input class="q1" placeholder="e.g. Can it swim?"><label>Answer for your animal</label><select class="ans"><option>Yes</option><option>No</option></select>');
          const go = btn('📚 Teach the AI', () => {
            const a = f.querySelector('.a1').value.trim(), q = f.querySelector('.q1').value.trim(); if (!a || !q) return;
            const yes = f.querySelector('.ans').value === 'Yes';
            const nn = { q: q.endsWith('?') ? q : q + '?', y: yes ? { a } : { a: node.a }, n: yes ? { a: node.a } : { a } };
            if (parent) parent[side] = nn; else tree = nn;
            ctx.store.set(ctx.key, tree); f.remove(); go.remove(); say(`Thanks! I learned a new rule: “${nn.q}” Now I know ${count(tree)} animals.`); show();
          });
          box.insertBefore(f, viz); box.insertBefore(go, viz); tmp.push(f, go);
        }, 'ghost'));
      }
      box.insertBefore(ctl, viz); tmp.push(ctl);
    };
    const count = n => n.q ? count(n.y) + count(n.n) : 1;
    const start = () => { tmp.forEach(x => x.remove()); tmp.length = 0; area.innerHTML = ''; say(`Think of an animal. I know ${count(tree)} animals. Answer my questions!`); ask(tree, null, null); };
    box.append(el('p', { style: 'margin:0 0 8px' }, 'This AI is a <b>decision tree</b>. Each question splits the possibilities. When it guesses wrong, <b>you</b> give it a new question and it grows!'), area);
    const keep = el('div', { class: 'row keep', style: 'margin:8px 0' }); keep.append(btn('🔄 Play again', start, 'alt'), btn('🌱 Reset tree', () => { tree = JSON.parse(JSON.stringify(d.tree)); ctx.store.set(ctx.key, null); show(); start(); }, 'ghost'));
    box.append(keep, viz); show(); start();
  };

  /* ===== L4: perceptron trainer ===== */
  HV.labs.perceptron = function (d, box) {
    const C = d.classes; let pts = d.points.map(p => ({ x: p[0], y: p[1], c: p[2] })); let w = [0.2, -0.3], b = 0.1, lr = 0.1, epochs = 0;
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'A <b>neuron</b> computes: score = w₁×x + w₂×y + bias. If the score is above 0 it says ' + C[1].i + ', otherwise ' + C[0].i + '. Training nudges the weights every time it makes a mistake. Click the chart to add points (left click = ' + C[0].i + ', <b>Shift</b>+click = ' + C[1].i + ').'));
    let shift = false; window.addEventListener('keydown', e => shift = e.shiftKey); window.addEventListener('keyup', e => shift = e.shiftKey);
    const P = plot2d(box, { xLabel: d.xLabel, yLabel: d.yLabel, onClick: (x, y) => { pts.push({ x, y, c: shift ? 1 : 0 }); draw(); } });
    const stats = el('div', { class: 'row', style: 'margin-top:8px' });
    const out = (p) => w[0] * p.x / 10 + w[1] * p.y / 10 + b > 0 ? 1 : 0;
    const epoch = () => { shuffle(pts).forEach(p => { const e = p.c - out(p); if (e) { w[0] += lr * e * p.x / 10; w[1] += lr * e * p.y / 10; b += lr * e; } }); epochs++; draw(); };
    function draw() {
      P.clear((x, y) => (w[0] * x / 10 + w[1] * y / 10 + b > 0) ? C[1].bg : C[0].bg);
      pts.forEach(p => P.emoji(p.x, p.y, C[p.c].i, out(p) === p.c ? null : '#e03131'));
      const acc = Math.round(pts.filter(p => out(p) === p.c).length / Math.max(1, pts.length) * 100);
      stats.innerHTML = `<div class="stat"><b>${w[0].toFixed(2)}</b><small>w₁ (${d.xLabel.split(' ')[0]})</small></div><div class="stat"><b>${w[1].toFixed(2)}</b><small>w₂ (${d.yLabel.split(' ')[0]})</small></div><div class="stat"><b>${b.toFixed(2)}</b><small>bias</small></div><div class="stat"><b>${epochs}</b><small>epochs</small></div><div class="stat"><b>${acc}%</b><small>accuracy</small></div>`;
    }
    const lrS = el('select', { class: 'w-input', style: 'width:auto' }, '<option value="0.02">learning rate 0.02 (slow)</option><option value="0.1" selected>learning rate 0.1</option><option value="0.5">learning rate 0.5 (fast)</option>');
    lrS.onchange = () => lr = +lrS.value;
    const r = el('div', { class: 'row', style: 'margin-top:8px' });
    r.append(btn('🏋️ Train 1 epoch', epoch), btn('⚡ Train 20 epochs', () => { for (let i = 0; i < 20; i++) epoch(); }), btn('🎲 Random weights', () => { w = [Math.random() * 2 - 1, Math.random() * 2 - 1]; b = Math.random() - .5; epochs = 0; draw(); }, 'ghost'), btn('🗑 Clear points', () => { pts = []; draw(); }, 'ghost'), lrS);
    box.append(stats, r); draw();
  };

  /* ===== L4: next-word prediction (bigram language model) ===== */
  HV.labs.nextWord = function (d, box, ctx) {
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'This is a tiny <b>language model</b>. It reads the training text and counts which word comes after which. Then it predicts the next word. Edit the training text and watch the predictions change!'));
    const ta = el('textarea', { class: 'w-input', rows: 5, style: 'width:100%' }); ta.value = ctx.store.get(ctx.key, d.text);
    const start = el('input', { class: 'w-input', value: d.start || 'the', style: 'max-width:220px' });
    const bars = el('div'), gen = el('div', { class: 'out' });
    let M = {};
    const train = () => { ctx.store.set(ctx.key, ta.value); M = {}; const w = ta.value.toLowerCase().replace(/[^a-z0-9'\s.]/g, ' ').replace(/\./g, ' . ').split(/\s+/).filter(Boolean); for (let i = 0; i < w.length - 1; i++) { (M[w[i]] = M[w[i]] || {}); M[w[i]][w[i + 1]] = (M[w[i]][w[i + 1]] || 0) + 1; } show(); };
    const show = () => {
      const s = start.value.toLowerCase().trim().split(/\s+/).pop(); const n = M[s];
      if (!n) { bars.innerHTML = `<p>The model never saw “<b>${HV.esc(s)}</b>” in its training text, so it has no idea what comes next! (This is why training data matters.)</p>`; return; }
      const tot = Object.values(n).reduce((a, b) => a + b, 0);
      bars.innerHTML = `<p>After “<b>${HV.esc(s)}</b>”, the model has seen:</p>` + Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([wd, c]) => `<div style="display:flex;gap:8px;align-items:center;margin:3px 0"><span style="width:90px;font-weight:800">${HV.esc(wd)}</span><div class="meter" style="flex:1;margin:0"><i style="width:${c / tot * 100}%"></i></div><b style="width:48px">${Math.round(c / tot * 100)}%</b></div>`).join('');
    };
    const generate = greedy => {
      let w = start.value.toLowerCase().trim().split(/\s+/).pop(); const out = [start.value.trim()];
      for (let i = 0; i < 18; i++) { const n = M[w]; if (!n) break; const e = Object.entries(n); let pick; if (greedy) pick = e.sort((a, b) => b[1] - a[1])[0][0]; else { let r = Math.random() * e.reduce((a, b) => a + b[1], 0); for (const [k, c] of e) { r -= c; if (r <= 0) { pick = k; break; } } } out.push(pick); w = pick; }
      gen.textContent = out.join(' ').replace(/ \./g, '.');
    };
    ta.oninput = train; start.oninput = show;
    const r = el('div', { class: 'row', style: 'margin:8px 0' });
    r.append(el('b', null, 'Start word:'), start, btn('✨ Generate (random by probability)', () => generate(false)), btn('🎯 Generate (always most likely)', () => generate(true), 'ghost'));
    box.append(el('b', null, '📚 Training text'), ta, r, bars, gen); train();
  };

  /* ===== L4: pixels & filters (computer vision) ===== */
  HV.labs.pixelFilter = function (d, box) {
    const N = 10; let img = Array(N * N).fill(0), down = false, paint = 1;
    (d.start || []).forEach(i => img[i] = 1);
    box.appendChild(el('p', { style: 'margin:0 0 8px' }, 'Draw on the left grid (click and drag). A computer sees only numbers: 1 = ink, 0 = blank. Then apply a <b>filter</b>: a small pattern-detector that slides over the picture, just like the first layer of a vision AI.'));
    const g = el('div', { class: 'pixeldraw' }); const o = el('div', { class: 'pixelout' });
    const nums = el('div', { class: 'out', style: 'font-size:12px;line-height:1.25' });
    const cells = img.map((v, i) => { const c = el('i'); c.onpointerdown = e => { e.preventDefault(); down = true; paint = img[i] ? 0 : 1; img[i] = paint; draw(); }; c.onpointerenter = () => { if (down) { img[i] = paint; draw(); } }; g.appendChild(c); return c; });
    window.addEventListener('pointerup', () => down = false);
    let mode = 'v';
    const K = { v: [[-1, 2, -1], [-1, 2, -1], [-1, 2, -1]], h: [[-1, -1, -1], [2, 2, 2], [-1, -1, -1]], e: [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]], b: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] };
    const names = { v: 'Vertical-line detector', h: 'Horizontal-line detector', e: 'Edge detector', b: 'Blur' };
    const verdict = el('div', { style: 'font-weight:800;margin-top:6px' });
    function draw() {
      cells.forEach((c, i) => c.className = img[i] ? 'on' : '');
      const k = K[mode]; const res = []; let mx = 0;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { let s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const rr = r + a, cc = c + b; if (rr >= 0 && cc >= 0 && rr < N && cc < N) s += img[rr * N + cc] * k[a + 1][b + 1]; } s = Math.max(0, s); res.push(s); mx = Math.max(mx, s); }
      o.innerHTML = res.map(s => `<i style="background:rgb(${255 - Math.round(s / (mx || 1) * 255)},${255 - Math.round(s / (mx || 1) * 180)},255)"></i>`).join('');
      nums.textContent = 'What the computer stores:\n' + Array.from({ length: N }, (_, r) => img.slice(r * N, r * N + N).join(' ')).join('\n');
      const sum = kk => { let t = 0; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { let s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const rr = r + a, cc = c + b; if (rr >= 0 && cc >= 0 && rr < N && cc < N) s += img[rr * N + cc] * K[kk][a + 1][b + 1]; } t += Math.max(0, s); } return t; };
      const v = sum('v'), h = sum('h');
      verdict.textContent = !img.some(Boolean) ? 'Draw something!' : v > h * 1.3 ? '🤖 Mini-classifier: mostly VERTICAL lines (like | or I)' : h > v * 1.3 ? '🤖 Mini-classifier: mostly HORIZONTAL lines (like — )' : '🤖 Mini-classifier: a MIX of directions (like + or a curve)';
    }
    const r = el('div', { class: 'row', style: 'margin:8px 0' });
    Object.keys(K).forEach(k => r.appendChild(btn(names[k], () => { mode = k; draw(); }, 'ghost')));
    r.appendChild(btn('🗑 Clear', () => { img.fill(0); draw(); }, 'ghost'));
    const two = el('div', { class: 'row', style: 'align-items:flex-start;gap:20px' });
    two.append(el('div', null, '<b>Your picture</b>'), el('div', null, '<b>After the filter</b>'));
    two.children[0].appendChild(g); two.children[1].appendChild(o);
    box.append(r, two, verdict, nums); draw();
  };
})();
