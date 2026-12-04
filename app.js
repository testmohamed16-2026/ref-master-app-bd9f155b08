'use strict';
/* REF MASTER – حكم الملعب */
const KEY = 'refmaster.v1';
const COLORS = ['#d83a3a', '#2f6fdb', '#1f9d55', '#f2c21b', '#ffffff', '#111111', '#8a3fd1', '#ff7a1a', '#18b6c9', '#e255a1'];
const I18N = {
  ar: {
    sub: 'حكم كرة قدم محترف', start: 'ابدأ المباراة', history: 'سجل المباريات', setup: 'تجهيز المباراة',
    team: 'الفريق', tname: 'اسم الفريق', color: 'لون القميص', logo: 'شعار الفريق (اختياري)', pick: 'اختر صورة', rmlogo: 'إزالة الشعار',
    players: 'عدد اللاعبين', plist: 'اللاعبين (اختياري)', pnum: 'رقم', pname: 'الاسم',
    dur: 'مدة المباراة', total: 'المدة الكلية (دقيقة)', h1: 'مدة الشوط الأول', h2: 'مدة الشوط الثاني', brk: 'استراحة بين الشوطين (دقيقة)',
    begin: 'بدء المباراة', started: 'بدأ الماتش – MATCH STARTED', fulltime: 'انتهت المباراة – FULL TIME',
    bStart: 'ابدأ', bPause: 'إيقاف مؤقت', bResume: 'استئناف', bReset: 'إعادة ضبط',
    wLong: 'صفارة طويلة', wMed: 'صفارة متوسطة', wShort: 'صفارة قصيرة',
    yellow: 'بطاقة صفراء', red: 'بطاقة حمراء', foul: 'صفارة فاول', offside: 'علم تسلل', goal: 'هدف',
    half: 'الشوط', half1: 'الشوط الأول', half2: 'الشوط الثاني', halftime: 'استراحة', ready: 'قبل البداية', ended: 'انتهت',
    endHalf: 'إنهاء الشوط الأول', startH2: 'بدء الشوط الثاني', endMatch: 'إنهاء المباراة', timeUp: 'الوقت القانوني انتهى',
    events: 'أحداث المباراة', none: 'لا توجد أحداث بعد', selTeam: 'اختر الفريق', selPlayer: 'اختر اللاعب', other: 'لاعب آخر',
    otherPh: 'رقم أو اسم اللاعب', confirm: 'تأكيد', cancel: 'إلغاء', undoGoal: 'تراجع عن هدف',
    evStart: 'بداية المباراة', evHT: 'نهاية الشوط الأول – استراحة', evH2: 'بداية الشوط الثاني', evEnd: 'نهاية المباراة',
    evGoal: 'هدف', evUndo: 'إلغاء هدف', evWhistle: 'صفارة', second: 'إنذار ثاني',
    final: 'النتيجة النهائية', duration: 'مدة المباراة', yc: 'بطاقات صفراء', rc: 'بطاقات حمراء', fouls: 'أخطاء', offs: 'تسلل',
    report: 'تقرير المباراة', home: 'الرئيسية', share: 'مشاركة / نسخ التقرير', copied: 'تم نسخ التقرير', del: 'حذف',
    confirmReset: 'إعادة ضبط الوقت لبداية الشوط الحالي؟', confirmEnd: 'إنهاء المباراة الآن؟', confirmDel: 'حذف المباراة من السجل؟',
    noHist: 'لا توجد مباريات محفوظة', resume: 'متابعة المباراة الجارية', newm: 'مباراة جديدة', abandon: 'التخلص من المباراة الجارية؟',
    theme: 'المظهر', dark: 'داكن', light: 'فاتح', auto: 'تلقائي', t1: 'الفريق الأول', t2: 'الفريق الثاني', min: 'د', back: 'رجوع',
    left: 'متبقي', whistle: 'صفارات'
  },
  en: {
    sub: 'Professional Football Referee', start: 'Start Match', history: 'Match History', setup: 'Match Setup',
    team: 'Team', tname: 'Team name', color: 'Shirt color', logo: 'Team logo (optional)', pick: 'Choose image', rmlogo: 'Remove logo',
    players: 'Number of players', plist: 'Players (optional)', pnum: 'No.', pname: 'Name',
    dur: 'Match Duration', total: 'Total duration (min)', h1: 'First half (min)', h2: 'Second half (min)', brk: 'Half-time break (min)',
    begin: 'Begin Match', started: 'بدأ الماتش – MATCH STARTED', fulltime: 'انتهت المباراة – FULL TIME',
    bStart: 'Start', bPause: 'Pause', bResume: 'Resume', bReset: 'Reset',
    wLong: 'Long Whistle', wMed: 'Medium Whistle', wShort: 'Short Whistle',
    yellow: 'Yellow Card', red: 'Red Card', foul: 'Foul Whistle', offside: 'Offside Flag', goal: 'Goal',
    half: 'Half', half1: 'First half', half2: 'Second half', halftime: 'Half-time', ready: 'Pre-match', ended: 'Finished',
    endHalf: 'End first half', startH2: 'Start second half', endMatch: 'End match', timeUp: 'Regular time is up',
    events: 'Match Events', none: 'No events yet', selTeam: 'Select team', selPlayer: 'Select player', other: 'Other player',
    otherPh: 'Player number or name', confirm: 'Confirm', cancel: 'Cancel', undoGoal: 'Undo goal',
    evStart: 'Match started', evHT: 'First half ended – half-time', evH2: 'Second half started', evEnd: 'Match ended',
    evGoal: 'Goal', evUndo: 'Goal cancelled', evWhistle: 'Whistle', second: 'second yellow',
    final: 'Final score', duration: 'Match duration', yc: 'Yellow cards', rc: 'Red cards', fouls: 'Fouls', offs: 'Offsides',
    report: 'Match report', home: 'Home', share: 'Share / copy report', copied: 'Report copied', del: 'Delete',
    confirmReset: 'Reset the clock to the start of the current half?', confirmEnd: 'End the match now?', confirmDel: 'Delete this match from history?',
    noHist: 'No saved matches', resume: 'Resume current match', newm: 'New match', abandon: 'Discard the match in progress?',
    theme: 'Theme', dark: 'Dark', light: 'Light', auto: 'Auto', t1: 'Team 1', t2: 'Team 2', min: 'min', back: 'Back',
    left: 'left', whistle: 'Whistles'
  }
};

