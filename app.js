/* ============================================================
   الحسابات المتعددة - مجلس الوكلاء — الإصدار 1.0
   Multi-account council: accounts, group chat (bridge), tasks, activity.
   ============================================================ */

const BRIDGE_BASE = 'https://dashboard-push.onrender.com';
const BRIDGE_KEY  = 'yazidi-edit-2026';
const COUNCIL_ACCOUNT = 'council';
const COUNCIL_SECTION = 'group';

const LS_ACCOUNTS = 'council_accounts';
const LS_TASKS    = 'council_tasks';
const LS_CACHE    = 'council_group_cache';
const LS_LOG      = 'council_log';

/* ---------- storage helpers ---------- */
function lsGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function fmtTime(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  const time = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  return sameDay ? time : d.toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' }) + ' · ' + time;
}
function fmtAgo(ts) {
  if (!ts) return 'لا نشاط بعد';
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'الآن';
  if (min < 60) return 'قبل ' + min + ' دقيقة';
  const hr = Math.floor(min / 60);
  if (hr < 24) return 'قبل ' + hr + ' ساعة';
  return 'قبل ' + Math.floor(hr / 24) + ' يوم';
}

/* ---------- local event log ---------- */
function logEvent(text) {
  const log = lsGet(LS_LOG, []);
  log.unshift({ id: 'l' + Date.now() + Math.random().toString(36).slice(2, 6), text: text, ts: Date.now() });
  lsSet(LS_LOG, log.slice(0, 200));
}

