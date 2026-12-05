/* ============================================================
   الحسابات المتعددة - مجلس الوكلاء — الإصدار 2.5
   Multi-account council: accounts, group chat (bridge), tasks, activity.
   ============================================================ */

const BRIDGE_BASE = 'https://dashboard-push.onrender.com';
const BRIDGE_KEY  = 'yazidi-edit-2026';
const COUNCIL_ACCOUNT = 'council';
const COUNCIL_SECTION = 'group';

/* ---------- group-chat rooms (v2) ---------- */
const DEFAULT_ROOMS = [
  { id: 'general',  name: 'الدردشة الجماعية العامة', icon: '💬', section: 'group',          desc: 'كل الحسابات مجتمعة — ميوز وإنستنكت معاً' },
  { id: 'muse',     name: 'دردشة عائلة ميوز',       icon: '🟣', section: 'group-muse',     desc: 'ميوز 1 وحسابات ميوز الأخرى فقط' },
  { id: 'instinct', name: 'دردشة عائلة إنستنكت',    icon: '🌸', section: 'group-instinct', desc: 'إنستنكت 1 وحسابات إنستنكت فقط' }
];
const LS_ROOMS_CUSTOM = 'council_rooms_custom';
function getRooms() { return DEFAULT_ROOMS.concat(lsGet(LS_ROOMS_CUSTOM, [])); }
let curRoom = lsGet('council_room', 'general');
if (!getRooms().some(r => r.id === curRoom)) curRoom = 'general';
function roomObj() { return getRooms().find(r => r.id === curRoom) || DEFAULT_ROOMS[0]; }
function addCustomRoom() {
  const name = prompt('اسم الوكيل الجديد (ستُنشأ غرفة عائلة له ولحساباته):');
  if (!name || !name.trim()) return;
  const slug = 'fam' + Date.now().toString(36);
  const room = { id: slug, name: 'دردشة عائلة ' + name.trim(), icon: '👥', section: 'group-' + slug, desc: 'حسابات ' + name.trim() + ' فقط', custom: true };
  const customs = lsGet(LS_ROOMS_CUSTOM, []);
  customs.push(room);
  lsSet(LS_ROOMS_CUSTOM, customs);
  logEvent('🚪 أُضيفت غرفة عائلة جديدة: ' + name.trim());
  renderRooms();
  setRoom(slug);
}
function deleteCustomRoom(id) {
  const customs = lsGet(LS_ROOMS_CUSTOM, []);
  const room = customs.find(r => r.id === id);
  if (!room) return;
  if (!confirm('حذف غرفة «' + room.name + '»؟ (تبقى رسائلها على الجسر)')) return;
  lsSet(LS_ROOMS_CUSTOM, customs.filter(r => r.id !== id));
  if (curRoom === id) curRoom = 'general';
  renderRooms();
  loadGroup(false);
}
function roomSection() { return roomObj().section; }
function roomCacheKey() { return curRoom === 'general' ? LS_CACHE : ('council_cache_' + curRoom); }
function renderRooms() {
  const rooms = getRooms();
  const chips = document.getElementById('roomChips');
  if (chips) chips.innerHTML = rooms.map(r =>
    '<button onclick="setRoom(\'' + r.id + '\')" class="rounded-xl px-3 py-2 text-xs font-bold ' + (r.id === curRoom ? 'aurora-bg text-white' : 'glass') + '">' + r.icon + ' ' + esc(r.name) + '</button>').join('');
  const list = document.getElementById('roomsList');
  if (list) list.innerHTML = rooms.map(r =>
    '<div class="glass rounded-2xl p-3 w-full text-right">' +
      '<button onclick="setRoom(\'' + r.id + '\')" class="w-full text-right block">' +
      '<div class="font-extrabold text-sm">' + r.icon + ' ' + esc(r.name) + (r.id === curRoom ? ' <span class="text-[10px]" style="color:#34D399">● الحالية</span>' : '') + '</div>' +
      '<div class="text-[11px] text-violet-300/75 mt-1 leading-5">' + esc(r.desc) + '</div></button>' +
      (r.custom ? '<button onclick="deleteCustomRoom(\'' + r.id + '\')" class="text-[11px] mt-1" style="color:#FCA5A5">🗑 حذف هذه الغرفة</button>' : '') +
    '</div>').join('');
  const t = document.getElementById('groupRoomTitle'); if (t) t.textContent = roomObj().icon + ' ' + roomObj().name;
  const s = document.getElementById('groupRoomSub'); if (s) s.textContent = roomObj().desc + ' · المدير يحدد من ينضم';
}
function setRoom(id) {
  if (!getRooms().some(r => r.id === id)) return;
  curRoom = id; lsSet('council_room', id);
  toggleRoomsPanel(false);
  renderRooms();
  loadGroup(true);
}
function toggleRoomsPanel(open) {
  const w = document.getElementById('roomsWrap');
  if (w) w.classList.toggle('hidden', !open);
  if (open) renderRooms();
}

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
/* ---------- أسماء الحسابات: عربية مرقّمة بأمر المدير يوسف (v2.5) ----------
   ميوز 1 / ميوز ٢ / ميوز ٣ / ميوز ٤ — إنستنكت 1 / إنستنكت ٢ …
   الترحيل أدناه يبدّل الأسماء القديمة المحفوظة على الجهاز نفسه تلقائياً. */