/* ---------- state ---------- */
let S = load();
let view = S.cur && S.cur.phase !== 'ended' ? 'match' : 'home';
let viewArg = null;
function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  s.settings = Object.assign({ theme: 'auto', lang: (navigator.language || 'ar').startsWith('en') ? 'en' : 'ar' }, s.settings);
  s.history = s.history || [];
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage full'); } }
const t = k => (I18N[S.settings.lang] || I18N.ar)[k] || k;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);

function applyTheme() {
  const m = S.settings.theme === 'auto' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : S.settings.theme;
  document.documentElement.dataset.mode = m;
  document.documentElement.lang = S.settings.lang;
  document.documentElement.dir = S.settings.lang === 'ar' ? 'rtl' : 'ltr';
  const mc = document.querySelector('meta[name=theme-color]'); if (mc) mc.content = m === 'light' ? '#f3f4f6' : '#0b0b0c';
}
matchMedia('(prefers-color-scheme: light)').addEventListener && matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme);
function cycleTheme() { const o = ['dark', 'light', 'auto']; S.settings.theme = o[(o.indexOf(S.settings.theme) + 1) % 3]; save(); applyTheme(); render(); toast(t('theme') + ': ' + t(S.settings.theme)); }
function toggleLang() { S.settings.lang = S.settings.lang === 'ar' ? 'en' : 'ar'; save(); applyTheme(); render(); }
function go(v, arg) { view = v; viewArg = arg || null; render(); window.scrollTo(0, 0); }
function toast(msg) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