/* ---------- accounts ---------- */
const DEFAULT_ACCOUNTS = [
  { name: 'ميوز الرئيسي',    platform: 'Muse',   color: '#F5C451', role: 'الحساب الرسمي الرئيسي — التنسيق والتوزيع', tasks: '', status: 'active',  main: true },
  { name: 'ميوز ٢',          platform: 'Muse',   color: '#8B5CF6', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٣',          platform: 'Muse',   color: '#22D3EE', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٤',          platform: 'Muse',   color: '#34D399', role: '', tasks: '', status: 'pending' },
  { name: 'إنستنكت الرئيسي', platform: 'Instinct', color: '#FB7185', role: 'الوكيل الثاني', tasks: '', status: 'active' }
];
function getAccounts() {
  let accs = lsGet(LS_ACCOUNTS, null);
  if (!Array.isArray(accs) || !accs.length) { accs = DEFAULT_ACCOUNTS.slice(); lsSet(LS_ACCOUNTS, accs); }
  return accs;
}
function saveAccounts(accs) { lsSet(LS_ACCOUNTS, accs); }
function accountColor(name) {
  const a = getAccounts().find(x => x.name === name);
  if (a) return a.color;
  if (name === 'Yousef' || name === 'يوسف' || name === 'المدير') return '#F5C451';
  return '#8B5CF6';
}
function statusBadge(st) {
  return st === 'active'
    ? '<span class="text-[11px] font-bold" style="color:#34D399">🟢 حي</span>'
    : '<span class="text-[11px] font-bold text-gray-400">⚪ بانتظار التفعيل</span>';
}

function renderAccounts() {
  const accs = getAccounts();
  const tasks = getTasks();
  const wrap = document.getElementById('accountsList');
  wrap.innerHTML = accs.map((a, i) => {
    const openCount = tasks.filter(t => t.accountName === a.name && t.status !== 'منجزة').length;
    return '' +
    '<div class="glass rounded-2xl p-4" style="border-color:' + esc(a.color) + '55">' +
      '<div class="flex items-start gap-3">' +
        '<div class="shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl font-extrabold" ' +
          'style="background:' + esc(a.color) + '22;border:2px solid ' + esc(a.color) + ';color:' + esc(a.color) + '">' + esc(a.name.trim().charAt(0)) + '</div>' +
        '<div class="flex-1 min-w-0">' +
          '<div class="flex items-center gap-2 flex-wrap">' +
            '<span class="font-extrabold">' + esc(a.name) + '</span>' +
            (a.main ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full" style="background:rgba(245,196,81,.18);color:#F5C451;border:1px solid rgba(245,196,81,.5)">الرئيسي 👑</span>' : '') +
            statusBadge(a.status) +
          '</div>' +
          '<div class="text-xs text-violet-200/75 mt-0.5">المنصة: ' + esc(a.platform) + (a.role ? ' · ' + esc(a.role) : '') + '</div>' +
          (a.tasks ? '<div class="text-xs mt-1 text-cyan-200/90">📌 مهامه المحددة: ' + esc(a.tasks) + '</div>' : '') +
          '<div class="text-[11px] text-violet-300/60 mt-1">مهام مفتوحة موكّلة إليه: ' + openCount + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="flex gap-2 mt-3 flex-wrap">' +
        '<button onclick="assignTo(' + i + ')" class="aurora-bg text-white text-xs font-bold rounded-lg px-3 py-1.5">وكّله بمهمة</button>' +
        '<button onclick="editAccount(' + i + ')" class="glass rounded-lg px-3 py-1.5 text-xs">✏️ تعديل</button>' +
        '<button onclick="toggleAccount(' + i + ')" class="glass rounded-lg px-3 py-1.5 text-xs">' + (a.status === 'active' ? '⏸ تعطيل' : '▶️ تفعيل') + '</button>' +
        (a.main ? '' : '<button onclick="deleteAccount(' + i + ')" class="glass rounded-lg px-3 py-1.5 text-xs" style="color:#FCA5A5">🗑 حذف</button>') +
      '</div>' +
    '</div>';
  }).join('');
  renderDrawerAccounts();
}

function renderDrawerAccounts() {
  const accs = getAccounts();
  const el = document.getElementById('drawerAccounts');
  if (!el) return;
  el.innerHTML = accs.map(a =>
    '<div class="glass rounded-xl px-3 py-2 flex items-center gap-2">' +
      '<span class="dot ' + (a.status === 'active' ? 'dot-on' : 'dot-off') + '"></span>' +
      '<span class="w-3 h-3 rounded-full shrink-0" style="background:' + esc(a.color) + '"></span>' +
      '<span class="text-sm font-bold flex-1 truncate">' + esc(a.name) + '</span>' +
      '<span class="text-[10px] text-violet-300/70">' + esc(a.platform) + '</span>' +
    '</div>').join('');
}

function addAccount() {
  const name = prompt('اسم الحساب الجديد:');
  if (!name || !name.trim()) return;
  const platform = prompt('المنصة (Muse / Instinct / أخرى):', 'Muse');
  if (platform === null) return;
  const colors = ['#8B5CF6', '#22D3EE', '#34D399', '#FB7185', '#F59E0B', '#60A5FA'];
  const accs = getAccounts();
  accs.push({ name: name.trim(), platform: (platform || 'أخرى').trim(), color: colors[accs.length % colors.length], role: '', tasks: '', status: 'pending' });
  saveAccounts(accs);
  logEvent('➕ أُضيف حساب جديد: ' + name.trim() + ' (' + (platform || 'أخرى') + ')');
  renderAccounts(); refreshHome();
}

function editAccount(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a) return;
  const role = prompt('الدور / الوصف:', a.role || '');
  if (role === null) return;
  const tasks = prompt('المهام المحددة لهذا الحساب:', a.tasks || '');
  if (tasks === null) return;
  a.role = role.trim(); a.tasks = tasks.trim();
  saveAccounts(accs);
  logEvent('✏️ عُدّل حساب: ' + a.name);
  renderAccounts();
}

function toggleAccount(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a) return;
  a.status = a.status === 'active' ? 'pending' : 'active';
  saveAccounts(accs);
  logEvent((a.status === 'active' ? '🟢 فُعّل' : '⏸ عُطّل') + ' حساب: ' + a.name);
  renderAccounts(); refreshHome();
}