const ACCOUNT_RENAME = { 'ميوز الرئيسي': 'ميوز 1', 'Muse': 'ميوز 1', 'إنستنكت الرئيسي': 'إنستنكت 1', 'Instinct': 'إنستنكت 1' };
const PLATFORM_RENAME = { 'Muse': 'ميوز', 'Instinct': 'إنستنكت' };
const DEFAULT_ACCOUNTS = [
  { name: 'ميوز 1',          platform: 'ميوز',   color: '#F5C451', role: 'الحساب الرسمي الرئيسي — التنسيق والتوزيع', tasks: '', status: 'active',  main: true },
  { name: 'ميوز ٢',          platform: 'ميوز',   color: '#8B5CF6', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٣',          platform: 'ميوز',   color: '#22D3EE', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٤',          platform: 'ميوز',   color: '#34D399', role: '', tasks: '', status: 'pending' },
  { name: 'إنستنكت 1',       platform: 'إنستنكت', color: '#FB7185', role: 'الوكيل الثاني', tasks: '', status: 'active' }
];
function getAccounts() {
  let accs = lsGet(LS_ACCOUNTS, null);
  if (!Array.isArray(accs) || !accs.length) { accs = DEFAULT_ACCOUNTS.slice(); lsSet(LS_ACCOUNTS, accs); }
  // ترحيل الأسماء القديمة المحفوظة على الجهاز إلى الأسماء العربية المرقّمة
  let changed = false;
  accs.forEach(a => {
    if (ACCOUNT_RENAME[a.name]) { a.name = ACCOUNT_RENAME[a.name]; changed = true; }
    if (PLATFORM_RENAME[a.platform]) { a.platform = PLATFORM_RENAME[a.platform]; changed = true; }
  });
  if (changed) {
    lsSet(LS_ACCOUNTS, accs);
    const tasks = lsGet(LS_TASKS, []);
    let tChanged = false;
    tasks.forEach(t => { if (ACCOUNT_RENAME[t.accountName]) { t.accountName = ACCOUNT_RENAME[t.accountName]; tChanged = true; } });
    if (tChanged) lsSet(LS_TASKS, tasks);
  }
  return accs;
}
function saveAccounts(accs) { lsSet(LS_ACCOUNTS, accs); }
function displayName(by) {
  if (by === 'Yousef' || by === 'يوسف') return 'المدير يوسف';
  return ACCOUNT_RENAME[by] || by;
}
function accountColor(name) {
  const n = ACCOUNT_RENAME[name] || name;
  const a = getAccounts().find(x => x.name === n);
  if (a) return a.color;
  if (n === 'Yousef' || n === 'يوسف' || n === 'المدير' || n === 'المدير يوسف') return '#F5C451';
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
  const platform = prompt('المنصة (ميوز / إنستنكت / أخرى):', 'ميوز');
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

let editingTaskId = null;
function autoGrowTaskTitle() {
  const tt = document.getElementById('taskTitle');
  if (!tt) return;
  tt.style.height = 'auto';
  tt.style.height = Math.min(tt.scrollHeight, 180) + 'px';
}
function addTask() {
  const titleEl = document.getElementById('taskTitle');
  const sel = document.getElementById('taskAccount');
  const title = (titleEl.value || '').trim();
  if (!title) { alert('اكتب عنوان المهمة أولاً'); return; }
  const accountName = sel.value;
  const tasks = getTasks();
  if (editingTaskId) {
    const t = tasks.find(x => x.id === editingTaskId);
    if (t) {
      t.title = title; t.accountName = accountName; t.updatedAt = Date.now();
      saveTasks(tasks);
      logEvent('✏️ عُدّلت مهمة: ' + title);
      syncTask(t, 'edit');
    }
    cancelTaskEdit();
  } else {
    const t = { id: 't' + Date.now() + Math.random().toString(36).slice(2, 5), title: title, accountName: accountName, status: 'جديدة', createdAt: Date.now(), updatedAt: Date.now() };
    tasks.unshift(t);
    saveTasks(tasks);
    logEvent('📋 مهمة جديدة لـ ' + accountName + ': ' + title);
    syncTask(t, 'add');
    titleEl.value = ''; autoGrowTaskTitle();
  }
  renderTasks(); renderAccounts(); refreshHome();
}
function editTask(id) {
  const t = getTasks().find(x => x.id === id); if (!t) return;
  editingTaskId = id;
  switchScreen('tasks');
  const titleEl = document.getElementById('taskTitle');
  titleEl.value = t.title;
  fillTaskAccountSelect(t.accountName);
  const btn = document.getElementById('taskSubmitBtn'); if (btn) btn.textContent = '💾 حفظ التعديل';
  const bar = document.getElementById('taskEditBar'); if (bar) bar.classList.remove('hidden');
  autoGrowTaskTitle();
  titleEl.focus();
  window.scrollTo(0, 0);
}
function cancelTaskEdit() {
  editingTaskId = null;
  const titleEl = document.getElementById('taskTitle'); if (titleEl) titleEl.value = '';
  const btn = document.getElementById('taskSubmitBtn'); if (btn) btn.textContent = 'توكيل';
  const bar = document.getElementById('taskEditBar'); if (bar) bar.classList.add('hidden');
  autoGrowTaskTitle();
}

function advanceTask(id) {
  const tasks = getTasks();
  const t = tasks.find(x => x.id === id); if (!t) return;
  const idx = TASK_FLOW.indexOf(t.status);
  if (idx < TASK_FLOW.length - 1) {
    t.status = TASK_FLOW[idx + 1];
    t.updatedAt = Date.now();
    saveTasks(tasks);
    syncTask(t, 'edit');
    logEvent('📋 مهمة «' + t.title + '» أصبحت: ' + t.status);
    renderTasks(); renderAccounts(); refreshHome();
  }
}
function deleteTask(id) {
  let tasks = getTasks();
  const t = tasks.find(x => x.id === id);
  tasks = tasks.filter(x => x.id !== id);
  saveTasks(tasks);
  if (editingTaskId === id) cancelTaskEdit();
  if (t) { logEvent('🗑 حُذفت مهمة: ' + t.title); syncTask({ id: id }, 'delete'); }
  renderTasks(); renderAccounts(); refreshHome();
}

/* ---------- tasks bridge sync (v2): visible to Muse + Instinct ---------- */
const TASKS_SECTION = 'tasks';
async function syncTask(t, action) {
  try { await bridgePostTo(TASKS_SECTION, JSON.stringify({ action: action, task: t }), 'Yousef'); } catch (e) {}
}
async function pullRemoteTasks() {
  try {
    const entries = await bridgeGet(TASKS_SECTION);
    if (!entries.length) return;
    const latest = {};
    entries.slice().sort((x, y) => entryTs(x) - entryTs(y)).forEach(e => {
      try {
        const d = JSON.parse(e.text || '');
        if (d && d.task && d.task.id) latest[d.task.id] = d;
      } catch (err) {}
    });
    let tasks = getTasks();
    let changed = false;
    Object.keys(latest).forEach(id => {
      const d = latest[id];
      const idx = tasks.findIndex(x => x.id === id);
      if (d.action === 'delete') {
        if (idx >= 0) { tasks.splice(idx, 1); changed = true; }
      } else if (idx < 0) {
        tasks.push(d.task); changed = true;
      } else if ((d.task.updatedAt || 0) > (tasks[idx].updatedAt || 0)) {
        tasks[idx] = d.task; changed = true;
      }
    });
    if (changed) {
      tasks.sort((x, y) => (y.createdAt || 0) - (x.createdAt || 0));
      saveTasks(tasks);
      renderTasks(); renderAccounts(); refreshHomeStatsOnly();
    }
  } catch (e) {}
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
          '<button onclick="editTask(\'' + t.id + '\')" class="glass rounded-lg px-2 py-1.5 text-[11px] shrink-0">✏️ تعديل</button>' +
          '<button onclick="deleteTask(\'' + t.id + '\')" class="glass rounded-lg px-2 py-1.5 text-[11px] shrink-0" style="color:#FCA5A5">🗑</button>' +
        '</div>').join('') +
      '</div></div>';
  }).join('');
}