/* ---------- sound (synthesized whistle) ---------- */
let AC = null;
function ctx() { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
window.__whistles = 0;
function whistle(kind) {
  const d = { long: 2.4, med: 1.1, short: 0.35 }[kind] || 1;
  window.__whistles++;
  try { navigator.vibrate && navigator.vibrate(kind === 'short' ? 80 : kind === 'med' ? [150] : [300]); } catch (e) { }
  const a = ctx(); if (!a) return;
  const t0 = a.currentTime + 0.01, end = t0 + d;
  const master = a.createGain();
  master.gain.setValueAtTime(0.0001, t0);
  master.gain.exponentialRampToValueAtTime(0.8, t0 + 0.03);
  master.gain.setValueAtTime(0.8, end - 0.08);
  master.gain.exponentialRampToValueAtTime(0.0001, end);
  const comp = a.createDynamicsCompressor();
  master.connect(comp); comp.connect(a.destination);
  // pea whistle: two close tones, amplitude trilled by the "pea"
  const trill = a.createGain(); trill.gain.value = 0.55; trill.connect(master);
  const lfo = a.createOscillator(); lfo.frequency.value = kind === 'short' ? 30 : 36; lfo.type = 'sine';
  const lg = a.createGain(); lg.gain.value = 0.45; lfo.connect(lg); lg.connect(trill.gain);
  [2860, 3180].forEach((f, i) => {
    const o = a.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f * 0.95, t0); o.frequency.linearRampToValueAtTime(f, t0 + 0.07);
    if (kind !== 'short') o.frequency.linearRampToValueAtTime(f * 1.02, end - 0.1);
    const g = a.createGain(); g.gain.value = i ? 0.45 : 0.6; o.connect(g); g.connect(trill);
    o.start(t0); o.stop(end + 0.05);
  });
  // breath noise
  const nb = a.createBuffer(1, a.sampleRate * Math.ceil(d + 0.2), a.sampleRate), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const ns = a.createBufferSource(); ns.buffer = nb;
  const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 3400; bp.Q.value = 3;
  const ng = a.createGain(); ng.gain.value = 0.18; ns.connect(bp); bp.connect(ng); ng.connect(master);
  lfo.start(t0); lfo.stop(end + 0.05); ns.start(t0); ns.stop(end + 0.05);
}
const playW = k => { whistle(k); logEvent('whistle', { k }); };