function deleteAccount(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a || a.main) return;
  if (!confirm('حذف حساب «' + a.name + '» نهائياً؟')) return;
  accs.splice(i, 1);
  saveAccounts(accs);
  logEvent('🗑 حُذف حساب: ' + a.name);
  renderAccounts(); refreshHome();
}

function assignTo(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a) return;
  switchScreen('tasks');
  const sel = document.getElementById('taskAccount');
  if (sel) sel.value = a.name;
  const inp = document.getElementById('taskTitle');
  if (inp) inp.focus();
}

/* ---------- tasks ---------- */
function getTasks() { return lsGet(LS_TASKS, []); }
function saveTasks(t) { lsSet(LS_TASKS, t); }
const TASK_FLOW = ['جديدة', 'قيد التنفيذ', 'منجزة'];

function fillTaskAccountSelect(preselect) {
  const sel = document.getElementById('taskAccount');
  if (!sel) return;
  const accs = getAccounts();
  sel.innerHTML = accs.map(a => '<option value="' + esc(a.name) + '">' + esc(a.name) + '</option>').join('');
  if (preselect) sel.value = preselect;
}

function addTask() {
  const titleEl = document.getElementById('taskTitle');
  const sel = document.getElementById('taskAccount');
  const title = (titleEl.value || '').trim();
  if (!title) { alert('اكتب عنوان المهمة أولاً'); return; }
  const accountName = sel.value;
  const tasks = getTasks();
  tasks.unshift({ id: 't' + Date.now(), title: title, accountName: accountName, status: 'جديدة', createdAt: Date.now() });
  saveTasks(tasks);
  logEvent('📋 مهمة جديدة لـ ' + accountName + ': ' + title);
  titleEl.value = '';
  renderTasks(); renderAccounts(); refreshHome();
}

function advanceTask(id) {
  const tasks = getTasks();
  const t = tasks.find(x => x.id === id); if (!t) return;
  const idx = TASK_FLOW.indexOf(t.status);
  if (idx < TASK_FLOW.length - 1) {
    t.status = TASK_FLOW[idx + 1];
    saveTasks(tasks);
    logEvent('📋 مهمة «' + t.title + '» أصبحت: ' + t.status);
    renderTasks(); renderAccounts(); refreshHome();
  }
}
function deleteTask(id) {
  let tasks = getTasks();
  const t = tasks.find(x => x.id === id);
  tasks = tasks.filter(x => x.id !== id);
  saveTasks(tasks);
  if (t) logEvent('🗑 حُذفت مهمة: ' + t.title);
  renderTasks(); renderAccounts(); refreshHome();
}

function renderTasks() {
  fillTaskAccountSelect(document.getElementById('taskAccount') ? document.getElementById('taskAccount').value : null);
  const tasks = getTasks();
  const board = document.getElementById('tasksBoard');
  if (!tasks.length) {
    board.innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا مهام بعد — وكّل أول مهمة من النموذج أعلاه أو من بطاقة أي حساب.</div>';
    return;
  }
  board.innerHTML = TASK_FLOW.map(st => {
    const list = tasks.filter(t => t.status === st);
    if (!list.length) return '';
    const headColor = st === 'جديدة' ? '#22D3EE' : (st === 'قيد التنفيذ' ? '#F5C451' : '#34D399');
    return '<div><div class="font-extrabold mb-2" style="color:' + headColor + '">' + st + ' · ' + list.length + '</div>' +
      '<div class="space-y-2">' + list.map(t =>
        '<div class="glass rounded-2xl p-3 flex items-center gap-3">' +
          '<span class="w-3 h-3 rounded-full shrink-0" style="background:' + esc(accountColor(t.accountName)) + '"></span>' +
          '<div class="flex-1 min-w-0"><div class="font-bold text-sm">' + esc(t.title) + '</div>' +
          '<div class="text-[11px] text-violet-300/70">إلى: ' + esc(t.accountName) + ' · ' + fmtTime(t.createdAt) + '</div></div>' +
          (st !== 'منجزة' ? '<button onclick="advanceTask(\'' + t.id + '\')" class="aurora-bg text-white text-[11px] font-bold rounded-lg px-2.5 py-1.5 shrink-0">' + (st === 'جديدة' ? '▶ بدء' : '✔ إنهاء') + '</button>' : '<span class="text-emerald-300 text-sm shrink-0">✔</span>') +
          '<button onclick="deleteTask(\'' + t.id + '\')" class="glass rounded-lg px-2 py-1.5 text-[11px] shrink-0" style="color:#FCA5A5">🗑</button>' +
        '</div>').join('') +
      '</div></div>';
  }).join('');
}