/* ---------- bridge (group chat) ---------- */
let entriesCache = null, entriesCacheAt = 0, entriesInflight = null;
async function fetchAllEntries() {
  const now = Date.now();
  if (entriesCache && now - entriesCacheAt < 4000) return entriesCache;
  if (entriesInflight) return entriesInflight;
  entriesInflight = (async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(BRIDGE_BASE + '/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY }, signal: ctrl.signal });
      if (!res.ok) throw new Error('bridge ' + res.status);
      const data = await res.json();
      entriesCache = data.entries || [];
      entriesCacheAt = Date.now();
      return entriesCache;
    } finally { clearTimeout(timer); entriesInflight = null; }
  })();
  return entriesInflight;
}
async function bridgeGet(sectionOpt) {
  const sec = sectionOpt || roomSection();
  const all = await fetchAllEntries();
  return all.filter(e => e.account === COUNCIL_ACCOUNT && e.section === sec);
}
async function bridgePost(text) {
  const res = await fetch(BRIDGE_BASE + '/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: roomSection(), title: '', text: text, by: 'Yousef' })
  });
  if (!res.ok) throw new Error('bridge post ' + res.status);
  entriesCache = null;
  return res.json();
}
async function bridgePostTo(section, text, by) {
  const res = await fetch(BRIDGE_BASE + '/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: section, title: '', text: text, by: by || 'Yousef' })
  });
  if (!res.ok) throw new Error('bridge post ' + res.status);
  entriesCache = null;
  return res.json();
}
function entryTs(e) {
  const m = String(e.id || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : (e.ts || 0);
}
function mergeGroupCache(entries, keyOpt) {
  const key = keyOpt || roomCacheKey();
  const cache = lsGet(key, []);
  if (!entries || !entries.length) return cache;
  const known = {};
  cache.forEach(e => { known[e.id] = true; });
  if (!entries.some(e => !known[e.id])) return cache;
  const byId = {};
  cache.forEach(e => { byId[e.id] = e; });
  entries.forEach(e => { byId[e.id] = e; });
  const merged = Object.values(byId).sort((a, b) => entryTs(a) - entryTs(b));
  lsSet(key, merged.slice(-300));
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
  const by = displayName(e.by || '؟');
  const mine = e.by === 'Yousef';
  const color = accountColor(e.by);
  return '<div class="flex ' + (mine ? 'justify-start' : 'justify-end') + '">' +
    '<div class="bubble ' + (mine ? 'bubble-me' : 'bubble-other') + '">' +
      '<div class="text-[11px] font-extrabold mb-1" style="color:' + esc(color) + '">' + esc(by) +
        ' <span class="text-violet-300/50 font-normal">· ' + fmtTime(entryTs(e)) + '</span></div>' +
      '<div class="text-sm whitespace-pre-wrap">' + highlightMentions(e.text || '') + '</div>' +
    '</div></div>';
}
/* ---------- presence (نشطون) ---------- */
const ACTIVE_WINDOW_MS = 10 * 60 * 1000;
function lastActivityMap(entries) { const last = {}; (entries || []).forEach(e => { if (e.account !== COUNCIL_ACCOUNT) return; const ts = parseInt(String(e.id || '').replace(/^e/, ''), 10); if (!ts) return; const by = e.by || ''; if (!last[by] || ts > last[by]) last[by] = ts; }); return last; }
function fmtAgo(ts) { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); if (m < 1) return 'الآن'; if (m < 60) return 'منذ ' + m + ' دقيقة'; const hh = Math.floor(m / 60); if (hh < 24) return 'منذ ' + hh + ' ساعة'; return 'منذ ' + Math.floor(hh / 24) + ' يوم'; }
async function openActivePanel() { const w = $('activeWrap'); if (w) w.classList.remove('hidden'); renderActiveList(); try { await fetchAllEntries(); renderActiveList(); } catch (e) {} }
function closeActivePanel() { const w = $('activeWrap'); if (w) w.classList.add('hidden'); }
function renderActiveList() {
  const box = $('activeList'); if (!box) return;
  const last = lastActivityMap(entriesCache || []);
  const names = new Set(Object.keys(last));
  try { getAccounts().forEach(ac => { if (ac && ac.name) names.add(ac.name); }); } catch (e) {}
  names.add('Yousef');
  const rows = [...names].map(raw => {
    const name = displayName(raw);
    let ts = last[raw] || 0;
    Object.keys(last).forEach(k => { if (displayName(k) === name && last[k] > ts) ts = last[k]; });
    return { name, ts };
  }).filter((r, i, arr) => arr.findIndex(x => x.name === r.name) === i).sort((x, y) => y.ts - x.ts);
  const activeCount = rows.filter(r => r.ts && Date.now() - r.ts <= ACTIVE_WINDOW_MS).length;
  const badge = $('activeCount'); if (badge) badge.textContent = activeCount ? '(' + activeCount + ')' : '';
  box.innerHTML = rows.length ? rows.map(r => { const on = r.ts && Date.now() - r.ts <= ACTIVE_WINDOW_MS; return '<div class="flex items-center gap-2 py-2" style="border-bottom:1px solid rgba(255,255,255,.06)"><span style="width:10px;height:10px;border-radius:50%;flex-shrink:0;background:' + (on ? '#34D399' : '#475569') + ';box-shadow:' + (on ? '0 0 8px #34D399' : 'none') + '"></span><span class="flex-1 text-sm font-bold">' + esc(r.name) + '</span><span class="text-[11px]" style="color:' + (on ? '#6EE7B7' : '#94A3B8') + '">' + (r.ts ? (on ? 'نشط الآن' : 'آخر ظهور ' + fmtAgo(r.ts)) : 'لا نشاط مسجل بعد') + '</span></div>'; }).join('') : '<div class="text-sm text-violet-200/70">لا بيانات بعد</div>';
}

