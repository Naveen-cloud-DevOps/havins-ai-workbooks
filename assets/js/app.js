/* Havins AI Workbooks — workbook renderer */
(function () {
  const body = document.body;
  const L = HV.levels[body.dataset.level];
  if (!L) { body.innerHTML = '<p style="padding:40px">Workbook content failed to load.</p>'; return; }
  const KEY = /[?&]key=1/.test(location.search);
  if (HV.PRINT) body.classList.add('printmode');
  body.classList.add('lv' + L.level);
  document.title = `Level ${L.level}: ${L.title}${KEY ? ' — Teacher Answer Key' : ''} | Havins AI Workbooks`;

  const P = 'hv' + L.level + ':';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { } }
  };
  HV.store = store;
  const el = HV.el;
  const norm = s => String(s || '').trim().toLowerCase().replace(/[.!?,'"]/g, '').replace(/\s+/g, ' ');
  const seeded = (arr, seed) => { const a = arr.slice(); let s = seed * 9301 + 49297; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const letters = 'ABCDEFGH';

  /* ---------- shell ---------- */
  const top = el('header', { class: 'topbar' }, `<div class="wrap">
    <a class="brand" href="index.html">${HV.mascot()}<span>Havins AI</span></a>
    <span class="chip">Level ${L.level} · Ages ${L.ages}</span>
    <span class="spacer"></span>
    <div class="pbar" title="Chapters passed"><i id="pfill"></i></div><b id="ptext" style="font-size:14px"></b>
    <a class="btn small ghost" href="certificate.html?level=${L.level}">🏅 Certificate</a>
    <button class="btn small" onclick="window.print()">🖨️ Print</button></div>`);
  body.appendChild(top);
  const layout = el('div', { class: 'wrap layout' });
  const toc = el('nav', { class: 'toc' }, '<h4>Contents</h4>');
  const main = el('main');
  layout.append(toc, main); body.appendChild(layout);
  body.appendChild(el('footer', { class: 'footer' }, `Havins AI Education Programme · Level ${L.level} Workbook · Original educational material. Use only school-approved AI tools with adult supervision.`));
  const tocLink = (id, label, num) => toc.appendChild(el('a', { href: '#' + id, 'data-id': id }, `<span class="dot">${num}</span>${label}`));

  /* ---------- cover ---------- */
  main.appendChild(el('div', { class: 'cover', id: 'cover' }, `
    <div class="grid-bg"></div>
    ${[['🤖',8,62],['💡',40,82],['📊',70,6],['🧠',58,48],['✨',22,92],['🔍',84,70]].map((f,i)=>`<span class="floaty" style="top:${f[1]}%;left:${f[2]}%;animation-delay:${i*0.5}s">${f[0]}</span>`).join('')}
    <div class="stamp"><div>AGES<b>${L.ages}</b></div></div>
    <span class="lvl">LEVEL ${L.level}${L.extension ? ' · EXTENSION' : ''}</span>
    <h1>${KEY ? 'Teacher Answer Key' : L.title}</h1>
    <div class="tag">${KEY ? `Level ${L.level}: ${L.title}` : L.tagline}</div>
    <div class="meta"><span>Ages ${L.ages}</span><span>Classes ${L.classes}</span><span>${L.chapters.length} chapters</span><span>${L.weeks}</span><span>🏅 ${L.badge}</span></div>
    ${KEY ? '' : `<div class="owner"><b>This workbook belongs to</b><input id="ownerName" placeholder="Write your name here" value="${HV.esc(store.get('owner', ''))}"><div style="display:flex;gap:10px;margin-top:8px"><div style="flex:1"><b>Class</b><input id="ownerClass" value="${HV.esc(store.get('ownerClass', ''))}"></div><div style="flex:1"><b>School</b><input id="ownerSchool" value="${HV.esc(store.get('ownerSchool', ''))}"></div></div></div>`}
    <div class="mascot">${HV.mascot()}</div>
    <div class="org">HAVINS AI EDUCATION PROGRAMME · Student Workbook</div>`));
  ['ownerName', 'ownerClass', 'ownerSchool'].forEach(id => { const i = document.getElementById(id); if (i) i.oninput = () => store.set(id === 'ownerName' ? 'owner' : id, i.value); });

  if (KEY) { renderKey(); finish(); return; }

  /* ---------- welcome ---------- */
  const wel = el('section', { class: 'block', id: 'welcome' });
  wel.innerHTML = `<h2>👋 Welcome, ${L.badge}!</h2>
    <div class="speech">${HV.mascot()}<div class="bubble"><b class="who">Havi says</b>${L.intro.welcome}</div></div>
    <div class="sec-title"><div class="ic">🎯</div><h3>By the end of this workbook you will be able to…</h3></div>
    <ul>${L.intro.outcomes.map(o => `<li>${o}</li>`).join('')}</ul>
    <div class="sec-title"><div class="ic">🧭</div><h3>How to use this workbook</h3></div>
    <div class="examples">${[
      ['📖', 'Learn', 'Read the explanation and the real-life examples. Read slowly and look at the pictures.'],
      ['🎬', 'Watch it work', 'Animated diagrams show the idea step by step. Press ↻ Replay to watch again.'],
      ['🧪', 'AI Lab', 'Hands-on activities. Some use the computer, others use cards, paper and teamwork.'],
      ['✏️', 'Worksheet', 'Practise on your own. Press "Check" to see how you did.'],
      ['✅', 'Quiz', 'Multiple-choice questions with explanations. Score 60% or more to complete the chapter.'],
      ['🚀', 'Challenge', 'Extra puzzles for when you want to go further.']
    ].map(x => `<div class="ex"><div class="ei">${x[0]}</div><h5>${x[1]}</h5><p>${x[2]}</p></div>`).join('')}</div>
    <div class="sec-title"><div class="ic">🛡️</div><h3>My AI Safety Promise</h3></div>
    <div class="remember"><ul>${(L.intro.promise || [
      'I will use only AI tools that my teacher or parent has approved.',
      'I will never share my full name, address, phone number, passwords or private photos with an AI tool.',
      'I will check important AI answers with a book, a trusted website or an adult.',
      'I will be honest when AI has helped me with my work.',
      'I will be kind and never use AI to trick, copy or hurt anyone.'
    ]).map(x => `<li>${x}</li>`).join('')}</ul>
    <p style="margin-top:16px"><b>Signed:</b> ____________________________ &nbsp; <b>Date:</b> ______________</p></div>`;
  main.appendChild(wel); tocLink('welcome', 'Welcome & how to use', '★');

  /* ---------- teacher notes ---------- */
  const tn = el('section', { class: 'block teacher', id: 'teachers' });
  const sch = L.schedule.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
  tn.innerHTML = `<h2>👩‍🏫 For Teachers & Parents</h2>
   <details class="tnotes" ${HV.PRINT ? 'open' : ''}><summary>Open teacher notes</summary>
   <p>${L.intro.overview}</p>
   <p><b>Prerequisites:</b> ${L.intro.prereq}</p>
   <p><b>Duration:</b> ${L.weeks}, about 2 sessions per week, 40–60 minutes each.</p>
   <h4>Lesson pattern used in every chapter</h4>
   <div class="d-flow" style="margin-bottom:10px">${['🔗 Connect', '💡 Explain', '🎬 Demonstrate', '🧪 Practise', '🛡️ Limits & safety', '🪞 Reflect'].map((s, i) => (i ? '<div class="d-arrow"><i></i></div>' : '') + `<div class="d-node"><b>${s}</b></div>`).join('')}</div>
   <h4>Suggested teaching schedule</h4>
   <table class="tbl"><tr><th>Timeline</th><th>Coverage</th><th>Focus</th></tr>${sch}</table>
   <h4>Assessment rubric (capstone project)</h4>${rubricTable(L.project.rubric)}
   <h4>Implementation & safety notes</h4><ul>${L.intro.teacherNotes.map(x => `<li>${x}</li>`).join('')}</ul>
   <p class="notice">⚠️ Check the current minimum-age rules, school policy, data-handling practices and terms of any AI tool before classroom use. Where student accounts are not appropriate, use teacher-led demonstrations. Never enter personal or sensitive student data into public AI systems. A separate <b>Teacher Answer Key</b> is available for this level.</p>
   </details>`;
  main.appendChild(tn); tocLink('teachers', 'For teachers & parents', 'T');

  /* ---------- chapters ---------- */
  L.chapters.forEach((ch, ci) => renderChapter(ch, ci));

  /* ---------- project ---------- */
  renderProject();
  renderFinal();
  renderCertBlock();
  finish();

  function finish() {
    updateProgress();
    if (HV.PRINT) document.querySelectorAll('textarea.ans').forEach(t => t.removeAttribute('placeholder'));
    document.documentElement.setAttribute('data-ready', '1');
  }

  function rubricTable(rows) {
    const R = rows || [
      ['Understanding', 'Explains the concept in their own words.'],
      ['Application', 'Uses the idea or tool appropriately for the task.'],
      ['Thinking & checking', 'Questions results, checks facts and identifies limitations.'],
      ['Communication & safety', 'Presents clearly and follows responsible-use rules.']
    ];
    return `<table class="tbl rubric"><tr><th>Criterion</th><th>What to look for</th><th>1 Beginning</th><th>2 Developing</th><th>3 Secure</th><th>4 Excellent</th><th>Weight</th></tr>
      ${R.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="lv">Needs a lot of help</td><td class="lv">Partly correct, some help</td><td class="lv">Correct and independent</td><td class="lv">Insightful, helps others</td><td>${r[2] || '25%'}</td></tr>`).join('')}</table>`;
  }

  function secTitle(ic, t) { return el('div', { class: 'sec-title' }, `<div class="ic">${ic}</div><h3>${t}</h3>`); }

  function renderChapter(ch, ci) {
    const id = 'ch' + (ci + 1);
    const s = el('section', { class: 'block', id });
    s.appendChild(el('div', { class: 'chap-head' }, `<div class="chap-num"><div><small>CHAPTER</small><b>${ci + 1}</b></div></div>
      <div><h2>${ch.title}</h2><div class="bigq">❓ ${ch.bigQuestion}</div>
      <div class="chips"><span class="chip">⏱️ ${ch.time || '2 sessions'}</span><span class="chip">🧪 ${ch.lab.kind || 'Lab'}</span>${(ch.tags || []).map(t => `<span class="chip">${t}</span>`).join('')}</div></div>`));
    s.appendChild(el('div', { class: 'goals' }, `<b>🎯 In this chapter you will:</b><ul>${ch.goals.map(g => `<li>${g}</li>`).join('')}</ul>`));
    s.appendChild(el('div', { class: 'speech' }, `${HV.mascot({ mood: ch.mood || 'happy' })}<div class="bubble"><b class="who">${ch.story.title || 'Story time'}</b>${ch.story.text}</div>`));

    s.appendChild(secTitle('📖', 'Learn'));
    const learn = el('div', { class: 'learn' });
    ch.learn.forEach((p, k) => {
      learn.insertAdjacentHTML('beforeend', `<h4>${p.h}</h4>${p.p}`);
      if (p.analogy) learn.insertAdjacentHTML('beforeend', `<div class="analogy"><b>Think of it like this:</b> ${p.analogy}</div>`);
      if (ch.diagram && k === (ch.diagramAfter != null ? ch.diagramAfter : 0)) learn.appendChild(HV.renderDiagram(ch.diagram));
      if (ch.diagram2 && k === (ch.diagram2After != null ? ch.diagram2After : ch.learn.length - 1)) learn.appendChild(HV.renderDiagram(ch.diagram2));
    });
    s.appendChild(learn);

    s.appendChild(secTitle('🌍', 'Real-world examples'));
    s.appendChild(el('div', { class: 'examples' }, ch.examples.map(e => `<div class="ex"><div class="ei">${e.i}</div><h5>${e.t}</h5><p>${e.p}</p>${e.how ? `<div class="how"><b>AI job:</b> ${e.how}</div>` : ''}</div>`).join('')));

    if (ch.dyk) s.appendChild(el('div', { class: 'dyk' }, `<div class="q">💡</div><div><b>Did you know?</b> ${ch.dyk}</div>`));

    s.appendChild(secTitle('🔤', 'Key words'));
    s.appendChild(el('div', { class: 'kw' }, ch.keywords.map(k => `<div><b>${k[0]}</b>${k[1]}</div>`).join('')));

    // Lab
    s.appendChild(secTitle('🧪', 'Hands-on AI Lab'));
    const lab = ch.lab;
    const lb = el('div', { class: 'lab' }, `<span class="lab-tag">AI LAB ${ci + 1}</span><h4>${lab.title}</h4>
      <div class="meta"><span>⏱️ ${lab.time}</span><span>👥 ${lab.group || 'Pairs'}</span><span>🧰 ${lab.kind}</span></div>
      <p><b>Mission:</b> ${lab.goal}</p>${lab.materials ? `<p><b>You need:</b> ${lab.materials.join(', ')}</p>` : ''}
      <ol class="steps">${lab.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`);
    if (lab.widget) {
      const wb = el('div', { class: 'widget' }, `<div class="wtitle">💻 Try it on screen: ${lab.widget.title || 'Interactive lab'}</div>`);
      const inner = el('div'); wb.appendChild(inner);
      try { HV.labs[lab.widget.type](lab.widget, inner, { store, key: id + 'lab' }); } catch (e) { inner.textContent = 'Lab could not start: ' + e.message; console.error(e); }
      lb.appendChild(wb);
      lb.appendChild(el('p', { class: 'print-only notice' }, '💻 This lab has an interactive version in the online workbook. Ask your teacher to open it on the classroom screen.'));
    }
    if (lab.record) lb.appendChild(tableWs({ cols: lab.record.cols, rows: lab.record.rows, title: lab.record.title || 'Record your results' }, id + 'rec'));
    if (lab.reflect) lb.appendChild(el('div', {}, `<p><b>🪞 Think & discuss:</b></p><ul>${lab.reflect.map(x => `<li>${x}</li>`).join('')}</ul>`));
    s.appendChild(lb);

    // Worksheet
    s.appendChild(secTitle('✏️', 'Worksheet'));
    ch.worksheet.forEach((w, k) => s.appendChild(renderWs(w, `${id}ws${k}`, k + 1)));

    // Quiz
    s.appendChild(secTitle('✅', 'Quick Quiz'));
    s.appendChild(renderQuiz(ch.mcq, id + 'quiz', true));

    if (ch.challenge) s.appendChild(el('div', { class: 'challenge' }, `<h4>🚀 Challenge: ${ch.challenge.t}</h4><div>${ch.challenge.p}</div>`));

    const rem = el('div', { class: 'remember' }, `<b>🧠 Remember</b><ul>${ch.remember.map(x => `<li>${x}</li>`).join('')}</ul>
      <b>How confident do I feel about this chapter?</b>`);
    const conf = el('div', { class: 'confidence' });
    const cur = store.get(id + 'conf', -1);
    ['😟 Still learning', '🙂 Getting there', '🤩 I could teach it!'].forEach((t, i) => {
      const b = el('button', { class: cur === i ? 'sel' : '' }, t);
      b.onclick = () => { store.set(id + 'conf', i); conf.querySelectorAll('button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
      conf.appendChild(b);
    });
    rem.appendChild(conf);
    rem.appendChild(el('p', { class: 'print-only' }, '☐ Still learning &nbsp;&nbsp; ☐ Getting there &nbsp;&nbsp; ☐ I could teach it! &nbsp;&nbsp;&nbsp; Teacher sign: ____________'));
    s.appendChild(rem);
    main.appendChild(s);
    tocLink(id, ch.title, ci + 1);
  }

  /* ---------- worksheets ---------- */
  function renderWs(w, id, n) {
    const box = el('div', { class: 'ws' });
    box.appendChild(el('h5', null, `<span class="n">${n}</span>${w.title}`));
    if (w.intro) box.appendChild(el('p', { style: 'margin-top:0' }, w.intro));
    const saved = store.get(id, {});
    const save = (k, v) => { saved[k] = v; store.set(id, saved); };
    let check = null;
    if (w.type === 'fill') {
      const bank = [];
      w.items.forEach(it => it[1].split('|').forEach(a => bank.push(a.split('/')[0])));
      if (w.bank !== false) box.appendChild(el('div', { class: 'bank' }, seeded(bank, n + 3).map(b => `<span>${b}</span>`).join('')));
      const inputs = [];
      w.items.forEach((it, i) => {
        const parts = it[0].split('___'); const ans = it[1].split('|');
        const line = el('div', { class: 'fill-line' });
        parts.forEach((p, j) => {
          line.appendChild(document.createTextNode((j === 0 ? (i + 1) + '. ' : '') + p));
          if (j < parts.length - 1) {
            const k = i + '_' + j;
            const inp = el('input', { value: saved[k] || '' }); inp.oninput = () => save(k, inp.value);
            inp._ans = ans[j].split('/'); inputs.push(inp); line.appendChild(inp);
          }
        });
        box.appendChild(line);
      });
      check = () => { let c = 0; inputs.forEach(i => { const ok = i._ans.some(a => norm(a) === norm(i.value)); i.className = ok ? 'ok' : 'no'; c += ok; }); return [c, inputs.length]; };
    } else if (w.type === 'match') {
      const rights = seeded(w.pairs.map(p => p[1]), n + 7);
      const sels = [];
      w.pairs.forEach((p, i) => {
        const r = el('div', { class: 'match-row' }, `<div><b>${i + 1}.</b> ${p[0]}</div>`);
        const sel = el('select', null, `<option value="">— choose —</option>` + rights.map((x, k) => `<option value="${k}">${letters[k] || k}. ${x}</option>`).join(''));
        sel.value = saved[i] || ''; sel.onchange = () => save(i, sel.value); sel._ans = p[1]; sel._rights = rights;
        sels.push(sel); r.appendChild(sel); box.appendChild(r);
      });
      if (HV.PRINT) box.appendChild(el('div', { class: 'print-only' }, '<p><b>Answer options:</b></p><ol type="A">' + rights.map(x => `<li>${x}</li>`).join('') + '</ol><p>Write the letter on each line.</p>'));
      check = () => { let c = 0; sels.forEach(s => { const ok = s.value !== '' && s._rights[s.value] === s._ans; s.className = ok ? 'ok' : 'no'; c += ok; }); return [c, sels.length]; };
    } else if (w.type === 'tf') {
      const rows = [];
      w.items.forEach((it, i) => {
        const r = el('div', { class: 'tf-row' }, `<div><b>${i + 1}.</b> ${it[0]}</div>`);
        const g = el('div', { class: 'tfb' });
        ['True', 'False'].forEach(v => {
          const b = el('button', { class: saved[i] === v ? 'sel' : '' }, v);
          b.onclick = () => { save(i, v); g.querySelectorAll('button').forEach(x => x.className = ''); b.className = 'sel'; };
          g.appendChild(b);
        });
        g._ans = it[1] ? 'True' : 'False'; g._i = i; rows.push(g); r.appendChild(g); box.appendChild(r);
      });
      check = () => { let c = 0; rows.forEach(g => { const v = saved[g._i]; g.querySelectorAll('button').forEach(b => { b.className = b.textContent === v ? (v === g._ans ? 'ok' : 'no') : ''; }); c += v === g._ans; }); return [c, rows.length]; };
    } else if (w.type === 'sort') {
      const sels = [];
      if (w.cats) box.appendChild(el('div', { class: 'bank' }, w.cats.map((c, k) => `<span>${letters[k]} = ${c}</span>`).join('')));
      w.items.forEach((it, i) => {
        const r = el('div', { class: 'sort-row' }, `<div><b>${i + 1}.</b> ${it[0]}</div>`);
        const sel = el('select', null, `<option value="">— choose —</option>` + w.cats.map((c, k) => `<option value="${k}">${letters[k]}. ${c}</option>`).join(''));
        sel.value = saved[i] || ''; sel.onchange = () => save(i, sel.value); sel._ans = it[1];
        sels.push(sel); r.appendChild(sel); box.appendChild(r);
      });
      check = () => { let c = 0; sels.forEach(s => { const ok = String(s._ans) === s.value; s.className = ok ? 'ok' : 'no'; c += ok; }); return [c, sels.length]; };
    } else if (w.type === 'short') {
      w.items.forEach((q, i) => {
        box.appendChild(el('p', { style: 'margin:10px 0 4px;font-weight:700' }, `${i + 1}. ${q}`));
        const t = el('textarea', { class: 'ans', placeholder: 'Write your answer here…', style: `--lines:${w.lines || 3}` }); t.value = saved[i] || ''; t.oninput = () => save(i, t.value);
        box.appendChild(t);
      });
    } else if (w.type === 'draw') {
      box.appendChild(el('div', { class: 'drawbox', style: w.height ? `height:${w.height}px` : '' }, w.prompt || 'Draw here'));
    } else if (w.type === 'table') {
      return tableWs(w, id, n);
    }
    if (check) {
      const act = el('div', { class: 'actions' });
      const fb = el('span', { class: 'feedback' });
      const b = el('button', { class: 'btn small' }, '✔ Check');
      b.onclick = () => { const [c, t] = check(); fb.textContent = `${c} / ${t} correct ${c === t ? '🎉 Brilliant!' : c >= t / 2 ? '👍 Good try — fix the red ones.' : '💪 Read the chapter again and retry.'}`; fb.className = 'feedback ' + (c === t ? 'good' : 'bad'); };
      act.append(b, fb); box.appendChild(act);
    }
    return box;
  }

  function tableWs(w, id, n) {
    const box = el('div', { class: 'ws' });
    box.appendChild(el('h5', null, (n ? `<span class="n">${n}</span>` : '') + w.title));
    if (w.intro) box.appendChild(el('p', { style: 'margin-top:0' }, w.intro));
    const saved = store.get(id, {});
    const rows = typeof w.rows === 'number' ? Array.from({ length: w.rows }, () => []) : w.rows.map(r => Array.isArray(r) ? r : [r]);
    const t = el('table', { class: 'tbl' });
    t.innerHTML = '<tr>' + w.cols.map(c => `<th>${c}</th>`).join('') + '</tr>';
    rows.forEach((r, ri) => {
      const tr = el('tr');
      w.cols.forEach((c, ci) => {
        const td = el('td');
        if (r[ci] != null && r[ci] !== '') td.innerHTML = `<b>${r[ci]}</b>`;
        else { const inp = el('input', { value: saved[ri + '_' + ci] || '' }); inp.oninput = () => { saved[ri + '_' + ci] = inp.value; store.set(id, saved); }; td.appendChild(inp); }
        tr.appendChild(td);
      });
      t.appendChild(tr);
    });
    box.appendChild(t);
    return box;
  }

  /* ---------- quiz ---------- */
  function renderQuiz(qs, id, isChapter) {
    const wrap = el('div');
    const saved = store.get(id + 'ans', {});
    const items = qs.map((q, i) => {
      const m = el('div', { class: 'mcq' }, `<div class="qq">${i + 1}. ${q.q}</div>`);
      q.o.forEach((o, k) => {
        const lab = el('label', null, `<input type="radio" name="${id}q${i}" value="${k}" ${saved[i] === k ? 'checked' : ''}><span class="bub">${letters[k]}</span><span>${o}</span>`);
        lab.querySelector('input').onchange = () => { saved[i] = k; store.set(id + 'ans', saved); };
        m.appendChild(lab);
      });
      m.appendChild(el('div', { class: 'why' }, `<b>Explanation:</b> ${q.why}`));
      wrap.appendChild(m);
      return m;
    });
    const act = el('div', { class: 'actions' });
    const sc = el('span', { class: 'score' });
    const b = el('button', { class: 'btn' }, '✅ Check my answers');
    const best = store.get(id, null);
    if (best != null) sc.textContent = `Best score: ${best}%`;
    b.onclick = () => {
      let c = 0;
      items.forEach((m, i) => {
        m.classList.add('checked');
        m.querySelectorAll('label').forEach((lab, k) => { lab.classList.remove('right', 'wrong'); if (k === qs[i].a) lab.classList.add('right'); else if (saved[i] === k) lab.classList.add('wrong'); });
        if (saved[i] === qs[i].a) c++;
      });
      const pct = Math.round(c / qs.length * 100);
      store.set(id, Math.max(pct, store.get(id, 0)));
      sc.innerHTML = `${c} / ${qs.length} (${pct}%) ${pct >= 60 ? '🎉 Chapter complete!' : '— 60% needed. Read again and retry!'}`;
      sc.style.color = pct >= 60 ? 'var(--ok)' : 'var(--bad)';
      updateProgress();
    };
    const rs = el('button', { class: 'btn ghost small' }, '↺ Try again');
    rs.onclick = () => { items.forEach(m => { m.classList.remove('checked'); m.querySelectorAll('label').forEach(l => l.classList.remove('right', 'wrong')); m.querySelectorAll('input').forEach(x => x.checked = false); }); for (const k in saved) delete saved[k]; store.set(id + 'ans', saved); sc.textContent = ''; };
    act.append(b, rs, sc); wrap.appendChild(act);
    return wrap;
  }

  function finalQuestions() {
    const out = [];
    L.chapters.forEach(ch => { const n = ch.mcq.length; out.push(ch.mcq[n - 1]); if (n > 2) out.push(ch.mcq[Math.floor(n / 2)]); });
    return seeded(out, L.level * 11);
  }

  function renderProject() {
    const pj = L.project;
    const s = el('section', { class: 'block', id: 'project' });
    s.innerHTML = `<div class="chap-head"><div class="chap-num"><div><small>FINAL</small><b>🚀</b></div></div><div><h2>Capstone Project: ${pj.title}</h2><div class="bigq">${pj.question}</div><div class="chips"><span class="chip">⏱️ ${pj.time}</span><span class="chip">👥 ${pj.group}</span></div></div></div>
      <div class="speech">${HV.mascot({ mood: 'wow' })}<div class="bubble"><b class="who">Your mission</b>${pj.brief}</div></div>`;
    if (pj.diagram) s.appendChild(HV.renderDiagram(pj.diagram));
    s.appendChild(secTitle('🗺️', 'Step-by-step plan'));
    s.appendChild(el('ol', { class: 'steps' }, pj.steps.map(x => `<li><span><b>${x.t}</b> — ${x.p}</span></li>`).join('')));
    if (pj.example) s.appendChild(el('div', { class: 'analogy' }, `<b>Example project:</b> ${pj.example}`));
    s.appendChild(secTitle('📝', 'Project planner'));
    pj.planner.forEach((w, k) => s.appendChild(renderWs(w, 'proj' + k, k + 1)));
    s.appendChild(secTitle('📦', 'Evidence checklist'));
    const saved = store.get('projcheck', {});
    const ul = el('div', { class: 'ws' });
    pj.evidence.forEach((e, i) => {
      const lab = el('label', { style: 'display:flex;gap:10px;padding:5px 0;cursor:pointer' }, `<input type="checkbox" ${saved[i] ? 'checked' : ''} style="width:22px;height:22px"> <span>${e}</span>`);
      lab.querySelector('input').onchange = ev => { saved[i] = ev.target.checked; store.set('projcheck', saved); updateProgress(); };
      ul.appendChild(lab);
    });
    s.appendChild(ul);
    s.appendChild(secTitle('📊', 'How your project will be assessed'));
    s.appendChild(el('div', null, rubricTable(pj.rubric)));
    s.appendChild(el('div', { class: 'ws' }, `<h5>🪞 Self-assessment</h5><p>Circle your score for each criterion (1–4), then ask a friend and your teacher.</p>
      <table class="tbl"><tr><th>Criterion</th><th>Me</th><th>Friend</th><th>Teacher</th></tr>${['Understanding', 'Application', 'Thinking & checking', 'Communication & safety'].map(c => `<tr><td>${c}</td><td>1 2 3 4</td><td>1 2 3 4</td><td>1 2 3 4</td></tr>`).join('')}</table>`));
    main.appendChild(s); tocLink('project', 'Capstone project', '🚀');
  }

  function renderFinal() {
    const s = el('section', { class: 'block', id: 'final' });
    s.innerHTML = `<h2>🏁 Final Review Test</h2><p>Answer every question. You need <b>60% or more</b> to earn your certificate. Ask your teacher to sign below when you have finished.</p>`;
    s.appendChild(secTitle('✍️', 'Part A: Short answers'));
    s.appendChild(renderWs({ type: 'short', title: 'Explain in your own words', items: L.assessment, lines: 3 }, 'finalshort', 1));
    s.appendChild(secTitle('✅', 'Part B: Multiple choice'));
    s.appendChild(renderQuiz(finalQuestions(), 'final', false));
    s.appendChild(el('p', { style: 'margin-top:20px' }, '<b>Score:</b> ________ &nbsp;&nbsp; <b>Teacher signature:</b> ______________________ &nbsp;&nbsp; <b>Date:</b> ____________'));
    main.appendChild(s); tocLink('final', 'Final review test', '🏁');
  }

  function renderCertBlock() {
    const s = el('section', { class: 'block', id: 'cert' });
    s.innerHTML = `<h2>🏅 Earn your ${L.badge} Certificate</h2>
     <div class="speech">${HV.mascot({ mood: 'wow' })}<div class="bubble"><b class="who">Almost there!</b>Complete the checklist below. When everything is ticked, your teacher will present your <b>${L.badge}</b> certificate.</div></div>
     <div class="ws"><h5>Certificate checklist</h5>
     ${['Attended the required sessions set by my school', `Passed at least ${Math.ceil(L.chapters.length * 0.7)} chapter quizzes (60% or more)`, 'Completed the core AI Labs and worksheets', 'Completed and presented my capstone project', 'Scored 60% or more in the Final Review Test', 'Followed the honesty and responsible AI-use rules'].map(x => `<p>☐ ${x}</p>`).join('')}
     </div><p class="no-print"><a class="btn alt" href="certificate.html?level=${L.level}">🏅 Open the certificate maker</a></p>`;
    main.appendChild(s); tocLink('cert', 'Certificate', '🏅');
  }

  function updateProgress() {
    if (KEY) return;
    let done = 0;
    L.chapters.forEach((c, i) => { const ok = store.get('ch' + (i + 1) + 'quiz', 0) >= 60; done += ok; const a = toc.querySelector(`a[data-id="ch${i + 1}"]`); if (a) a.classList.toggle('done', ok); });
    const pf = document.getElementById('pfill'); if (pf) pf.style.width = (done / L.chapters.length * 100) + '%';
    const pt = document.getElementById('ptext'); if (pt) pt.textContent = `${done}/${L.chapters.length}`;
    const f = toc.querySelector('a[data-id="final"]'); if (f) f.classList.toggle('done', store.get('final', 0) >= 60);
  }

  /* ---------- teacher answer key ---------- */
  function renderKey() {
    const s = el('section', { class: 'block answer-key', id: 'key' });
    s.innerHTML = `<h2>👩‍🏫 Teacher Answer Key — Level ${L.level}</h2><p>Answers for every auto-marked worksheet and quiz question. Short-answer and drawing tasks are open-ended: use the rubric and the "look for" notes. Accept any reasonable answer that shows understanding.</p>`;
    tocLink('key', 'Answer key', '🔑');
    L.chapters.forEach((ch, ci) => {
      let h = `<h3 class="pagebreak" style="margin-top:28px">Chapter ${ci + 1}: ${ch.title}</h3>`;
      ch.worksheet.forEach((w, k) => {
        h += `<div class="ak"><b>Worksheet ${k + 1}: ${w.title}</b><br>`;
        if (w.type === 'fill') h += '<ol>' + w.items.map(it => { let i = 0; return `<li>${it[0].replace(/___/g, () => `<u><b>${it[1].split('|')[i++].replace(/\//g, ' / ')}</b></u>`)}</li>`; }).join('') + '</ol>';
        else if (w.type === 'match') h += '<ol>' + w.pairs.map(p => `<li>${p[0]} → <b>${p[1]}</b></li>`).join('') + '</ol>';
        else if (w.type === 'tf') h += '<ol>' + w.items.map(it => `<li>${it[0]} → <b>${it[1] ? 'True' : 'False'}</b>${it[2] ? ` <i>(${it[2]})</i>` : ''}</li>`).join('') + '</ol>';
        else if (w.type === 'sort') h += '<ol>' + w.items.map(it => `<li>${it[0]} → <b>${w.cats[it[1]]}</b></li>`).join('') + '</ol>';
        else h += `<i>Open response. ${w.lookFor ? 'Look for: ' + w.lookFor : 'Accept reasoned answers that use the chapter key words.'}</i>`;
        h += '</div>';
      });
      h += `<div class="ak"><b>Quick Quiz</b><ol>${ch.mcq.map(q => `<li>${q.q}<br>✅ <b>${letters[q.a]}. ${q.o[q.a]}</b> — ${q.why}</li>`).join('')}</ol></div>`;
      h += `<div class="ak"><b>Lab look-fors:</b> ${ch.lab.lookFor || 'Students follow the steps, record results honestly and can explain what they observed using the chapter vocabulary.'}</div>`;
      s.insertAdjacentHTML('beforeend', h);
    });
    const fq = finalQuestions();
    s.insertAdjacentHTML('beforeend', `<h3 class="pagebreak">Final Review Test — Part B</h3><div class="ak"><ol>${fq.map(q => `<li>${q.q} → <b>${letters[q.a]}. ${q.o[q.a]}</b></li>`).join('')}</ol></div>
      <h3>Final Review Test — Part A (model answers)</h3><div class="ak"><ol>${L.assessment.map((q, i) => `<li>${q}<br><i>${(L.assessmentAnswers || [])[i] || 'Accept answers that use correct vocabulary and a relevant example.'}</i></li>`).join('')}</ol></div>`);
    main.appendChild(s);
  }
})();
if (/[?&]debug=1/.test(location.search)) setTimeout(() => { const W = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > W + 1).slice(0, 8).map(e => e.tagName + '.' + e.className + ':' + Math.round(e.getBoundingClientRect().right)); document.documentElement.setAttribute('data-wide', W + ' ' + bad.join(' | ')); }, 500);