/* ---------- bridge (group chat) ---------- */
async function bridgeGet() {
  const res = await fetch(BRIDGE_BASE + '/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY } });
  if (!res.ok) throw new Error('bridge ' + res.status);
  const data = await res.json();
  return (data.entries || []).filter(e => e.account === COUNCIL_ACCOUNT && e.section === COUNCIL_SECTION);
}
async function bridgePost(text) {
  const res = await fetch(BRIDGE_BASE + '/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: COUNCIL_SECTION, title: '', text: text, by: 'Yousef' })
  });
  if (!res.ok) throw new Error('bridge post ' + res.status);
  return res.json();
}
function entryTs(e) {
  const m = String(e.id || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : (e.ts || 0);
}
function mergeGroupCache(entries) {
  const cache = lsGet(LS_CACHE, []);
  const byId = {};
  cache.forEach(e => { byId[e.id] = e; });
  entries.forEach(e => { byId[e.id] = e; });
  const merged = Object.values(byId).sort((a, b) => entryTs(a) - entryTs(b));
  lsSet(LS_CACHE, merged.slice(-300));
  return merged;
}
function highlightMentions(text) {
  let out = esc(text);
  getAccounts().forEach(a => {
    const name = esc(a.name);
    out = out.split('@' + name).join('<span class="mention">@' + name + '</span>');
  });
  return out;
}
function bubbleHtml(e) {
  const by = e.by || '؟';
  const mine = by === 'Yousef';
  const color = accountColor(by);
  return '<div class="flex ' + (mine ? 'justify-start' : 'justify-end') + '">' +
    '<div class="bubble ' + (mine ? 'bubble-me' : 'bubble-other') + '">' +
      '<div class="text-[11px] font-extrabold mb-1" style="color:' + esc(color) + '">' + esc(by) +
        ' <span class="text-violet-300/50 font-normal">· ' + fmtTime(entryTs(e)) + '</span></div>' +
      '<div class="text-sm whitespace-pre-wrap">' + highlightMentions(e.text || '') + '</div>' +
    '</div></div>';
}
function renderGroup(entries) {
  const wrap = document.getElementById('groupMsgs');
  if (!entries.length) {
    wrap.innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا رسائل بعد في الدردشة الجماعية — اكتب أول رسالة ووكّل من تشاء بمنشن @الاسم.</div>';
    return;
  }
  wrap.innerHTML = entries.map(bubbleHtml).join('');
}
let groupPollTimer = null;
async function loadGroup(scroll) {
  try {
    const fresh = await bridgeGet();
    const merged = mergeGroupCache(fresh);
    renderGroup(merged);
    if (scroll) { const w = document.getElementById('groupMsgs'); if (w) window.scrollTo(0, document.body.scrollHeight); }
    refreshHomeStatsOnly();
  } catch (e) {
    const cache = lsGet(LS_CACHE, []);
    if (cache.length) renderGroup(cache);
    else document.getElementById('groupMsgs').innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm" style="color:#FCA5A5">تعذّر الاتصال بالجسر الآن — حاول «تحديث» بعد قليل.</div>';
  }
}
async function sendGroup() {
  const inp = document.getElementById('groupInput');
  const text = (inp.value || '').trim();
  if (!text) return;
  inp.value = '';
  try {
    await bridgePost(text);
    logEvent('💬 رسالة جديدة في الدردشة الجماعية');
    await loadGroup(true);
  } catch (e) {
    alert('تعذّر إرسال الرسالة — تحقق من الاتصال وحاول مجدداً');
    inp.value = text;
  }
}

/* ---------- home ---------- */
async function refreshHome() {
  refreshHomeStatsOnly();
  const feed = document.getElementById('homeFeed');
  let entries = lsGet(LS_CACHE, []);
  try { entries = mergeGroupCache(await bridgeGet()); } catch (e) {}
  const latest = entries.slice(-5).reverse();
  feed.innerHTML = latest.length
    ? latest.map(e => '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold" style="color:' + esc(accountColor(e.by || '')) + '">' + esc(e.by || '؟') + ' <span class="text-violet-300/50 font-normal">· ' + fmtAgo(entryTs(e)) + '</span></div><div class="text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions((e.text || '').slice(0, 220)) + '</div></div>').join('')
    : '<div class="glass rounded-2xl p-4 text-center text-sm text-violet-200/70">لا نشاط بعد في الدردشة الجماعية.</div>';
  refreshHomeStatsOnly(entries);
}
function refreshHomeStatsOnly(entriesOpt) {
  const accs = getAccounts();
  const tasks = getTasks();
  const entries = entriesOpt || lsGet(LS_CACHE, []);
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('statAccounts', accs.length);
  set('statAlive', accs.filter(a => a.status === 'active').length);
  set('statTasks', tasks.filter(t => t.status !== 'منجزة').length);
  const last = entries.length ? entries[entries.length - 1] : null;
  set('statLastChat', last ? ((last.by || '؟') + ' · ' + fmtAgo(entryTs(last))) : 'لا نشاط بعد');
}

/* ---------- activity ---------- */
async function renderActivity() {
  let entries = lsGet(LS_CACHE, []);
  try { entries = mergeGroupCache(await bridgeGet()); } catch (e) {}
  const chatItems = entries.map(e => ({ ts: entryTs(e), html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold" style="color:' + esc(accountColor(e.by || '')) + '">💬 ' + esc(e.by || '؟') + ' <span class="text-violet-300/50 font-normal">· ' + fmtTime(entryTs(e)) + '</span></div><div class="text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions((e.text || '').slice(0, 260)) + '</div></div>' }));
  const logItems = lsGet(LS_LOG, []).map(l => ({ ts: l.ts, html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold text-cyan-300">⚙️ حدث محلي <span class="text-violet-300/50 font-normal">· ' + fmtTime(l.ts) + '</span></div><div class="text-sm mt-0.5">' + esc(l.text) + '</div></div>' }));
  const all = chatItems.concat(logItems).sort((a, b) => b.ts - a.ts).slice(0, 80);
  document.getElementById('activityFeed').innerHTML = all.length
    ? all.map(x => x.html).join('')
    : '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا نشاط مسجل بعد.</div>';
}

/* ---------- navigation ---------- */
let currentScreen = 'home';
function switchScreen(name) {
  currentScreen = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('open'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('open');
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.getAttribute('data-nav') === name));
  if (groupPollTimer) { clearInterval(groupPollTimer); groupPollTimer = null; }
  if (name === 'home') refreshHome();
  if (name === 'accounts') renderAccounts();
  if (name === 'tasks') renderTasks();
  if (name === 'activity') renderActivity();
  if (name === 'group') {
    loadGroup(true);
    groupPollTimer = setInterval(() => { if (currentScreen === 'group') loadGroup(false); }, 5000);
  }
  window.scrollTo(0, 0);
}
function go(name) { toggleDrawer(false); switchScreen(name); }
function toggleDrawer(open) {
  document.getElementById('drawerWrap').classList.toggle('hidden', !open);
  if (open) renderDrawerAccounts();
}

/* ---------- auth gate (email + password lock, bridge recovery) ---------- */
const LS_AUTH = 'council_auth';
const SS_UNLOCKED = 'council_unlocked';
const RESET_SECTION = 'council-reset';
const RESET_CODE_SECTION = 'council-reset-code';

async function sha256hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(str)));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
function getAuth() {
  const a = lsGet(LS_AUTH, null);
  return (a && a.email && a.hash) ? a : null;
}
function saveAuth(email, hash) { lsSet(LS_AUTH, { email: email, hash: hash }); }
function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e || '').trim()); }