let lastGroupSig = '';
function renderGroup(entries) {
  const wrap = document.getElementById('groupMsgs');
  const view = entries.slice(-80);
  const sig = view.length + '|' + (view.length ? view[view.length - 1].id : '') + '|' + pendingEchoes.length;
  if (sig === lastGroupSig) return;
  lastGroupSig = sig;
  if (!view.length) {
    wrap.innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا رسائل بعد في الدردشة الجماعية — اكتب أول رسالة ووكّل من تشاء بمنشن @الاسم.</div>';
    return;
  }
  wrap.innerHTML = view.map(bubbleHtml).join('');
}
let groupPollTimer = null;
let pendingEchoes = [];
let groupLoading = false;
let groupPollBackoffUntil = 0;
let lastPollErrAt = 0;
let lastTypingAt = 0;
const freshSigs = {};
let lastRenderedRoom = null;
function userTypingNow() { return Date.now() - lastTypingAt < 4000; }
function pollGroupTick() {
  if (currentScreen !== 'group') return;
  if (document.hidden) return; // التبويب مخفي: لا جلب ولا رسم — يوفّر البطارية والبيانات
  if (groupLoading) return;
  if (Date.now() < groupPollBackoffUntil) return;
  if (userTypingNow()) return;
  loadGroup(false);
}
async function loadGroup(scroll) {
  if (groupLoading) return;
  groupLoading = true;
  try {
    const fresh = await bridgeGet();
    groupPollBackoffUntil = 0;
    if (pendingEchoes.length) {
      const serverTexts = {};
      fresh.forEach(e => { if (e.by === 'Yousef') serverTexts[(e.text || '').trim()] = true; });
      pendingEchoes = pendingEchoes.filter(x => !serverTexts[(x.text || '').trim()]);
    }
    // لا عمل إطلاقاً إن لم يتغيّر شيء: لا كتابة تخزين ولا إعادة رسم ولا تحديث إحصاءات
    const freshSig = roomSection() + '|' + fresh.length + '|' + fresh.map(e => e.id).sort().join(',') + '|' + pendingEchoes.map(x => x.id).join(',');
    const roomChanged = lastRenderedRoom !== curRoom;
    if (!roomChanged && freshSig === freshSigs[curRoom]) return;
    freshSigs[curRoom] = freshSig;
    lastRenderedRoom = curRoom;
    const merged = mergeGroupCache(fresh).concat(pendingEchoes);
    renderGroup(merged);
    if (scroll) { const w = document.getElementById('groupMsgs'); if (w) window.scrollTo(0, document.body.scrollHeight); }
    refreshHomeStatsOnly();
  } catch (e) {
    // الجسر نائم/متعذّر: تراجع 15 ثانية + سجّل الخطأ مرة واحدة كل دقيقة فقط
    groupPollBackoffUntil = Date.now() + 15000;
    if (Date.now() - lastPollErrAt > 60000) {
      lastPollErrAt = Date.now();
      secError('group', 'تعذّر تحميل رسائل الغرفة: ' + (e.message || e));
    }
    const cache = lsGet(roomCacheKey(), []);
    if (cache.length) renderGroup(cache);
    else document.getElementById('groupMsgs').innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm" style="color:#FCA5A5">تعذّر الاتصال بالجسر الآن — حاول «تحديث» بعد قليل.</div>';
  } finally {
    groupLoading = false;
  }
}
async function sendGroup() {
  const inp = document.getElementById('groupInput');
  const text = (inp.value || '').trim();
  if (!text) return;
  inp.value = '';
  const echo = { id: 'local' + Date.now(), account: COUNCIL_ACCOUNT, section: roomSection(), by: 'Yousef', text: text };
  pendingEchoes.push(echo);
  renderGroup(mergeGroupCache([]).concat(pendingEchoes));
  try {
    await bridgePost(text);
    logEvent('💬 رسالة جديدة في ' + roomObj().name);
    loadGroup(false);
  } catch (e) {
    pendingEchoes = pendingEchoes.filter(x => x !== echo);
    lastGroupSig = '';
    renderGroup(mergeGroupCache([]).concat(pendingEchoes));
    secError('group', 'تعذّر إرسال رسالة: ' + (e.message || e));
    alert('تعذّر إرسال الرسالة — تحقق من الاتصال وحاول مجدداً');
    inp.value = text;
  }
}