/* ---------- draft / match ---------- */
function newDraft() {
  const mk = (i, c) => ({ name: '', color: c, logo: '', count: 11, players: Array.from({ length: 11 }, (_, j) => ({ n: String(j + 1), name: '' })) });
  return { teams: [mk(0, COLORS[0]), mk(1, COLORS[1])], dur: { total: 90, h1: 45, h2: 45, brk: 15 } };
}
function tname(m, i) { return m.teams[i].name.trim() || (i ? t('t2') : t('t1')); }
function fmt(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function nowMs(c) { return c.running ? c.base + (Date.now() - c.t0) : c.base; }
function limitMs(c) { return (c.phase === 'h2' ? c.dur.h1 + c.dur.h2 : c.dur.h1) * 60000; }

function beginMatch() {
  const d = S.draft;
  if (!(d.dur.h1 > 0 && d.dur.h2 > 0)) { toast(t('dur')); return; }
  S.cur = { teams: JSON.parse(JSON.stringify(d.teams)), dur: Object.assign({}, d.dur), phase: 'ready', base: 0, t0: 0, running: false, events: [], score: [0, 0], date: Date.now(), banner: false };
  S.cur.teams.forEach((tm, i) => { if (!tm.name.trim()) tm.name = i ? t('t2') : t('t1'); });
  save(); go('match');
}
function logEvent(type, extra) {
  const c = S.cur; if (!c) return;
  c.events.push(Object.assign({ id: c.events.length + 1, type, ms: nowMs(c), half: c.phase, at: Date.now() }, extra || {}));
  save(); if (view === 'match') renderEvents();
}
function ctlStart() {
  const c = S.cur; ctx();
  c.phase = 'h1'; c.base = 0; c.running = true; c.t0 = Date.now(); c.banner = true;
  logEvent('start'); whistle('med'); save(); render();
  setTimeout(() => { if (S.cur) { S.cur.banner = false; if (view === 'match') render(); } }, 4000);
}
function ctlPause() { const c = S.cur; c.base = nowMs(c); c.running = false; save(); render(); }
function ctlResume() { const c = S.cur; c.running = true; c.t0 = Date.now(); save(); render(); }
function ctlReset() {
  if (!confirm(t('confirmReset'))) return;
  const c = S.cur; c.base = c.phase === 'h2' ? c.dur.h1 * 60000 : 0; c.running = false; c.alerted = false; save(); render();
}
function endHalf() {
  const c = S.cur; c.base = nowMs(c); c.running = false; logEvent('ht'); c.phase = 'ht'; c.brkEnd = Date.now() + c.dur.brk * 60000; c.alerted = false;
  whistle('long'); save(); render();
}
function startH2() {
  const c = S.cur; ctx(); c.phase = 'h2'; c.base = c.dur.h1 * 60000; c.running = true; c.t0 = Date.now(); c.alerted = false;
  logEvent('h2'); whistle('med'); save(); render();
}
function endMatch(force) {
  const c = S.cur; if (!force && !confirm(t('confirmEnd'))) return;
  c.base = nowMs(c); c.running = false; logEvent('end'); c.phase = 'ended';
  whistle('long');
  const rec = { id: Date.now(), date: c.date, teams: c.teams.map(x => ({ name: x.name, color: x.color, logo: x.logo })), score: c.score.slice(), ms: c.base, events: c.events, dur: c.dur };
  S.history.unshift(rec); S.cur = null; save(); go('report', { id: rec.id, fresh: true });
}
function goal(i) {
  const c = S.cur; if (c.phase === 'ready' || c.phase === 'ended') { toast(t('ready')); return; }
  c.score[i]++; logEvent('goal', { team: i }); save(); render();
}
function undoGoal(i) {
  const c = S.cur; if (!c.score[i]) return;
  for (let k = c.events.length - 1; k >= 0; k--) { const e = c.events[k]; if (e.type === 'goal' && e.team === i && !e.cx) { e.cx = true; break; } }
  c.score[i]--; logEvent('goalundo', { team: i }); save(); render();
}
function simple(type) { const c = S.cur; if (c.phase === 'ready') { toast(t('ready')); return; } if (type === 'foul') whistle('med'); logEvent(type); }

/* ---------- card modal ---------- */
let M = null;
function openCard(type) {
  if (S.cur.phase === 'ready') { toast(t('ready')); return; }
  M = { type, team: 0, player: '0', other: '' }; renderModal();
}
function plabel(c, ti, i) { const p = c.teams[ti].players[i]; return '#' + (p.n || i + 1) + (p.name ? ' ' + p.name : ''); }
function renderModal() {
  let el = $('modal'); if (!el) { el = document.createElement('div'); el.id = 'modal'; el.className = 'modal'; document.body.appendChild(el); }
  const c = S.cur;
  const opts = c.teams[M.team].players.map((p, i) => `<option value="${i}" ${M.player == i ? 'selected' : ''}>${esc(plabel(c, M.team, i))}</option>`).join('') + `<option value="o" ${M.player === 'o' ? 'selected' : ''}>${t('other')}</option>`;
  el.innerHTML = `<div class="box"><h2>${t(M.type)}</h2>
  <label>${t('selTeam')}</label><div class="grid2">${[0, 1].map(i => `<button class="btn ${M.team === i ? 'gold' : ''}" onclick="mTeam(${i})">${esc(c.teams[i].name)}</button>`).join('')}</div>
  <label>${t('selPlayer')}</label><select id="mp" onchange="M.player=this.value;renderModal()">${opts}</select>
  ${M.player === 'o' ? `<input type="text" id="mo" placeholder="${t('otherPh')}" value="${esc(M.other)}" oninput="M.other=this.value" style="margin-top:8px">` : ''}
  <div class="grid2" style="margin-top:14px"><button class="btn" onclick="closeModal()">${t('cancel')}</button><button class="btn ${M.type === 'red' ? 'red' : 'yellow'}" onclick="mOk()">${t('confirm')}</button></div></div>`;
}
function mTeam(i) { M.team = i; M.player = '0'; renderModal(); }
function closeModal() { const el = $('modal'); if (el) el.remove(); M = null; }
function mOk() {
  const c = S.cur; const label = M.player === 'o' ? (M.other.trim() || '?') : plabel(c, M.team, +M.player);
  const prev = c.events.filter(e => e.type === 'yellow' && e.team === M.team && e.player === label).length;
  logEvent(M.type, { team: M.team, player: label });
  if (M.type === 'yellow' && prev >= 1) logEvent('red', { team: M.team, player: label, second: true });
  closeModal(); render();
}

/* ---------- views ---------- */
function shirt(color, size) {
  const stroke = color.toLowerCase() === '#111111' ? '#888' : '#00000055';
  return `<svg class="shirt" viewBox="0 0 64 64" ${size ? `style="width:${size}px;height:${size}px"` : ''}><path d="M22 6 L8 14 L2 28 L12 33 L16 27 L16 58 L48 58 L48 27 L52 33 L62 28 L56 14 L42 6 C40 12 24 12 22 6Z" fill="${color}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
const badge = (tm, size) => tm.logo ? `<img class="logo" src="${tm.logo}" ${size ? `style="width:${size}px;height:${size}px"` : ''} alt="">` : shirt(tm.color, size);

function header() {
  return `<header class="top"><button class="brand" onclick="goHome()"><img src="icon-192.png" alt="">REF MASTER</button>
  <button class="ib" onclick="go('history')" title="${t('history')}">📋</button>
  <button class="ib" onclick="cycleTheme()" title="${t('theme')}">${{ dark: '🌙', light: '☀️', auto: '🌓' }[S.settings.theme]}</button>
  <button class="ib" onclick="toggleLang()">${S.settings.lang === 'ar' ? 'EN' : 'ع'}</button></header>`;
}
function goHome() { go(S.cur && S.cur.phase !== 'ended' ? 'match' : 'home'); }

function render() {
  applyTheme();
  const m = $('modal'); if (m && !M) m.remove();
  let body = '';
  if (view === 'home') body = vHome(); else if (view === 'setup') body = vSetup(); else if (view === 'match') body = vMatch();
  else if (view === 'history') body = vHistory(); else if (view === 'report') body = vReport();
  $('app').innerHTML = header() + `<div class="wrap">${body}</div>`;
  if (view === 'match') tick();
}
function vHome() {
  return `<div class="splash"><img src="icon-512.png" alt="REF MASTER"><h1>REF MASTER</h1><p>${t('sub')}</p>
  ${S.cur ? `<button class="btn gold big" onclick="go('match')">${t('resume')}</button><div style="height:10px"></div>` : ''}
  <button class="btn ${S.cur ? '' : 'gold'} big" onclick="newMatch()">${S.cur ? t('newm') : t('start')}</button>
  <div style="height:10px"></div><button class="btn big" style="font-size:1rem;min-height:52px" onclick="go('history')">${t('history')} (${S.history.length})</button></div>`;
}
function newMatch() {
  if (S.cur && !confirm(t('abandon'))) return;
  S.cur = null; if (!S.draft) S.draft = newDraft(); save(); go('setup');
}
function vSetup() {
  if (!S.draft) S.draft = newDraft();
  const d = S.draft;
  const teamCard = i => {
    const tm = d.teams[i];
    return `<div class="card"><h2>${t('team')} ${i + 1}</h2>
    <div class="teamhead">${badge(tm)}<div style="flex:1"><label style="margin-top:0">${t('tname')}</label><input type="text" id="tn${i}" value="${esc(tm.name)}" placeholder="${i ? t('t2') : t('t1')}" oninput="S.draft.teams[${i}].name=this.value;save()"></div></div>
    <label>${t('color')}</label><div class="swatches">${COLORS.map(c => `<div class="sw ${tm.color === c ? 'on' : ''}" style="background:${c}" onclick="setColor(${i},'${c}')"></div>`).join('')}<input type="color" value="${tm.color}" onchange="setColor(${i},this.value)"></div>
    <label>${t('logo')}</label><div class="row"><label class="btn sm" style="margin:0">${t('pick')}<input type="file" accept="image/*" hidden onchange="setLogo(${i},this)"></label>${tm.logo ? `<button class="btn sm" onclick="S.draft.teams[${i}].logo='';save();render()">${t('rmlogo')}</button>` : ''}</div>
    <label>${t('players')}</label><input type="number" min="1" max="30" value="${tm.count}" onchange="setCount(${i},this.value)">
    <label>${t('plist')}</label><div class="plist">${tm.players.map((p, j) => `<div class="prow"><input type="text" inputmode="numeric" value="${esc(p.n)}" placeholder="${t('pnum')}" oninput="S.draft.teams[${i}].players[${j}].n=this.value;save()"><input type="text" value="${esc(p.name)}" placeholder="${t('pname')}" oninput="S.draft.teams[${i}].players[${j}].name=this.value;save()"></div>`).join('')}</div></div>`;
  };
  return `<h2 style="margin-top:14px">${t('setup')}</h2><div class="grid2 stack" style="align-items:start">${teamCard(0)}${teamCard(1)}</div>
  <div class="card"><h2>${t('dur')}</h2><div class="grid2">
  <div><label>${t('total')}</label><input type="number" min="2" id="dt" value="${d.dur.total}" onchange="setDur('total',this.value)"></div>
  <div><label>${t('brk')}</label><input type="number" min="0" id="db" value="${d.dur.brk}" onchange="setDur('brk',this.value)"></div>
  <div><label>${t('h1')}</label><input type="number" min="1" id="d1" value="${d.dur.h1}" onchange="setDur('h1',this.value)"></div>
  <div><label>${t('h2')}</label><input type="number" min="1" id="d2" value="${d.dur.h2}" onchange="setDur('h2',this.value)"></div></div></div>
  <button class="btn green big" onclick="beginMatch()">${t('begin')}</button><div style="height:30px"></div>`;
}
function setColor(i, c) { S.draft.teams[i].color = c; save(); render(); }
function setCount(i, v) {
  v = Math.min(30, Math.max(1, parseInt(v) || 11)); const tm = S.draft.teams[i];
  while (tm.players.length < v) tm.players.push({ n: String(tm.players.length + 1), name: '' });
  tm.players.length = v; tm.count = v; save(); render();
}
function setDur(f, v) {
  const d = S.draft.dur; v = Math.max(f === 'brk' ? 0 : 1, parseFloat(v) || 0); d[f] = v;
  if (f === 'total') { d.h1 = Math.round(v / 2 * 10) / 10; d.h2 = Math.round((v - d.h1) * 10) / 10; }
  else if (f !== 'brk') d.total = d.h1 + d.h2;
  save(); render();
}
function setLogo(i, inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const s = 96, cv = document.createElement('canvas'); cv.width = cv.height = s; const x = cv.getContext('2d');
      const m = Math.min(img.width, img.height); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
      S.draft.teams[i].logo = cv.toDataURL('image/jpeg', 0.8); save(); render();
    };
    img.src = r.result;
  };
  r.readAsDataURL(f);
}

function phaseLabel(c) { return { ready: t('ready'), h1: t('half1'), ht: t('halftime'), h2: t('half2'), ended: t('ended') }[c.phase]; }
function vMatch() {
  const c = S.cur; if (!c) return vHome();
  const run = c.running, p = c.phase;
  let ctl = '';
  if (p === 'ready') ctl = `<button class="btn green big" onclick="ctlStart()">▶ ${t('bStart')}</button>`;
  else if (p === 'ht') ctl = `<button class="btn green big" onclick="startH2()">▶ ${t('startH2')}</button>`;
  else ctl = `<div class="grid3"><button class="btn" ${run ? '' : 'disabled'} onclick="ctlPause()">⏸ ${t('bPause')}</button>
    <button class="btn green" ${run ? 'disabled' : ''} onclick="ctlResume()">▶ ${t('bResume')}</button>
    <button class="btn" onclick="ctlReset()">↺ ${t('bReset')}</button></div>
    <div style="height:8px"></div>
    <button class="btn gold" id="endbtn" style="width:100%" onclick="${p === 'h1' ? 'endHalf()' : 'endMatch()'}">${p === 'h1' ? t('endHalf') : t('endMatch')}</button>`;
  const sc = i => `<div class="tm">${badge(c.teams[i], 48)}<div class="tn">${esc(c.teams[i].name)}</div></div>`;
  return `${c.banner ? `<div class="banner green">${t('started')}</div>` : ''}
  <div class="card"><div class="score">${sc(0)}<div class="big" style="direction:ltr">${c.score[0]} <span class="mid">-</span> ${c.score[1]}</div>${sc(1)}</div>
    <div class="grid2" style="margin-top:10px"><div class="row"><button class="btn gold sm" onclick="goal(0)">⚽ +</button><button class="btn sm" onclick="undoGoal(0)">− ${t('undoGoal')}</button></div>
    <div class="row"><button class="btn gold sm" onclick="goal(1)">⚽ +</button><button class="btn sm" onclick="undoGoal(1)">− ${t('undoGoal')}</button></div></div></div>
  <div class="card"><div class="half" id="ph">${t('half')}: ${phaseLabel(c)}</div><div class="timer" id="tm">00:00</div><div class="half" id="sub" style="min-height:1.4em"></div><div style="height:8px"></div>${ctl}</div>
  <div class="card"><h2>${t('whistle')}</h2><div class="grid3"><button class="btn" onclick="playW('long')">🔊 ${t('wLong')}</button><button class="btn" onclick="playW('med')">🔊 ${t('wMed')}</button><button class="btn" onclick="playW('short')">🔊 ${t('wShort')}</button></div></div>
  <div class="card"><div class="grid2"><button class="btn yellow big" onclick="openCard('yellow')">🟨 ${t('yellow')}</button><button class="btn red big" onclick="openCard('red')">🟥 ${t('red')}</button>
  <button class="btn big" onclick="simple('foul')">📣 ${t('foul')}</button><button class="btn big" onclick="simple('offside')">🚩 ${t('offside')}</button></div></div>
  <div class="card"><h2>${t('events')}</h2><div id="evs"></div></div>
  ${p !== 'ready' && p !== 'ended' ? '' : ''}<div style="height:30px"></div>`;
}
function evText(e, m) {
  const tn = e.team != null ? m.teams[e.team].name : '';
  switch (e.type) {
    case 'start': return ['⏱', t('evStart')]; case 'ht': return ['⏱', t('evHT')]; case 'h2': return ['⏱', t('evH2')]; case 'end': return ['🏁', t('evEnd')];
    case 'yellow': return ['🟨', `${t('yellow')} – ${tn} – ${e.player}`];
    case 'red': return ['🟥', `${t('red')}${e.second ? ' (' + t('second') + ')' : ''} – ${tn} – ${e.player}`];
    case 'foul': return ['📣', t('foul')]; case 'offside': return ['🚩', t('offside')];
    case 'goal': return ['⚽', `${t('evGoal')} – ${tn}`]; case 'goalundo': return ['↩️', `${t('evUndo')} – ${tn}`];
    case 'whistle': return ['🔊', `${t('evWhistle')}: ${{ long: t('wLong'), med: t('wMed'), short: t('wShort') }[e.k]}`];
  }
  return ['', e.type];
}
function evList(m) {
  if (!m.events.length) return `<p class="muted">${t('none')}</p>`;
  return `<ul class="events">${m.events.slice().reverse().map(e => { const [ic, tx] = evText(e, m); return `<li class="${e.cx ? 'cx' : ''}"><span class="t">${fmt(e.ms)}</span><span class="ic">${ic}</span><span>${esc(tx)}</span></li>`; }).join('')}</ul>`;
}
function renderEvents() { const el = $('evs'); if (el && S.cur) el.innerHTML = evList(S.cur); }
function tick() {
  if (view !== 'match' || !S.cur) return;
  const c = S.cur, tm = $('tm'); if (!tm) return;
  const ms = nowMs(c);
  if (c.phase === 'ht') {
    const left = (c.brkEnd || 0) - Date.now(); tm.textContent = fmt(left); tm.classList.toggle('over', left <= 0);
    $('sub').textContent = t('halftime') + ' – ' + t('left');
  } else if (c.phase === 'ready') { tm.textContent = '00:00'; $('sub').textContent = ''; }
  else {
    tm.textContent = fmt(ms); const over = ms >= limitMs(c);
    tm.classList.toggle('over', over);
    $('sub').textContent = over ? t('timeUp') + ' +' + fmt(ms - limitMs(c)) : '';
    if (over && !c.alerted && c.running) { c.alerted = true; save(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { } toast(t('timeUp')); }
  }
  renderEvents();
}
setInterval(tick, 250);

function counts(m) {
  const ev = m.events;
  return { y: ev.filter(e => e.type === 'yellow').length, r: ev.filter(e => e.type === 'red').length, f: ev.filter(e => e.type === 'foul').length, o: ev.filter(e => e.type === 'offside').length };
}
function vReport() {
  const m = S.history.find(x => x.id === (viewArg && viewArg.id)); if (!m) return vHistory();
  const k = counts(m);
  return `${viewArg.fresh ? `<div class="banner gold">${t('fulltime')}</div>` : ''}
  <div class="card"><h2>${t('final')}</h2><div class="score"><div class="tm">${badge(m.teams[0], 48)}<div class="tn">${esc(m.teams[0].name)}</div></div><div class="big" style="direction:ltr">${m.score[0]} <span class="mid">-</span> ${m.score[1]}</div><div class="tm">${badge(m.teams[1], 48)}<div class="tn">${esc(m.teams[1].name)}</div></div></div>
  <p class="muted" style="text-align:center">${new Date(m.date).toLocaleString(S.settings.lang === 'ar' ? 'ar-EG' : 'en-GB')}</p></div>
  <div class="card"><div class="stat"><div>${t('duration')}<b>${fmt(m.ms)}</b></div><div>${t('fouls')}<b>${k.f}</b></div><div>${t('yc')}<b>🟨 ${k.y}</b></div><div>${t('rc')}<b>🟥 ${k.r}</b></div><div>${t('offs')}<b>${k.o}</b></div></div></div>
  <div class="card"><h2>${t('report')}</h2>${evList(m)}</div>
  <div class="grid2"><button class="btn gold" onclick="shareRep(${m.id})">${t('share')}</button><button class="btn" onclick="go('home')">${t('home')}</button></div><div style="height:30px"></div>`;
}
function repText(m) {
  const k = counts(m);
  const lines = [`REF MASTER – ${m.teams[0].name} ${m.score[0]} - ${m.score[1]} ${m.teams[1].name}`, `${t('duration')}: ${fmt(m.ms)}`, `${t('yc')}: ${k.y} | ${t('rc')}: ${k.r} | ${t('fouls')}: ${k.f} | ${t('offs')}: ${k.o}`, ''];
  m.events.forEach(e => { const [ic, tx] = evText(e, m); lines.push(`${fmt(e.ms)}  ${ic} ${tx}`); });
  return lines.join('\n');
}
async function shareRep(id) {
  const m = S.history.find(x => x.id === id), tx = repText(m);
  try { if (navigator.share) { await navigator.share({ text: tx }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(tx); toast(t('copied')); } catch (e) { prompt('', tx); }
}
function vHistory() {
  const h = S.history;
  return `<h2 style="margin-top:14px">${t('history')}</h2><div class="card">${h.length ? h.map(m => `<div class="hist"><div style="flex:1" onclick="go('report',{id:${m.id}})"><b>${esc(m.teams[0].name)}</b> <span class="muted">vs</span> <b>${esc(m.teams[1].name)}</b><div class="muted" style="font-size:.8rem">${new Date(m.date).toLocaleString(S.settings.lang === 'ar' ? 'ar-EG' : 'en-GB')}</div></div><div class="sc" onclick="go('report',{id:${m.id}})">${m.score[0]} - ${m.score[1]}</div><button class="btn sm" onclick="delMatch(${m.id})">🗑</button></div>`).join('') : `<p class="muted">${t('noHist')}</p>`}</div>
  <button class="btn" onclick="goHome()">${t('back')}</button>`;
}
function delMatch(id) { if (!confirm(t('confirmDel'))) return; S.history = S.history.filter(m => m.id !== id); save(); render(); }

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
document.addEventListener('click', () => { ctx(); }, { once: true });
render();