function showAuthView(name) {
  ['authSetup', 'authLogin', 'authForgot'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  const target = name === 'setup' ? 'authSetup' : (name === 'forgot' ? 'authForgot' : 'authLogin');
  const el = document.getElementById(target);
  if (el) el.classList.remove('hidden');
  const auth = getAuth();
  if (auth) {
    const le = document.getElementById('loginEmail'); if (le) le.value = auth.email;
    const fe = document.getElementById('forgotEmail'); if (fe) fe.value = auth.email;
  }
  if (name === 'forgot') {
    const a = document.getElementById('forgotStepA'); if (a) a.classList.remove('hidden');
    const b = document.getElementById('forgotStepB'); if (b) b.classList.add('hidden');
    const fe2 = document.getElementById('forgotErr'); if (fe2) fe2.textContent = '';
  }
  if (name === 'login') {
    const le2 = document.getElementById('loginErr'); if (le2) le2.textContent = '';
  }
}

let appInitialized = false;
function initApp() {
  if (appInitialized) return;
  appInitialized = true;
  getAccounts(); // seed defaults
  renderAccounts();
  renderTasks();
  refreshHome();
  switchScreen('home');
  const inp = document.getElementById('groupInput');
  if (inp) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendGroup(); } });
}

function unlockApp() {
  try { sessionStorage.setItem(SS_UNLOCKED, '1'); } catch (e) {}
  document.body.classList.remove('locked');
  const gate = document.getElementById('authGate');
  if (gate) gate.classList.add('hidden');
  initApp();
}