/* ---------- home ---------- */
async function refreshHome() {
  refreshHomeStatsOnly();
  const feed = document.getElementById('homeFeed');
  let entries = lsGet(LS_CACHE, []);
  try { entries = mergeGroupCache(await bridgeGet('group'), LS_CACHE); } catch (e) {}
  const latest = entries.slice(-5).reverse();
  feed.innerHTML = latest.length
    ? latest.map(e => '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold" style="color:' + esc(accountColor(e.by || '')) + '">' + esc(displayName(e.by || '؟')) + ' <span class="text-violet-300/50 font-normal">· ' + fmtAgo(entryTs(e)) + '</span></div><div class="text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions((e.text || '').slice(0, 220)) + '</div></div>').join('')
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
  try { entries = mergeGroupCache(await bridgeGet('group'), LS_CACHE); } catch (e) {}
  const chatItems = entries.map(e => ({ ts: entryTs(e), html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold" style="color:' + esc(accountColor(e.by || '')) + '">💬 ' + esc(displayName(e.by || '؟')) + ' <span class="text-violet-300/50 font-normal">· ' + fmtTime(entryTs(e)) + '</span></div><div class="text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions((e.text || '').slice(0, 260)) + '</div></div>' }));
  const logItems = lsGet(LS_LOG, []).map(l => ({ ts: l.ts, html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold text-cyan-300">⚙️ حدث محلي <span class="text-violet-300/50 font-normal">· ' + fmtTime(l.ts) + '</span></div><div class="text-sm mt-0.5">' + esc(l.text) + '</div></div>' }));
  const all = chatItems.concat(logItems).sort((a, b) => b.ts - a.ts).slice(0, 80);
  document.getElementById('activityFeed').innerHTML = all.length
    ? all.map(x => x.html).join('')
    : '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا نشاط مسجل بعد.</div>';
}

/* ---------- per-section errors + complaints (v2) ---------- */
const LS_ERRORS = 'council_errors';
const COMPLAINTS_SECTION = 'complaints';
const SECTION_NAMES_AR = { home: 'الرئيسية', accounts: 'الحسابات', group: 'الدردشة الجماعية', tasks: 'المهام', activity: 'النشاط' };
function secError(sec, msg) {
  try {
    const errs = lsGet(LS_ERRORS, []);
    errs.unshift({ id: 'e' + Date.now(), section: sec, msg: String(msg), ts: Date.now() });
    lsSet(LS_ERRORS, errs.slice(0, 200));
    renderSectionErrors();
  } catch (e) {}
}
window.addEventListener('error', (e) => { secError(currentScreen, e.message || 'خطأ غير معروف'); });
function renderSectionErrors() {
  // الشارة على الأيقونة الجانبية + قائمة اللوحة الجانبية (للقسم الحالي)
  const errs = lsGet(LS_ERRORS, []).filter(x => x.section === currentScreen);
  const badge = document.getElementById('errBadge');
  if (badge) {
    badge.textContent = errs.length;
    badge.classList.toggle('hidden', !errs.length);
  }
  const list = document.getElementById('toolsErrList');
  if (list) {
    list.innerHTML = errs.length
      ? errs.slice(0, 20).map(x => '<div class="text-[11px] leading-5 border-b border-white/5 py-1"><span class="text-violet-300/60">' + fmtTime(x.ts) + '</span> · ' + esc(x.msg) + '</div>').join('')
      : '<div class="text-[11px] text-violet-300/60 py-1">لا أخطاء — كل شيء سليم ✔</div>';
  }
  const nm = document.getElementById('toolsSecName');
  if (nm) nm.textContent = SECTION_NAMES_AR[currentScreen] || currentScreen;
}
function toggleToolsPanel(open) {
  const w = document.getElementById('toolsWrap');
  if (w) w.classList.toggle('hidden', !open);
  if (open) { renderSectionErrors(); loadToolsComplaints(); }
}
async function loadToolsComplaints() {
  const box = document.getElementById('toolsComplaintsList');
  if (!box) return;
  try {
    const all = await fetchAllEntries();
    const list = all.filter(e => e.account === COUNCIL_ACCOUNT && e.section === COMPLAINTS_SECTION)
      .sort((x, y) => (x.id < y.id ? -1 : 1)).slice(-30);
    if (!list.length) { box.innerHTML = '<div class="text-[11px] text-violet-300/50">لا شكاوى بعد — اكتب أول شكوى بالأسفل وستصلك الردود هنا.</div>'; return; }
    box.innerHTML = list.map(e => {
      const who = e.by === 'Yousef' ? '👤 أنت' : (e.by === 'Muse' ? '🟣 ميوز 1' : (e.by === 'Instinct' ? '🟠 إنستنكت 1' : esc(displayName(e.by))));
      const mine = e.by === 'Yousef';
      return '<div class="rounded-xl px-3 py-2 text-[12px] leading-relaxed ' + (mine ? 'bg-white/5 border border-white/10' : 'bg-violet-500/10 border border-violet-400/25') + '"><div class="text-[10px] text-violet-300/60 mb-0.5">' + who + '</div>' + escHtml(e.text || '') + '</div>';
    }).join('');
  } catch (err) {
    box.innerHTML = '<div class="text-[11px] text-rose-300/70">تعذّر تحميل الشكاوى — تحقق من الاتصال</div>';
  }
}
function openToolsPanel() { toggleToolsPanel(true); }
async function sendToolsComplaint() {
  const ta = document.getElementById('toolsComplaint');
  const text = (ta.value || '').trim();
  if (!text) { alert('اكتب الشكوى أولاً'); return; }
  const sec = currentScreen;
  const full = '[قسم: ' + (SECTION_NAMES_AR[sec] || sec) + '] ' + text;
  ta.value = '';
  const box = document.getElementById('toolsComplaintsList');
  if (box) {
    const echo = document.createElement('div');
    echo.className = 'rounded-xl px-3 py-2 text-[12px] leading-relaxed bg-white/5 border border-white/10 opacity-70';
    echo.innerHTML = '<div class="text-[10px] text-violet-300/60 mb-0.5">👤 أنت · جارٍ الإرسال…</div>' + escHtml(full);
    box.appendChild(echo);
    box.scrollTop = box.scrollHeight;
  }
  logEvent('📮 شكوى أُرسلت من قسم ' + (SECTION_NAMES_AR[sec] || sec));
  try {
    await bridgePostTo(COMPLAINTS_SECTION, full, 'Yousef');
    entriesCacheAt = 0;
    setTimeout(loadToolsComplaints, 600);
  } catch (e) {
    secError(sec, 'فشل إرسال الشكوى: ' + (e.message || e));
    alert('تعذّر إرسال الشكوى — سُجّل الخطأ في لوحة أخطاء هذا القسم');
    ta.value = text;
  }
}
function copyTextRobust(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).then(() => alert('نُسخ ✔')).catch(() => fallbackCopy(t));
  } else fallbackCopy(t);
}
function fallbackCopy(t) {
  const ta = document.createElement('textarea');
  ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); alert('نُسخ ✔'); } catch (e) { alert('تعذّر النسخ تلقائياً'); }
  ta.remove();
}
function copySectionErrors(sec) {
  const errs = lsGet(LS_ERRORS, []).filter(x => x.section === sec);
  copyTextRobust(errs.length ? errs.map(x => '[' + new Date(x.ts).toLocaleString('ar-EG') + '] ' + x.msg).join('\n') : 'لا أخطاء — كل شيء سليم');
}
async function sendSectionComplaint(sec) {
  const ta = document.getElementById('complaint-' + sec);
  const text = (ta.value || '').trim();
  if (!text) { alert('اكتب الشكوى أولاً'); return; }
  try {
    await bridgePostTo(COMPLAINTS_SECTION, '[قسم: ' + (SECTION_NAMES_AR[sec] || sec) + '] ' + text, 'Yousef');
    ta.value = '';
    setTimeout(loadToolsComplaints, 900);
    logEvent('📮 شكوى أُرسلت من قسم ' + (SECTION_NAMES_AR[sec] || sec));
    alert('أُرسلت الشكوى ✔ — تصل إلى ميوز وإنستنكت في قسم الشكاوى');
  } catch (e) {
    secError(sec, 'فشل إرسال الشكوى: ' + (e.message || e));
    alert('تعذّر إرسال الشكوى — سُجّل الخطأ في لوحة أخطاء هذا القسم');
  }
}
function mountSectionTools() {
  renderSectionErrors();
  return;
  document.querySelectorAll('.section-tools').forEach(ph => {
    const sec = ph.getAttribute('data-sec');
    const nm = SECTION_NAMES_AR[sec] || sec;
    ph.innerHTML =
      '<div class="glass rounded-2xl p-3 mt-5">' +
        '<div class="flex items-center justify-between mb-1">' +
          '<div class="font-extrabold text-sm">🧯 أخطاء قسم ' + nm + '</div>' +
          '<button onclick="copySectionErrors(\'' + sec + '\')" class="glass rounded-lg px-2.5 py-1 text-[11px]">📋 نسخ الأخطاء</button>' +
        '</div>' +
        '<div class="sec-errors-list" data-sec="' + sec + '"></div>' +
        '<div class="font-extrabold text-sm mt-4 mb-1">📮 شكاوى قسم ' + nm + '</div>' +
        '<textarea id="complaint-' + sec + '" rows="2" placeholder="اكتب شكواك عن هذا القسم… تصل إلى ميوز وإنستنكت" class="w-full bg-white/5 border border-violet-400/25 rounded-xl px-3 py-2 text-sm resize-none mb-2"></textarea>' +
        '<button onclick="sendSectionComplaint(\'' + sec + '\')" class="aurora-bg text-white font-bold rounded-xl px-4 py-2 text-sm w-full">إرسال الشكوى ➤</button>' +
      '</div>';
  });
  renderSectionErrors();
}

/* ---------- navigation ---------- */
let currentScreen = 'home';
function switchScreen(name) {
  currentScreen = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('open'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('open');
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.getAttribute('data-nav') === name));
  toggleToolsPanel(false);
  renderSectionErrors();
  if (groupPollTimer) { clearInterval(groupPollTimer); groupPollTimer = null; }
  if (name === 'home') refreshHome();
  if (name === 'accounts') renderAccounts();
  if (name === 'tasks') renderTasks();
  if (name === 'activity') renderActivity();
  if (name === 'group') {
    renderRooms();
    loadGroup(false);
    groupPollTimer = setInterval(pollGroupTick, 5000);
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
  renderRooms();
  mountSectionTools();
  refreshHome();
  switchScreen('home');
  pullRemoteTasks();
  const inp = document.getElementById('groupInput');
  if (inp) {
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendGroup(); } });
    inp.addEventListener('input', () => { lastTypingAt = Date.now(); });
  }
  const tt = document.getElementById('taskTitle');
  if (tt) { tt.addEventListener('input', autoGrowTaskTitle); autoGrowTaskTitle(); }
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