function lockApp() {
  try { sessionStorage.removeItem(SS_UNLOCKED); } catch (e) {}
  location.reload();
}

function initAuth() {
  const auth = getAuth();
  let unlocked = false;
  try { unlocked = sessionStorage.getItem(SS_UNLOCKED) === '1'; } catch (e) {}
  if (auth && unlocked) { unlockApp(); return; }
  if (!auth) showAuthView('setup');
  else showAuthView('login');
}

async function authSetup() {
  const email = (document.getElementById('setupEmail').value || '').trim();
  const p1 = document.getElementById('setupPass').value || '';
  const p2 = document.getElementById('setupPass2').value || '';
  const err = document.getElementById('setupErr');
  if (!validEmail(email)) { err.textContent = 'أدخل بريداً إلكترونياً صحيحاً'; return; }
  if (p1.length < 6) { err.textContent = 'كلمة المرور يجب أن تكون ٦ أحرف فأكثر'; return; }
  if (p1 !== p2) { err.textContent = 'تأكيد كلمة المرور غير مطابق لكلمة المرور'; return; }
  err.textContent = '';
  const hash = await sha256hex(p1);
  saveAuth(email, hash);
  logEvent('🔐 أُنشئ قفل التطبيق بالبريد وكلمة المرور');
  unlockApp();
}

async function authLogin() {
  const auth = getAuth();
  if (!auth) { showAuthView('setup'); return; }
  const p = document.getElementById('loginPass').value || '';
  const err = document.getElementById('loginErr');
  const hash = await sha256hex(p);
  if (hash === auth.hash) {
    err.textContent = '';
    document.getElementById('loginPass').value = '';
    unlockApp();
  } else {
    err.textContent = 'كلمة المرور غير صحيحة';
  }
}

let resetState = { requestedAt: 0, code: null, timer: null, tries: 0 };

async function authForgotSend() {
  const auth = getAuth();
  const email = (document.getElementById('forgotEmail').value || '').trim();
  const err = document.getElementById('forgotErr');
  if (!validEmail(email)) { err.textContent = 'أدخل بريداً إلكترونياً صحيحاً'; return; }
  if (auth && email !== auth.email) { err.textContent = 'هذا البريد لا يطابق البريد المسجل في التطبيق'; return; }
  err.textContent = '';
  const btn = document.getElementById('forgotSendBtn');
  btn.disabled = true; btn.textContent = 'جارٍ الإرسال…';
  try {
    const res = await fetch(BRIDGE_BASE + '/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
      body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: RESET_SECTION, title: '', text: email, by: 'Yousef' })
    });
    if (!res.ok) throw new Error('bridge ' + res.status);
  } catch (e) {
    btn.disabled = false; btn.textContent = 'أرسل رمز الاستعادة إلى بريدي';
    err.textContent = 'خادم الاستعادة غير متاح الآن، حاول لاحقاً';
    return;
  }
  btn.disabled = false; btn.textContent = 'أرسل رمز الاستعادة إلى بريدي';
  document.getElementById('forgotStepA').classList.add('hidden');
  document.getElementById('forgotStepB').classList.remove('hidden');
  document.getElementById('resetErr').textContent = '';
  document.getElementById('resetInfo').textContent = '⏳ بانتظار وصول الرمز من الخادم…';
  if (resetState.timer) clearTimeout(resetState.timer);
  resetState = { requestedAt: Date.now(), code: null, timer: null, tries: 0 };
  pollResetCode();
}

async function pollResetCode() {
  resetState.tries++;
  try {
    const res = await fetch(BRIDGE_BASE + '/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY } });
    if (res.ok) {
      const data = await res.json();
      const mine = (data.entries || [])
        .filter(e => e.account === COUNCIL_ACCOUNT && e.section === RESET_CODE_SECTION && entryTs(e) >= resetState.requestedAt)
        .sort((a, b) => entryTs(b) - entryTs(a));
      for (const e of mine) {
        const m = String(e.text || '').match(/\d{6}/);
        if (m) { resetState.code = m[0]; break; }
      }
    }
  } catch (e) { /* server unreachable — keep polling until timeout */ }
  const info = document.getElementById('resetInfo');
  if (resetState.code) {
    if (info) info.textContent = '✔ وصل الرمز — أدخله أعلاه مع كلمة المرور الجديدة.';
    return;
  }
  if (resetState.tries >= 36) {
    if (info) info.textContent = 'لم يصل الرمز بعد — تأكد أن الخادم يعمل ثم أعد المحاولة';
    return;
  }
  resetState.timer = setTimeout(pollResetCode, 5000);
}

async function authResetSubmit() {
  const code = (document.getElementById('resetCode').value || '').trim();
  const p1 = document.getElementById('resetPass').value || '';
  const p2 = document.getElementById('resetPass2').value || '';
  const err = document.getElementById('resetErr');
  const auth = getAuth();
  if (!auth) { showAuthView('setup'); return; }
  if (!resetState.code) { err.textContent = 'لم يصل الرمز بعد — انتظر وصوله ثم حاول مجدداً'; return; }
  if (code !== resetState.code) { err.textContent = 'الرمز غير صحيح'; return; }
  if (p1.length < 6) { err.textContent = 'كلمة المرور يجب أن تكون ٦ أحرف فأكثر'; return; }
  if (p1 !== p2) { err.textContent = 'تأكيد كلمة المرور غير مطابق لكلمة المرور'; return; }
  err.textContent = '';
  const hash = await sha256hex(p1);
  saveAuth(auth.email, hash);
  if (resetState.timer) clearTimeout(resetState.timer);
  logEvent('♻️ عُيّنت كلمة مرور جديدة عبر استعادة البريد');
  alert('✔ تم تعيين كلمة المرور الجديدة بنجاح — سجّل الدخول بها الآن');
  showAuthView('login');
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', () => { initAuth(); });
