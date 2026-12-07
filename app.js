/* ============================================================
   الحسابات المتعددة - مجلس الوكلاء — الإصدار 2.21
   Multi-account council: accounts, group chat (bridge), tasks, activity.
   v2.8 (إصلاح التعليق والبطء — بنمط مركز القيادة): طبقة بيانات واحدة
   بحلقة رئيسة موحّدة كل ٥ ثوانٍ، معالجة تزايدية بعلامة مائية (لا يُلمس
   إلا الجديد)، رسم تزايدي للرسائل (إلحاق الجديد فقط)، تخطّي بالبصمة
   لكل القوائم، إرسال متفائل بلا إعادة تنزيل فورية، مهلة جلب ١٢ ثانية
   بدل ٤٥، وتبديل تلقائي لقاعدة الجسر عند فشل الشبكة (workers.dev ثم
   وسيط Vercel) مع تذكّر القاعدة العاملة وإعادة تجربة الأساسية عند
   العودة للتطبيق. وإصلاح $ وescHtml غير المعرّفتين (لوحة «نشطون»
   والشكاوى كانتا تتعطلان بصمت).
   v2.9: عزل جذري لسجل كل غرفة (تصفية بالقسم عند كل قراءة/رسم +
   تطهير الكاش المسموم عند الإقلاع + طلاء فوري عند التبديل)، وإلغاء
   Tailwind CDN والتمويه الخلفي، وجلب الجسر عند الحاجة فقط مع
   تخطي تحليل الحمولة الثابتة.
   v2.10: إصلاح قائمة «نشطون» — مهلة لكل محاولة نقل على حدة (كانت
   إشارة إلغاء واحدة مشتركة تقتل الانتقال للوسيط عند تعليق
   workers.dev)، وطلاء فوري لخمسة صفوف ثابتة من آخر بيانات محفوظة
   مع حالة تحميل/خطأ صادقة، ونشاط من غرف المجلس ونبضات مراسلة
   الوكلاء.
   v2.11: زر رجوع الجوال داخل القسم فقط — يغلق اللوحات/يرجع خطوة
   داخل القسم، وعند الجذر يعرض تأكيد الخروج (نعم/لا).
   v2.12: إعدادات لكل رسالة دردشة (زر ⋯ على الفقاعة: رد، إعادة
   توجيه لغرفة أخرى، نسخ، مشاركة، تثبيت، تعديل وإعادة إرسال لرسائل
   المدير، إخفاء من الجهاز) + زر شكاوى صغير ظاهر في كل قسم يفتح
   لوحة أخطاء/شكاوى ذلك القسم بعينه.
   v2.13: إصلاح تعليق مربع النص وتأخره (شكوى المدير): الرسائل
   الطويلة جداً (أجزاء ملفات بعشرات آلاف الأحرف) تُطوى افتراضياً
   في الفقاعة مع زر عرض كامل عند الطلب بدل رسمها كلها في الصفحة،
   والحلقة الرئيسة تؤجّل الجلب/الرسم أثناء الكتابة النشطة، وبصمة
   الحمولة تُحسب من عيّنات لا من كل بايت، ومربع النص يتمدد مع
   الكتابة بخط ١٦px، وذاكرة للمثبتة/المخفية بدل تحليل localStorage
   لكل فقاعة، وشريط المثبتة لا يُعاد طلاؤه بلا تغيير.
   v2.14: ما زال التعليق عند النقر على مربع الإدخال (شكوى المدير
   الثانية): النقر نفسه صار يجمّد أي جلب/تحليل ٥ ثوانٍ (لا الكتابة
   فقط)، وتمدد المربع بلا قراءة scrollHeight (كانت تجبر إعادة تخطيط
   الصفحة الضخمة مع كل حرف)، ومعاينة الرسائل الطويلة ٣٢٠ حرفاً
   وآخر ٤٠ فقاعة فقط، وكاش الغرفة يُخزَّن مختصراً (لا نصوص ملفات
   بعشرات آلاف الأحرف تُحلَّل وتُسلسَل في localStorage كل جلب).
   v2.15: أيقونة خاصة لكل وكيل بأمر المدير يوسف — ميوز 1 بشعار
   موقع ميوز الأصلي الملوّن، وميوز ٢ بنفس الشعار بلون برتقالي
   واضح مختلف (وميوز ٣/٤ بلونيهما)، وإنستنكت بأيقونة موقعه
   (الشخصية العصوية)، والمدير بتاج ذهبي وجروك بعلامته. تظهر
   الأيقونة في بطاقات الحسابات والقائمة الجانبية ولوحة «نشطون»
   وبجانب اسم مرسل كل رسالة وشكوى ومهمة. وفي القائمة الجانبية
   إعدادات أيقونات: كل حساب يختار لون أيقونته بنفسه من لوحة
   ألوان أو يعيدها للافتراضي، ويُحفظ اختياره على الجهاز.
   v2.16: إصلاح تنسيق نص الفقاعات (لقطة المدير): الفقاعة ونصها
   dir=rtl مع unicode-bidi: plaintext ومحاذاة يمين وارتفاع سطر
   مريح، والمقاطع اللاتينية (group-muse، روابط، أسماء أقسام)
   تُعزل داخل <bdi> فلا تعيد ترتيب الجملة العربية حولها.
   v2.18: أزرار إجراءات أسفل كل فقاعة رسالة (بأمر المدير، مثل
   أزرار رسائل مركز القيادة): رد، إعادة توجيه، نسخ، مشاركة،
   تثبيت، إخفاء (+تعديل لرسائل المدير) — نفس معالجات قائمة ⋯.
   v2.19: إعادة التوجيه بنمط واتساب (أمر المدير): منتقي وجهة —
   غرفة داخل الدردشة أو «خارج الدردشة» مشاركة/نسخ — والرسالة
   المُعاد توجيهها لا تظهر أبداً في مربع النص ولا تمسّ مسودته.
   v2.20: إشعارات FCM الفورية (بنمط مركز القيادة 1.1.46): تسجيل
   رمز جهاز المدير في خادم studio-fcm من زر «🔔 تفعيل الإشعارات»
   في القائمة الجانبية، ليصله إشعار FCM فوري حتى والتطبيق مغلق.
   مكتبتا Firebase تُحمَّلان كسولاً عند الحاجة فقط، وعامل خدمة
   FCM مستقل بنطاقه الخاص بجانب sw.js دون تعارض.
   v2.21: إصلاح جذري لاتجاه النص (لقطة المدير — أسماء مثل «ميوز 1»
   و«ميوز ٢» والأوقات كانت تنقلب داخل الفقاعات رغم إصلاح v2.16).
   الأسباب: (١) unicode-bidi: plaintext على حاوية الفقاعة نفسها
   فتسرّب اتجاه أول حرف قوي من متن الرسالة إلى الترويسة والأزرار،
   (٢) isolateLatin كانت تفتّت كل مقطع أبجدي/رقمي وحده وتفرض
   عليه direction:ltr فتنفصل الأرقام عن أسمائها العربية، ولا
   تلمس الأرقام العربية المشرقية أصلاً، (٣) الاسم والوقت في
   الترويسة نص واحد بلا عزل فيعيد أحدهما ترتيب الآخر،
   (٤) direction:rtl في CSS كانت تلغي دلالة dir=auto.
   الإصلاح: الحاوية isolate فقط، ومتن الفقاعة dir=auto +
   plaintext + text-align:start، والاسم والوقت وحدتا <bdi>
   منفصلتان في كل مكان (فقاعة، رئيسية، نشاط، مهام، مثبتة،
   معاينة، شكاوى)، و isolateLatin بتمريرة واحدة: عبارة لاتينية
   كاملة وحدةً واحدة، و«كلمة عربية + رقم» وحدة <bdi> واحدة
   باتجاه تلقائي (بلا فرض LTR)، وحماية للوسوم والكيانات.
   ============================================================ */

const BRIDGE_BASE = 'https://studio-bridge.jalyazidiie.workers.dev';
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
  paintCurrentRoomFromCache();
  loadGroup(false);
}
function roomSection() { return roomObj().section; }
function cacheKeyForRoom(room) { return room.id === 'general' ? LS_CACHE : ('council_cache_' + room.id); }
function roomCacheKey() { return cacheKeyForRoom(roomObj()); }
/* v2.9 — عزل سجل الغرف جذرياً: لا يُقرأ ولا يُرسم أي إدخال إلا إذا
   كان قسمه مطابقاً لقسم الغرفة صاحبة الكاش/الشاشة. هذا يبطل أثر أي
   كاش قديم مسموم بسجل غرفة أخرى في الغرف الثلاث كلها. */
function expectedSectionForCacheKey(key) {
  if (key === LS_CACHE) return 'group';
  const id = String(key).slice('council_cache_'.length);
  const room = getRooms().find(r => r.id === id);
  if (room) return room.section;
  if (id === 'general') return 'group';
  if (id === 'muse') return 'group-muse';
  if (id === 'instinct') return 'group-instinct';
  return 'group-' + id;
}
function filterEntriesForSection(entries, section) {
  return (Array.isArray(entries) ? entries : []).filter(e => e && e.section === section);
}
function roomCacheEntries(room) {
  const r = room || roomObj();
  return filterEntriesForSection(lsGet(cacheKeyForRoom(r), []), r.section);
}
function slimCacheEntry(e) {
  const t = String((e && e.text) || '');
  if (t.length <= 1500) return e;
  return Object.assign({}, e, { text: t.slice(0, 1500) + '…' });
}
function purgeRoomCaches() {
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k === LS_CACHE || (k && k.indexOf('council_cache_') === 0)) keys.push(k);
    }
    keys.forEach(k => {
      const raw = lsGet(k, []);
      const clean = filterEntriesForSection(raw, expectedSectionForCacheKey(k)).slice(-80).map(slimCacheEntry);
      // v2.14: اختصر أي كاش قديم ضخم مرة واحدة عند الإقلاع
      if (!Array.isArray(raw) || JSON.stringify(clean).length !== JSON.stringify(raw).length) lsSet(k, clean);
    });
  } catch (e) {}
}
function currentPendingEchoes() { return filterEntriesForSection(pendingEchoes, roomSection()); }
function paintCurrentRoomFromCache() {
  delete freshSigs[curRoom]; // أجبر معالجة البيانات الطازجة بعد الطلاء المؤقت من الكاش
  renderGroup(roomCacheEntries().concat(currentPendingEchoes()));
}
let lastRoomsSig = '';
function renderRooms() {
  const rooms = getRooms();
  // v2.8: تخطّي بالبصمة
  const sig = rooms.map(r => r.id).join(',') + '|' + curRoom;
  if (sig === lastRoomsSig) return;
  lastRoomsSig = sig;
  const chips = document.getElementById('roomChips');
  if (chips) chips.innerHTML = rooms.map(r =>
    '<button onclick="setRoom(\'' + r.id + '\')" class="rounded-md px-1.5 py-0.5 text-[9.5px] font-bold flex items-center gap-0.5 ' + (r.id === curRoom ? 'aurora-bg text-white' : 'glass') + '">' + roomIconHtml(r, 12) + esc(r.name) + '</button>').join('');
  const list = document.getElementById('roomsList');
  if (list) list.innerHTML = rooms.map(r =>
    '<div class="glass rounded-2xl p-3 w-full text-right">' +
      '<button onclick="setRoom(\'' + r.id + '\')" class="w-full text-right block">' +
      '<div class="font-extrabold text-sm flex items-center gap-1.5">' + roomIconHtml(r, 22) + esc(r.name) + (r.id === curRoom ? ' <span class="text-[10px]" style="color:#34D399">● الحالية</span>' : '') + '</div>' +
      '<div class="text-[11px] text-violet-300/75 mt-1 leading-5">' + esc(r.desc) + '</div></button>' +
      (r.custom ? '<button onclick="deleteCustomRoom(\'' + r.id + '\')" class="text-[11px] mt-1" style="color:#FCA5A5">🗑 حذف هذه الغرفة</button>' : '') +
    '</div>').join('');
  const t = document.getElementById('groupRoomTitle'); if (t) t.innerHTML = '<span class="flex items-center gap-1.5">' + roomIconHtml(roomObj(), 16) + '<bdi class="bidi-isolate">' + esc(roomObj().name) + '</bdi></span>';
  const s = document.getElementById('groupRoomSub'); if (s) s.textContent = roomObj().desc + ' · المدير يحدد من ينضم';
}
let roomBackStack = curRoom !== 'general' ? ['general'] : [];
function setRoom(id, fromPhoneBack) {
  if (!getRooms().some(r => r.id === id)) return;
  if (!fromPhoneBack && id !== curRoom) roomBackStack.push(curRoom);
  curRoom = id; lsSet('council_room', id);
  toggleRoomsPanel(false);
  renderRooms();
  paintCurrentRoomFromCache(); // v2.9: استبدال فوري — لا تبقى فقاعات الغرفة السابقة ولو إطاراً واحداً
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
/* v2.8: هاتان الدالتان كانتا مستخدمتين (لوحة «نشطون» + الشكاوى) دون
   تعريف — فكان النقر على «نشطون» يرمي ReferenceError ولا تفتح اللوحة،
   وقائمة الشكاوى تسقط دائماً في فرع «تعذّر التحميل». عُرّفتا الآن. */
function $(id) { return document.getElementById(id); }
function escHtml(s) { return esc(s); }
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
/* ---------- أسماء الحسابات: عربية مرقّمة بأمر المدير يوسف (v2.6) ----------
   ميوز 1 / ميوز ٢ / ميوز ٣ / ميوز ٤ — إنستنكت 1 / إنستنكت ٢ …
   الترحيل أدناه يبدّل الأسماء القديمة المحفوظة على الجهاز نفسه تلقائياً. */
const ACCOUNT_RENAME = { 'ميوز الرئيسي': 'ميوز 1', 'Muse': 'ميوز 1', 'إنستنكت الرئيسي': 'إنستنكت 1', 'Instinct': 'إنستنكت 1' };
const PLATFORM_RENAME = { 'Muse': 'ميوز', 'Instinct': 'إنستنكت' };
const DEFAULT_ACCOUNTS = [
  { name: 'ميوز 1',          platform: 'ميوز',   icon: 'muse',     color: '#F5C451', role: 'الحساب الرسمي الرئيسي — التنسيق والتوزيع', tasks: '', status: 'active',  main: true },
  { name: 'ميوز ٢',          platform: 'ميوز',   icon: 'muse',     color: '#FF7A00', iconColor: '#FF7A00', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٣',          platform: 'ميوز',   icon: 'muse',     color: '#22D3EE', iconColor: '#22D3EE', role: '', tasks: '', status: 'pending' },
  { name: 'ميوز ٤',          platform: 'ميوز',   icon: 'muse',     color: '#34D399', iconColor: '#34D399', role: '', tasks: '', status: 'pending' },
  { name: 'إنستنكت 1',       platform: 'إنستنكت', icon: 'instinct', color: '#FB7185', iconColor: '#FB7185', role: 'الوكيل الثاني', tasks: '', status: 'active' }
];
/* ---------- أيقونة خاصة لكل وكيل (v2.15 — أمر المدير يوسف) ----------
   ميوز 1: شعار موقع ميوز نفسه بألوانه الأصلية (وردة الشرارة
   متعددة الألوان). ميوز ٢: الشعار نفسه بلون واحد واضح مختلف
   (برتقالي)، وكذلك ميوز ٣ سماوي وميوز ٤ أخضر. إنستنكت: أيقونة
   موقعه — الشخصية العصوية. المدير يوسف: تاج ذهبي. جروك: علامته.
   وكل حساب يضبط لون أيقونته بنفسه من إعدادات القائمة الجانبية. */
const AGENT_ALIASES = { 'Muse': 'ميوز 1', 'ميوز': 'ميوز 1', 'ميوز الرئيسي': 'ميوز 1', 'ميوز 2': 'ميوز ٢', 'Muse 2': 'ميوز ٢', 'ميوز 3': 'ميوز ٣', 'ميوز 4': 'ميوز ٤', 'Instinct': 'إنستنكت 1', 'إنستنكت': 'إنستنكت 1', 'إنستنكت الرئيسي': 'إنستنكت 1', 'Yousef': 'المدير يوسف', 'يوسف': 'المدير يوسف', 'المدير': 'المدير يوسف', 'Grok': 'جروك', 'grok': 'جروك' };
function agentName(by) { return AGENT_ALIASES[by] || by || '؟'; }
function agentAccount(by) { const n = agentName(by); return getAccounts().find(x => x.name === n) || null; }
function agentIconKind(by, acc) {
  if (acc && acc.icon) return acc.icon;
  const n = agentName(by);
  if (n === 'المدير يوسف') return 'manager';
  if (n === 'جروك') return 'grok';
  if (n.indexOf('إنستنكت') === 0) return 'instinct';
  if (n.indexOf('ميوز') === 0) return 'muse';
  if (acc && acc.platform === 'إنستنكت') return 'instinct';
  if (acc && acc.platform === 'ميوز') return 'muse';
  return 'letter';
}
const MUSE_ORIGINAL_PETALS = ['#F472B6', '#E879F9', '#A855F7', '#8B5CF6', '#6366F1', '#3B82F6', '#22D3EE', '#F472B6'];
function museSparkSvg(color) {
  let petals = '';
  for (let k = 0; k < 8; k++) {
    const fill = color || MUSE_ORIGINAL_PETALS[k];
    petals += '<ellipse cx="24" cy="12.5" rx="5.2" ry="9.5" fill="' + fill + '"' + (color ? ' opacity="' + (1 - k * 0.045).toFixed(2) + '"' : '') + ' transform="rotate(' + (k * 45) + ' 24 24)"/>';
  }
  return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' + petals + '</svg>';
}
function agentIconSvg(by, acc) {
  const kind = agentIconKind(by, acc);
  const color = (acc && acc.iconColor) || null;
  if (kind === 'muse') return museSparkSvg(color);
  if (kind === 'instinct') {
    const c = color || '#FB7185';
    return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" fill="none" stroke="' + c + '" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="24" cy="10" r="5.5" fill="' + c + '" stroke="none"/>' +
      '<path d="M24 18v11"/><path d="M24 21l-8-5"/><path d="M24 21l8-7"/><path d="M24 29l-7 11"/><path d="M24 29l7 11"/></svg>';
  }
  if (kind === 'manager') {
    const c = color || '#F5C451';
    return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true"><path d="M7 36l-2.5-19L16 25l8-13 8 13 11.5-8L41 36z" fill="' + c + '"/><rect x="7" y="38.5" width="34" height="4.5" rx="2" fill="' + c + '"/></svg>';
  }
  if (kind === 'grok') {
    const c = color || '#EDE9FE';
    return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" fill="none" stroke="' + c + '" stroke-width="5.5" stroke-linecap="round"><path d="M12 10l24 28"/><path d="M36 10L12 38"/></svg>';
  }
  const c = color || (acc && acc.color) || '#8B5CF6';
  return '<span style="color:' + esc(c) + ';font-weight:800;line-height:1">' + esc(String(agentName(by)).trim().charAt(0) || '؟') + '</span>';
}
function agentIconHtml(by, size) {
  const acc = agentAccount(by);
  const px = size || 28;
  const ring = (acc && (acc.iconColor || acc.color)) || accountColor(by);
  return '<span class="agent-icon" title="أيقونة ' + esc(agentName(by)) + '" style="width:' + px + 'px;height:' + px + 'px;border-color:' + esc(ring) + '66;background:rgba(255,255,255,.05)">' + agentIconSvg(by, acc) + '</span>';
}
function roomIconHtml(r, size) {
  if (r.id === 'muse') return agentIconHtml('ميوز 1', size);
  if (r.id === 'instinct') return agentIconHtml('إنستنكت 1', size);
  return '<span aria-hidden="true">' + r.icon + '</span>';
}
const ICON_COLOR_PALETTE = ['#8B5CF6', '#22D3EE', '#22C55E', '#FF7A00', '#FB7185', '#F5C451', '#60A5FA', '#E879F9'];
function refreshAfterIconChange() {
  lastAccountsSig = ''; renderAccounts();
  lastActiveSig = ''; renderActiveList(true);
  forceRenderGroup();
  renderTasks();
}
function setAccountIconColor(i, color) {
  const accs = getAccounts(); const a = accs[i]; if (!a) return;
  a.iconColor = color; a.color = color;
  saveAccounts(accs);
  logEvent('🎨 غُيّر لون أيقونة ' + a.name + ' إلى ' + color);
  refreshAfterIconChange();
}
function resetAccountIcon(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a) return;
  const def = DEFAULT_ACCOUNTS.find(d => d.name === a.name);
  if (def) { a.icon = def.icon; a.color = def.color; if (def.iconColor) a.iconColor = def.iconColor; else delete a.iconColor; }
  else delete a.iconColor;
  saveAccounts(accs);
  logEvent('🎨 أُعيدت أيقونة ' + a.name + ' إلى الافتراضية');
  refreshAfterIconChange();
}
function renderIconSettings() {
  const box = document.getElementById('iconSettingsList');
  if (!box) return;
  box.innerHTML = getAccounts().map((a, i) =>
    '<div class="glass rounded-xl px-3 py-2.5 mb-2">' +
      '<div class="flex items-center gap-2 mb-2">' + agentIconHtml(a.name, 34) +
        '<span class="text-sm font-extrabold flex-1 truncate">' + esc(a.name) + '</span>' +
        '<button onclick="resetAccountIcon(' + i + ')" class="glass rounded-lg px-2 py-1 text-[11px]">↺ الافتراضية</button></div>' +
      '<div class="flex gap-1.5 flex-wrap">' + ICON_COLOR_PALETTE.map(c =>
        '<button onclick="setAccountIconColor(' + i + ',\'' + c + '\')" aria-label="لون أيقونة ' + esc(a.name) + ' ' + c + '" title="' + c + '" style="width:26px;height:26px;border-radius:9999px;background:' + c + ';border:2px solid ' + ((a.iconColor || '') === c ? '#fff' : 'rgba(255,255,255,.25)') + '"></button>').join('') +
      '</div></div>').join('');
}
/* v2.8: ذاكرة حسابات مؤقتة في الذاكرة — كانت getAccounts تُستدعى من كل
   فقاعة رسالة (مرتين: اللون + المنشن) فتقرأ localStorage وتحلّل JSON
   وتفحص الترحيل ~١٦٠ مرة في كل رسم. الآن تُحسب مرة وتُبطَل عند الحفظ. */
let _accMemo = null;
function getAccounts() {
  if (_accMemo) return _accMemo;
  let accs = lsGet(LS_ACCOUNTS, null);
  if (!Array.isArray(accs) || !accs.length) { accs = DEFAULT_ACCOUNTS.slice(); lsSet(LS_ACCOUNTS, accs); }
  // ترحيل الأسماء القديمة المحفوظة على الجهاز إلى الأسماء العربية المرقّمة
  let changed = false;
  accs.forEach(a => {
    if (ACCOUNT_RENAME[a.name]) { a.name = ACCOUNT_RENAME[a.name]; changed = true; }
    if (PLATFORM_RENAME[a.platform]) { a.platform = PLATFORM_RENAME[a.platform]; changed = true; }
    // v2.15: ترحيل الأيقونات للحسابات المحفوظة قبل هذا الإصدار
    const def = DEFAULT_ACCOUNTS.find(d => d.name === a.name);
    if (def && !a.icon) { a.icon = def.icon; changed = true; }
    if (def && def.iconColor && !a.iconColor) {
      a.iconColor = def.iconColor;
      if (a.name === 'ميوز ٢' && a.color === '#8B5CF6') a.color = def.color; // لون واضح مختلف عن ميوز 1
      changed = true;
    }
  });
  if (changed) {
    lsSet(LS_ACCOUNTS, accs);
    const tasks = lsGet(LS_TASKS, []);
    let tChanged = false;
    tasks.forEach(t => { if (ACCOUNT_RENAME[t.accountName]) { t.accountName = ACCOUNT_RENAME[t.accountName]; tChanged = true; } });
    if (tChanged) lsSet(LS_TASKS, tasks);
  }
  _accMemo = accs;
  return accs;
}
function saveAccounts(accs) { _accMemo = accs; lsSet(LS_ACCOUNTS, accs); }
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

let lastAccountsSig = '';
function renderAccounts() {
  const accs = getAccounts();
  const tasks = getTasks();
  // v2.8: تخطّي بالبصمة — لا كتابة DOM إن لم يتغيّر شيء
  const sig = JSON.stringify(accs) + '|' + tasks.map(t => t.accountName + ':' + t.status).join(',');
  if (sig === lastAccountsSig) return;
  lastAccountsSig = sig;
  const wrap = document.getElementById('accountsList');
  wrap.innerHTML = accs.map((a, i) => {
    const openCount = tasks.filter(t => t.accountName === a.name && t.status !== 'منجزة').length;
    return '' +
    '<div class="glass rounded-2xl p-4" style="border-color:' + esc(a.color) + '55">' +
      '<div class="flex items-start gap-3">' +
        agentIconHtml(a.name, 52) +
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
      agentIconHtml(a.name, 32) +
      '<span class="text-sm font-bold flex-1 truncate">' + esc(a.name) + '</span>' +
      '<span class="text-[10px] text-violet-300/70">' + esc(a.platform) + '</span>' +
    '</div>').join('');
  renderIconSettings();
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
  renderAccounts(); refreshHomeStatsOnly();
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
  renderAccounts(); refreshHomeStatsOnly();
}

function deleteAccount(i) {
  const accs = getAccounts(); const a = accs[i]; if (!a || a.main) return;
  if (!confirm('حذف حساب «' + a.name + '» نهائياً؟')) return;
  accs.splice(i, 1);
  saveAccounts(accs);
  logEvent('🗑 حُذف حساب: ' + a.name);
  renderAccounts(); refreshHomeStatsOnly();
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
let lastGroupInputH = 0;
function autoGrowGroupInput() {
  // v2.14: بلا قراءة scrollHeight إطلاقاً — كانت تجبر المتصفح على
  // إعادة تخطيط صفحة الدردشة الضخمة مع كل حرف فيعلق المربع.
  // الارتفاع يُقدَّر من طول النص وأسطرته ويُكتب فقط عند تغيّره.
  const inp = document.getElementById('groupInput'); if (!inp) return;
  const v = inp.value || '';
  const lines = v.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 34)), 0);
  const h = Math.min(112, Math.max(42, lines * 24 + 18));
  if (h === lastGroupInputH) return;
  lastGroupInputH = h;
  inp.style.height = h + 'px';
  inp.style.overflowY = h >= 112 ? 'auto' : 'hidden';
}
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
  renderTasks(); renderAccounts(); refreshHomeStatsOnly();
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
  scrollMainTop();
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
    renderTasks(); renderAccounts(); refreshHomeStatsOnly();
  }
}
function deleteTask(id) {
  let tasks = getTasks();
  const t = tasks.find(x => x.id === id);
  tasks = tasks.filter(x => x.id !== id);
  saveTasks(tasks);
  if (editingTaskId === id) cancelTaskEdit();
  if (t) { logEvent('🗑 حُذفت مهمة: ' + t.title); syncTask({ id: id }, 'delete'); }
  renderTasks(); renderAccounts(); refreshHomeStatsOnly();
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

let lastTasksSig = '';
function renderTasks() {
  const tasks = getTasks();
  // v2.8: تخطّي بالبصمة — يشمل أسماء الحسابات (قائمة الاختيار + الألوان)
  const sig = tasks.map(t => t.id + ':' + t.status + ':' + (t.updatedAt || 0)).join(',') + '#' + getAccounts().map(a => a.name + ':' + (a.iconColor || a.color)).join(',');
  if (sig === lastTasksSig) return;
  lastTasksSig = sig;
  fillTaskAccountSelect(document.getElementById('taskAccount') ? document.getElementById('taskAccount').value : null);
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
          agentIconHtml(t.accountName, 30) +
          '<div class="flex-1 min-w-0"><div dir="auto" class="bidi-auto font-bold text-sm">' + isolateLatin(esc(t.title)) + '</div>' +
          '<div class="text-[11px] text-violet-300/70">إلى: <bdi class="msg-author">' + esc(t.accountName) + '</bdi> <bdi class="msg-time">· ' + esc(fmtTime(t.createdAt)) + '</bdi></div></div>' +
          (st !== 'منجزة' ? '<button onclick="advanceTask(\'' + t.id + '\')" class="aurora-bg text-white text-[11px] font-bold rounded-lg px-2.5 py-1.5 shrink-0">' + (st === 'جديدة' ? '▶ بدء' : '✔ إنهاء') + '</button>' : '<span class="text-emerald-300 text-sm shrink-0">✔</span>') +
          '<button onclick="editTask(\'' + t.id + '\')" class="glass rounded-lg px-2 py-1.5 text-[11px] shrink-0">✏️ تعديل</button>' +
          '<button onclick="deleteTask(\'' + t.id + '\')" class="glass rounded-lg px-2 py-1.5 text-[11px] shrink-0" style="color:#FCA5A5">🗑</button>' +
        '</div>').join('') +
      '</div></div>';
  }).join('');
}

/* ---------- bridge transport failover (v2.8) ----------
   قاعدة أساسية (workers.dev) ثم بديل (وسيط Vercel لنفس الجسر).
   عند فشل شبكي فقط (fetch يرمي / لا استجابة) ننتقل للقاعدة التالية
   ونتذكّر العاملة لبقية الجلسة؛ أخطاء HTTP (حالة غير ناجحة) ليست
   فشلاً شبكياً وتُعاد كما هي. الحمولات والترويسات والعقود بلا تغيير. */
const BRIDGE_BASES = [BRIDGE_BASE, 'https://studio-broker.vercel.app/api/bridge'];
let bridgeBaseIdx = 0;
let bridgePrimaryProbeAt = 0;
/* v2.10: مهلة مستقلة لكل محاولة. كان المستدعي يمرّر إشارة إلغاء
   واحدة مشتركة لكل القواعد: عند تعليق workers.dev (محجوب على شبكة
   المدير) تنقضي المهلة فتُلغى المحاولة الأولى، ثم ترث محاولة الوسيط
   الإشارة الملغاة نفسها فتفشل فوراً — أي أن الانتقال للبديل لم يكن
   يحدث أبداً عند التعليق، فتبقى البيانات (ومنها قائمة النشطين)
   بلا تحديث. الآن لكل محاولة مؤقّتها الخاص، وإلغاء المستدعي وحده
   يوقف كل شيء بلا انتقال. */
async function bridgeFetch(path, opts, timeoutMs) {
  opts = opts || {};
  const perAttemptMs = timeoutMs || 8000;
  let lastErr = null;
  for (let step = 0; step < BRIDGE_BASES.length; step++) {
    const idx = (bridgeBaseIdx + step) % BRIDGE_BASES.length;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), perAttemptMs);
    const callerSignal = opts.signal;
    const onCallerAbort = () => ctrl.abort();
    if (callerSignal) {
      if (callerSignal.aborted) ctrl.abort();
      else callerSignal.addEventListener('abort', onCallerAbort, { once: true });
    }
    try {
      const res = await fetch(BRIDGE_BASES[idx] + path, Object.assign({}, opts, { signal: ctrl.signal }));
      if (step > 0) bridgeBaseIdx = idx; // قاعدة لاحقة نجحت: ثبّتها عاملةً
      return res;
    } catch (e) {
      lastErr = e; /* فشل شبكي/مهلة: جرّب القاعدة التالية */
      if (callerSignal && callerSignal.aborted) throw e;
    } finally {
      clearTimeout(timer);
      if (callerSignal) callerSignal.removeEventListener('abort', onCallerAbort);
    }
  }
  throw lastErr || new Error('bridge unreachable');
}
function bridgeReprobePrimary() {
  if (bridgeBaseIdx === 0) return;
  if (Date.now() - bridgePrimaryProbeAt < 60000) return;
  bridgePrimaryProbeAt = Date.now();
  const ctrl = new AbortController();
  setTimeout(() => ctrl.abort(), 6000);
  fetch(BRIDGE_BASES[0] + '/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY }, signal: ctrl.signal })
    .then(r => { if (r.ok) bridgeBaseIdx = 0; }).catch(() => {});
}

/* ---------- طبقة بيانات الجسر (v2.8 — بنمط مركز القيادة) ----------
   جلب واحد موحّد (single-flight) يخدم كل الأقسام، وفهرس تزايدي
   بعلامة مائية: كل جلب يعالج الإدخالات الجديدة فقط، وبقية المستدعين
   يقرؤون من الفهرس/الذاكرة بلا أي تنزيل إضافي. */
const ENTRIES_TTL_MS = 30000;
let entriesCache = null, entriesCacheAt = 0, entriesInflight = null;
let entriesPayloadSig = '';
function cheapPayloadSig(text) {
  // v2.13: عيّنات (رأس/وسط/ذيل) بدل مسح الحمولة كلها حرفاً حرفاً
  // على الخيط الرئيس — كانت مئات آلاف الأحرف تُجزّأ كل جلب فتجمّد
  // الكتابة لحظياً. الإدخالات الجديدة تُلحق في الذيل، والطول يتغيّر.
  let h = 5381;
  const n = text.length;
  const spans = [[0, 4096], [Math.max(0, (n >> 1) - 2048), Math.min(n, (n >> 1) + 2048)], [Math.max(0, n - 8192), n]];
  for (const sp of spans) for (let i = sp[0]; i < sp[1] && i < n; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return n + ':' + (h >>> 0).toString(36);
}
let entriesStale = true;      // بعد أي إرسال: الجلب التالي في الحلقة يؤكّد الظهور
let lastBridgeError = null;
const entriesIndex = { seen: new Set(), byKey: new Map(), total: 0 };
const lastActivity = {};      // by -> آخر طابع نشاط (يُحدَّث تزايدياً فقط)
function indexKey(account, section) { return account + '|' + section; }
function sectionEntries(account, section) {
  return entriesIndex.byKey.get(indexKey(account, section)) || [];
}
function indexEntries(all) {
  // إن تقلّصت حمولة الجسر (إعادة ضبط الخادم) أعد بناء الفهرس من الصفر
  if (all.length < entriesIndex.total) { entriesIndex.seen.clear(); entriesIndex.byKey.clear(); entriesIndex.total = 0; Object.keys(lastActivity).forEach(k => delete lastActivity[k]); }
  const fresh = [];
  for (const e of all) {
    if (!e || !e.id || entriesIndex.seen.has(e.id)) continue;
    entriesIndex.seen.add(e.id);
    const k = indexKey(e.account, e.section);
    if (!entriesIndex.byKey.has(k)) entriesIndex.byKey.set(k, []);
    entriesIndex.byKey.get(k).push(e);
    fresh.push(e);
    if (e.account === COUNCIL_ACCOUNT || e.account === 'agents-relay') {
      const ts = entryTs(e);
      if (ts && (!lastActivity[e.by] || ts > lastActivity[e.by])) lastActivity[e.by] = ts;
    }
  }
  entriesIndex.total = all.length;
  return fresh;
}
function onNewEntries(fresh) {
  // دمج الجديد فقط في النسخ المحلية للغرف (كتابة تخزين صغيرة، بلا إعادة بناء)
  const byCacheKey = {};
  fresh.forEach(e => {
    if (e.account !== COUNCIL_ACCOUNT) return;
    const room = getRooms().find(r => r.section === e.section);
    if (!room) return;
    const key = cacheKeyForRoom(room);
    (byCacheKey[key] = byCacheKey[key] || []).push(e);
  });
  Object.keys(byCacheKey).forEach(k => mergeEntriesIntoCache(byCacheKey[k], k));
  if (fresh.some(e => e.account === COUNCIL_ACCOUNT && e.section === TASKS_SECTION)) pullRemoteTasks();
  const tw = document.getElementById('toolsWrap');
  if (tw && !tw.classList.contains('hidden') && fresh.some(e => e.account === COUNCIL_ACCOUNT && e.section === COMPLAINTS_SECTION)) loadToolsComplaints();
  const aw = document.getElementById('activeWrap');
  if (aw && !aw.classList.contains('hidden')) { presenceState = 'ok'; renderActiveList(); }
}
async function fetchAllEntries(force) {
  const now = Date.now();
  if (!force && entriesCache && !entriesStale && now - entriesCacheAt < ENTRIES_TTL_MS) return entriesCache;
  if (entriesInflight) return entriesInflight;
  entriesInflight = (async () => {
    try {
      // v2.10: مهلة ٨ ثوانٍ لكل قاعدة على حدة داخل bridgeFetch —
      // تعليق الأساسية ينقل للوسيط بدل قتل المحاولتين معاً.
      const res = await bridgeFetch('/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY } }, 8000);
      if (!res.ok) throw new Error('bridge ' + res.status);
      const text = await res.text();
      const payloadSig = cheapPayloadSig(text);
      if (entriesCache && payloadSig === entriesPayloadSig) {
        entriesCacheAt = Date.now();
        entriesStale = false;
        lastBridgeError = null;
        return entriesCache; // حمولة مطابقة بايتاً ببايت: لا تحليل JSON ولا فهرسة
      }
      const data = JSON.parse(text);
      entriesPayloadSig = payloadSig;
      entriesCache = data.entries || [];
      entriesCacheAt = Date.now();
      entriesStale = false;
      lastBridgeError = null;
      const fresh = indexEntries(entriesCache);
      if (fresh.length) onNewEntries(fresh);
      return entriesCache;
    } catch (e) {
      lastBridgeError = e;
      return entriesCache; // آخر نسخة جيدة تبقى معروضة بدل الفراغ
    } finally { entriesInflight = null; }
  })();
  return entriesInflight;
}
async function bridgeGet(sectionOpt) {
  const sec = sectionOpt || roomSection();
  if (!entriesCache) await fetchAllEntries();
  return sectionEntries(COUNCIL_ACCOUNT, sec).slice();
}
async function bridgePost(text) {
  const res = await bridgeFetch('/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: roomSection(), title: '', text: text, by: 'Yousef' })
  });
  if (!res.ok) throw new Error('bridge post ' + res.status);
  entriesStale = true; // v2.8: لا إبطال كامل للذاكرة — الحلقة تؤكّد النسخة الخادمية
  return res.json();
}
async function bridgePostTo(section, text, by, title) {
  const res = await bridgeFetch('/entries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    body: JSON.stringify({ account: COUNCIL_ACCOUNT, section: section, title: title || '', text: text, by: by || 'Yousef' })
  });
  if (!res.ok) throw new Error('bridge post ' + res.status);
  entriesStale = true;
  return res.json();
}
function entryTs(e) {
  const m = String(e.id || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : (e.ts || 0);
}
/* دمج الإدخالات الجديدة فقط في نسخة محلية (كانت النسخة القديمة تعيد
   بناء وفرز وتسلسل حتى ٣٠٠ إدخال في localStorage عند كل تغيير). */
function mergeEntriesIntoCache(newEntries, key) {
  if (!newEntries || !newEntries.length) return;
  const section = expectedSectionForCacheKey(key);
  const rawCache = lsGet(key, []);
  const cache = filterEntriesForSection(rawCache, section);
  const known = new Set(cache.map(e => e.id));
  const add = newEntries.filter(e => e && e.section === section && !known.has(e.id));
  if (!add.length) {
    if (!Array.isArray(rawCache) || cache.length !== rawCache.length) lsSet(key, cache);
    return;
  }
  const merged = cache.concat(add).sort((a, b) => entryTs(a) - entryTs(b));
  // v2.14: الكاش المحلي مختصر — نصوص الملفات الضخمة لا تُخزَّن كاملة
  // (تحليلها/تسلسلها في localStorage كان يجمّد مربع النص كل جلب)؛
  // النص الكامل يأتي من الجسر، والملفات نفسها في زر «الملفات».
  lsSet(key, merged.slice(-80).map(slimCacheEntry));
}
/* v2.16: عزل المقاطع اللاتينية داخل <bdi> بعد الهروب — بدون العزل
   يعيد محرك ثنائي الاتجاه ترتيب العربية حول كلمات مثل group-muse
   والروابط فتنكسر الجملة والمحاذاة. يعمل على نص مهروب أصلاً. */
/* v2.21: أُعيدت كتابة العزل بتمريرة واحدة بعد أن ثبت أن النمط
   القديم نفسه سبب الانقلاب: كان يفتّت كل مقطع وحده (كل كلمة
   لاتينية وكل رقم في <bdi> مستقل بـ direction:ltr قسري)، فتنفصل
   «1» عن «ميوز» ويُعاد ترتيب الجملة حول الشظايا، ولم يكن يلمس
   الأرقام العربية المشرقية (٢، ٠٩:٠٤) أصلاً. الآن:
   - الرابط أو العبارة اللاتينية كاملة (بكلماتها المتتالية) وحدة
     <bdi> واحدة باتجاه LTR.
   - «كلمات عربية + رقم» (ميوز 1 / ميوز ٢ / قبل ٥ دقائق) وحدة
     <bdi> واحدة باتجاه تلقائي — بلا فرض LTR، فتبقى الوحدة عربية
     الاتجاه ورقمها ملتصقاً بها.
   - الرقم/الوقت المنفرد وحدة <bdi> معزولة أيضاً.
   - التمريرة الواحدة لا تعيد مسح مخرجاتها، والوسوم الجاهزة
     وكيانات HTML (&amp; و&#39;…) محمية من العزل. */
const BIDI_TOKEN_RE = /((?:https?:\/\/|www\.)[^\s<]+)|([A-Za-z][A-Za-z0-9]*(?:[._\-/+][A-Za-z0-9]+)*(?: [A-Za-z][A-Za-z0-9]*(?:[._\-/+][A-Za-z0-9]+)*)*)|([؀-ۿ]+(?: [؀-ۿ]+)? [0-9٠-٩۰-۹]+(?:[:.,/][0-9٠-٩۰-۹]+)*)|([0-9٠-٩۰-۹]+(?:[:.,/][0-9٠-٩۰-۹]+)+|[0-9٠-٩۰-۹]+)/g;
function isolateTextRun(run) {
  return run.replace(BIDI_TOKEN_RE, (m, url, lat) =>
    (url || lat) ? '<bdi class="ltr-frag">' + m + '</bdi>' : '<bdi class="bidi-token">' + m + '</bdi>');
}
function isolateLatin(escaped) {
  return String(escaped).split(/(<[^>]+>|&[a-zA-Z#0-9]+;)/g).map(part =>
    (!part || part.charAt(0) === '<' || part.charAt(0) === '&') ? part : isolateTextRun(part)).join('');
}
function highlightMentions(text) {
  let out = esc(text);
  // المنشن أولاً (على النص المهروب قبل أي وسم عزل) حتى يبقى
  // «@ميوز 1» قابلاً للمطابقة، ثم يُعزل داخل الامتداد نفسه.
  getAccounts().forEach(a => {
    const name = esc(a.name);
    out = out.split('@' + name).join('<span class="mention bidi-isolate">@' + name + '</span>');
  });
  return isolateLatin(out);
}
/* v2.21: ترويسة رسالة موحّدة — الاسم والوقت وحدتا <bdi> منفصلتان
   داخل حاوية flex، فلا يعيد أحدهما ترتيب الآخر مهما اختلطت
   الاتجاهات والأرقام. تُستخدم في الفقاعة والرئيسية والنشاط. */
function msgHeadHtml(by, timeStr, iconSize, extraCls) {
  return '<span class="msg-head-main ' + (extraCls || '') + '">' +
    '<bdi class="msg-author" style="color:' + esc(accountColor(by || '')) + '">' + esc(displayName(by || '؟')) + '</bdi> ' +
    '<bdi class="msg-time text-violet-300/50 font-normal">· ' + esc(timeStr) + '</bdi></span>';
}
/* ---------- إعدادات الرسالة (v2.12) ---------- */
const msgById = {};
const LS_PINNED = 'council_pinned_msgs';
const LS_HIDDEN = 'council_hidden_msgs';
let pinnedCache = null, hiddenCache = null; // v2.13: لا تحليل localStorage لكل فقاعة
function pinnedIds() { if (!pinnedCache) { const v = lsGet(LS_PINNED, []); pinnedCache = Array.isArray(v) ? v : []; } return pinnedCache; }
function hiddenIds() { if (!hiddenCache) { const v = lsGet(LS_HIDDEN, []); hiddenCache = Array.isArray(v) ? v : []; } return hiddenCache; }
function isPinnedMsg(id) { return pinnedIds().indexOf(id) >= 0; }
function bubbleHtml(e) {
  msgById[e.id] = e;
  const by = displayName(e.by || '؟');
  const mine = e.by === 'Yousef';
  const color = accountColor(e.by);
  return '<div class="msg-row flex ' + (mine ? 'justify-start' : 'justify-end') + '">' +
    '<div dir="rtl" class="bubble ' + (mine ? 'bubble-me' : 'bubble-other') + '" data-msg-id="' + esc(e.id) + '" oncontextmenu="openMsgMenu(this.dataset.msgId);return false;">' +
      '<div class="flex items-center gap-2 mb-1">' +
        agentIconHtml(e.by, 26) +
        '<span class="msg-head text-[11px] font-extrabold flex-1" style="color:' + esc(color) + '">' +
        '<bdi class="msg-author">' + esc(by) + '</bdi> ' +
        '<bdi class="msg-time text-violet-300/50 font-normal">· ' + esc(fmtTime(entryTs(e))) + '</bdi>' +
        (isPinnedMsg(e.id) ? ' <span class="bidi-isolate" title="مثبتة">📌</span>' : '') + '</span>' +
        '<button data-msg-id="' + esc(e.id) + '" onclick="openMsgMenu(this.dataset.msgId)" class="glass rounded-full shrink-0" style="width:28px;height:28px;font-size:15px;line-height:1" aria-label="إعدادات الرسالة" title="إعدادات الرسالة">⋯</button>' +
      '</div>' +
      bubbleTextHtml(e) +
      msgActionsHtml(e, mine) +
    '</div></div>';
}
/* v2.18: صف أزرار أسفل الفقاعة — نفس إجراءات قائمة ⋯ بلا فتحها */
function msgActionsHtml(e, mine) {
  const b = (act, label) => '<button type="button" data-msg-id="' + esc(e.id) + '" data-act="' + act +
    '" onclick="msgBubbleAction(this.dataset.msgId,this.dataset.act)" class="msg-act-btn" aria-label="' + label + '">' + label + '</button>';
  return '<div dir="rtl" class="msg-actions">' +
    b('reply', '↩️ رد') +
    b('forward', '↪️ توجيه') +
    b('copy', '📋 نسخ') +
    b('share', '📤 مشاركة') +
    b('pin', isPinnedMsg(e.id) ? '📌 مثبتة' : '📌 تثبيت') +
    (mine ? b('edit', '✏️ تعديل') : '') +
    b('hide', '🗑 إخفاء') +
    '</div>';
}
function msgBubbleAction(id, act) {
  const e = findMsg(id); if (!e) return;
  if (act === 'forward') { openMsgMenu(id); msgShowForward(); return; }
  if (act === 'edit' && e.by !== 'Yousef') return;
  msgMenuEntry = e;
  if (act === 'reply') msgReply();
  else if (act === 'copy') msgCopy();
  else if (act === 'share') msgShare();
  else if (act === 'pin') msgTogglePin();
  else if (act === 'edit') msgEditResend();
  else if (act === 'hide') msgHide();
}
/* v2.13: طيّ الرسائل الطويلة جداً — رسم عشرات آلاف الأحرف في
   فقاعات الغرفة كان يجعل الصفحة ثقيلة فيعلق مربع النص ويتأخر
   مع كل حرف. تُعرض بداية الرسالة وزر «عرض كاملة» يفتحها عند
   الطلب فقط؛ النص الكامل محفوظ في msgById للنسخ/الرد/التوجيه. */
const BUBBLE_COLLAPSE_AT = 700, BUBBLE_PREVIEW_CHARS = 320; // v2.14: معاينة قصيرة — صفحة أخف عند فتح لوحة المفاتيح
function bubbleTextHtml(e) {
  const t = String(e.text || '');
  if (t.length <= BUBBLE_COLLAPSE_AT)
    return '<div dir="auto" class="bubble-text text-sm whitespace-pre-wrap">' + highlightMentions(t) + '</div>';
  return '<div dir="auto" class="bubble-text text-sm whitespace-pre-wrap" id="bt-' + esc(e.id) + '">' +
    highlightMentions(t.slice(0, BUBBLE_PREVIEW_CHARS)) + '…' +
    '<button data-msg-id="' + esc(e.id) + '" onclick="toggleBubbleFull(this)" class="block mt-2 glass rounded-lg px-3 py-1.5 text-xs font-bold">📄 عرض الرسالة كاملة (' + t.length.toLocaleString('ar-EG') + ' حرف)</button></div>';
}
function toggleBubbleFull(btn) {
  const e = findMsg(btn.dataset.msgId); if (!e) return;
  const box = document.getElementById('bt-' + e.id); if (!box) return;
  const full = String(e.text || '');
  if (box.dataset.open === '1') { box.dataset.open = ''; box.innerHTML = bubbleTextHtml(e).replace(/^<div[^>]*>|<\/div>$/g, ''); return; }
  box.dataset.open = '1';
  box.innerHTML = highlightMentions(full) +
    '<button data-msg-id="' + esc(e.id) + '" onclick="toggleBubbleFull(this)" class="block mt-2 glass rounded-lg px-3 py-1.5 text-xs font-bold">📄 طيّ الرسالة</button>';
}
let msgMenuEntry = null;
function findMsg(id) {
  if (msgById[id]) return msgById[id];
  const all = sectionEntries(COUNCIL_ACCOUNT, roomSection()).concat(currentPendingEchoes());
  const hit = all.find(e => e.id === id);
  if (hit) msgById[id] = hit;
  return hit || null;
}
function openMsgMenu(id) {
  const e = findMsg(id);
  if (!e) return;
  msgMenuEntry = e;
  const ttl = document.getElementById('msgMenuTitle'); if (ttl) ttl.textContent = '⚙️ إعدادات الرسالة';
  const prev = document.getElementById('msgMenuPreview');
  if (prev) prev.innerHTML = '<bdi class="msg-author">' + esc(displayName(e.by || '؟')) + '</bdi> ' +
    '<bdi class="msg-time text-violet-300/50 font-normal">· ' + esc(fmtTime(entryTs(e))) + '</bdi>\n' +
    '<span dir="auto" class="bidi-auto">' + highlightMentions(String(e.text || '').slice(0, 160)) + '</span>';
  const fb = document.getElementById('msgForwardBox'); if (fb) fb.classList.add('hidden');
  const ac0 = document.getElementById('msgMenuActions'); if (ac0) ac0.classList.remove('hidden');
  const sheet = document.getElementById('msgMenuSheet'); if (sheet) sheet.scrollTop = 0;
  const mine = e.by === 'Yousef';
  const btn = (fn, label) => '<button type="button" onclick="' + fn + '" class="glass rounded-xl px-3 text-sm font-bold text-right" style="min-height:52px;padding-top:12px;padding-bottom:12px;touch-action:manipulation">' + label + '</button>';
  const acts = document.getElementById('msgMenuActions');
  if (acts) acts.innerHTML =
    btn('msgReply()', '↩️ رد على الرسالة') +
    btn('msgShowForward()', '↪️ إعادة توجيه…') +
    btn('msgCopy()', '📋 نسخ النص') +
    btn('msgShare()', '📤 مشاركة خارج التطبيق') +
    btn('msgTogglePin()', isPinnedMsg(e.id) ? '📌 إلغاء التثبيت' : '📌 تثبيت في الغرفة') +
    (mine ? btn('msgEditResend()', '✏️ تعديل وإعادة إرسال') : '') +
    btn('msgHide()', '🗑 إخفاء من جهازي');
  const w = document.getElementById('msgMenuWrap'); if (w) w.classList.remove('hidden');
}
function closeMsgMenu() {
  const w = document.getElementById('msgMenuWrap'); if (w) w.classList.add('hidden');
  msgMenuEntry = null;
}
function msgReply() {
  const e = msgMenuEntry; if (!e) return;
  closeMsgMenu();
  const inp = document.getElementById('groupInput');
  const quote = String(e.text || '').trim().slice(0, 300);
  if (!inp) return;
  inp.value = '↩️ رداً على ' + displayName(e.by || '؟') + ': «' + quote + '»\n';
  autoGrowGroupInput();
  inp.focus();
  try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (err) {}
  scrollGroupToBottom();
}
/* v2.19: إعادة توجيه بنمط واتساب — منتقي وجهة فقط: غرفة داخل
   الدردشة (POST مباشر بعلامة «مُعاد توجيهها») أو خارج الدردشة
   (مشاركة النظام/نسخ). لا يمسّ مربع النص أبداً: لا تعبئة ولا
   مسح لمسودة المدير — التوجيه ليس رداً ولا تعديلاً. */
function msgShowForward() {
  const box = document.getElementById('msgForwardBox');
  const list = document.getElementById('msgForwardRooms');
  if (!box || !list || !msgMenuEntry) return;
  const ttl = document.getElementById('msgMenuTitle'); if (ttl) ttl.textContent = '↪️ إعادة توجيه الرسالة';
  const roomBtn = r =>
    '<button type="button" data-room-id="' + esc(r.id) + '" onclick="msgForwardTo(this.dataset.roomId)" class="glass rounded-xl px-3 text-sm font-bold w-full text-right" style="min-height:52px;padding-top:12px;padding-bottom:12px;touch-action:manipulation">' +
    roomIconHtml(r, 22) + ' ' + '<bdi class="bidi-isolate">' + esc(r.name) + '</bdi>' + (r.id === curRoom ? ' <span class="text-[11px] text-violet-300/70">(الغرفة الحالية)</span>' : '') + '</button>';
  list.innerHTML =
    '<div class="text-[11px] font-extrabold text-violet-300/80">داخل الدردشة — اختر غرفة:</div>' +
    getRooms().map(roomBtn).join('') +
    '<div class="text-[11px] font-extrabold text-violet-300/80 pt-1">أو خارج الدردشة:</div>' +
    '<button type="button" data-forward-outside="1" onclick="msgForwardOutside()" class="glass rounded-xl px-3 text-sm font-bold w-full text-right" style="min-height:52px;padding-top:12px;padding-bottom:12px;touch-action:manipulation">📤 خارج الدردشة — مشاركة عبر التطبيقات</button>' +
    '<button type="button" onclick="msgForwardBack()" class="glass rounded-xl px-3 text-sm font-bold w-full text-right" style="min-height:52px;padding-top:12px;padding-bottom:12px;touch-action:manipulation">↩️ رجوع لإعدادات الرسالة</button>';
  box.classList.remove('hidden');
  const ac = document.getElementById('msgMenuActions'); if (ac) ac.classList.add('hidden');
  const sheet = document.getElementById('msgMenuSheet'); if (sheet) sheet.scrollTop = 0;
  box.scrollIntoView({ block: 'start' });
}
function msgForwardBack() {
  const fb = document.getElementById('msgForwardBox'); if (fb) fb.classList.add('hidden');
  const ac = document.getElementById('msgMenuActions'); if (ac) ac.classList.remove('hidden');
  const ttl = document.getElementById('msgMenuTitle'); if (ttl) ttl.textContent = '⚙️ إعدادات الرسالة';
}
function forwardedText(e) {
  return '↪️ مُعاد توجيهها من ' + roomObj().name + ' · أصلها من ' + displayName(e.by || '؟') + ':\n' + (e.text || '');
}
async function msgForwardTo(roomId) {
  const e = msgMenuEntry; if (!e) return;
  const room = getRooms().find(r => r.id === roomId); if (!room) return;
  const list = document.getElementById('msgForwardRooms');
  const btns = list ? list.querySelectorAll('button') : [];
  btns.forEach(b => { b.disabled = true; b.style.opacity = '.55'; });
  try {
    await bridgePostTo(room.section, forwardedText(e), 'Yousef', 'إعادة توجيه');
    closeMsgMenu();
    logEvent('↪️ أُعيد توجيه رسالة إلى ' + room.name);
    alert('↪️ أُعيد توجيه الرسالة إلى «' + room.name + '» ✔');
    if (room.id === curRoom) loadGroup(true);
  } catch (err) {
    btns.forEach(b => { b.disabled = false; b.style.opacity = ''; });
    secError('group', 'تعذّرت إعادة توجيه رسالة: ' + (err.message || err));
    alert('تعذّرت إعادة التوجيه — تحقق من الاتصال وحاول مجدداً');
  }
}
async function msgForwardOutside() {
  const e = msgMenuEntry; if (!e) return;
  const t = forwardedText(e);
  closeMsgMenu();
  if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (err) { if (err && err.name === 'AbortError') return; } }
  copyTextRobust(t);
}
function msgCopy() { const e = msgMenuEntry; if (!e) return; const t = e.text || ''; closeMsgMenu(); copyTextRobust(t); }
async function msgShare() {
  const e = msgMenuEntry; if (!e) return;
  const t = e.text || ''; closeMsgMenu();
  if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (err) { if (err && err.name === 'AbortError') return; } }
  copyTextRobust(t);
}
function msgTogglePin() {
  const e = msgMenuEntry; if (!e) return;
  let pins = pinnedIds();
  pins = pins.indexOf(e.id) >= 0 ? pins.filter(x => x !== e.id) : pins.concat([e.id]);
  const wasPinned = pins.indexOf(e.id) < 0;
  pinnedCache = pins.slice(-100); lsSet(LS_PINNED, pinnedCache);
  closeMsgMenu();
  alert(wasPinned ? '📌 ثُبّتت الرسالة في الغرفة ✔' : '📌 أُلغي تثبيت الرسالة ✔');
  forceRenderGroup();
}
function msgEditResend() {
  const e = msgMenuEntry; if (!e) return;
  closeMsgMenu();
  const inp = document.getElementById('groupInput');
  if (!inp) return;
  inp.value = e.text || '';
  autoGrowGroupInput();
  inp.focus();
  scrollGroupToBottom();
  alert('✏️ عدّل النص في مربع الكتابة ثم أرسله — سيصل كرسالة مصحّحة جديدة (الجسر لا يعدّل الرسائل المرسلة).');
}
function msgHide() {
  const e = msgMenuEntry; if (!e) return;
  if (!confirm('إخفاء هذه الرسالة من جهازك فقط؟ (تبقى على الجسر وعند بقية الحسابات)')) return;
  hiddenCache = hiddenIds().concat([e.id]).slice(-500); lsSet(LS_HIDDEN, hiddenCache);
  closeMsgMenu();
  forceRenderGroup();
}
function forceRenderGroup() {
  lastGroupSig = ''; renderedRoom = null; delete freshSigs[curRoom];
  renderGroup(roomEntriesWithFallback().concat(currentPendingEchoes()));
  renderPinnedBar();
}
let lastPinnedSig = null;
function renderPinnedBar() {
  const bar = document.getElementById('pinnedBar'); if (!bar) return;
  const pins = pinnedIds();
  const here = sectionEntries(COUNCIL_ACCOUNT, roomSection()).filter(e => pins.indexOf(e.id) >= 0);
  const sig = curRoom + '|' + here.map(e => e.id).join(',');
  if (sig === lastPinnedSig) return; // v2.13: لا إعادة طلاء بلا تغيير
  lastPinnedSig = sig;
  if (!here.length) { bar.classList.add('hidden'); bar.innerHTML = ''; return; }
  bar.classList.remove('hidden');
  bar.innerHTML = '<div class="font-extrabold text-[11px] mb-1">📌 مثبتة في هذه الغرفة (<bdi class="bidi-token">' + here.length + '</bdi>)</div>' +
    here.slice(-3).map(e => '<div class="pinned-item truncate">📌 <bdi class="msg-author">' + esc(displayName(e.by || '؟')) + '</bdi><span aria-hidden="true">: </span><span dir="auto" class="bidi-auto">' + highlightMentions(String(e.text || '').slice(0, 120)) + '</span></div>').join('');
}
/* ---------- presence (نشطون) — v2.10 ---------- */
const ACTIVE_WINDOW_MS = 10 * 60 * 1000;
/* خمسة صفوف ثابتة دائماً بأسمائها المعروفة وكل أسمائها المستعارة في
   الجسر — اللوحة لا تفرغ أبداً: تُطلى فوراً من آخر بيانات محفوظة
   (لقطة محلية + كاش الغرف) ثم تُحدَّث من الجسر، مع سطر حالة صادق
   (جارٍ التحديث / حُدّث الآن / تعذّر التحديث). النشاط من غرف المجلس
   ومن دردشة/نبضات «مراسلة الوكلاء» (agents-relay) في الحمولة نفسها. */
const PRESENCE_PEOPLE = [
  { name: 'المدير يوسف', aliases: ['المدير يوسف', 'المدير', 'يوسف', 'Yousef'] },
  { name: 'ميوز 1',      aliases: ['ميوز 1', 'ميوز', 'Muse', 'ميوز الرئيسي'] },
  { name: 'إنستنكت',     aliases: ['إنستنكت', 'إنستنكت 1', 'Instinct', 'إنستنكت الرئيسي'] },
  { name: 'ميوز ٢',      aliases: ['ميوز ٢', 'ميوز 2', 'Muse 2'] },
  { name: 'جروك',        aliases: ['جروك', 'Grok', 'grok'] }
];
const LS_PRESENCE = 'council_presence_snapshot';
let presenceState = 'idle'; // idle | loading | ok | error
function presenceSnapshot() { const v = lsGet(LS_PRESENCE, {}); return (v && typeof v === 'object') ? v : {}; }
function collectPresenceActivity() {
  const map = {};
  const add = (by, ts) => { if (by && ts && (!map[by] || ts > map[by])) map[by] = ts; };
  Object.keys(lastActivity).forEach(k => add(k, lastActivity[k]));
  try { getRooms().forEach(r => roomCacheEntries(r).forEach(e => add(e.by, entryTs(e)))); } catch (e) {}
  const snap = presenceSnapshot();
  Object.keys(snap).forEach(k => add(k, snap[k]));
  return map;
}
function presenceRows() {
  const map = collectPresenceActivity();
  return PRESENCE_PEOPLE.map(person => {
    let ts = 0;
    person.aliases.forEach(a => { if (map[a] && map[a] > ts) ts = map[a]; });
    return { name: person.name, ts: ts };
  });
}
function savePresenceSnapshot(rows) {
  const merged = presenceSnapshot();
  rows.forEach(r => { if (r.ts && (!merged[r.name] || r.ts > merged[r.name])) merged[r.name] = r.ts; });
  lsSet(LS_PRESENCE, merged);
}
async function openActivePanel() {
  const w = $('activeWrap'); if (w) w.classList.remove('hidden');
  const fresh = entriesCache && !entriesStale && !lastBridgeError && (Date.now() - entriesCacheAt < ENTRIES_TTL_MS);
  presenceState = fresh ? 'ok' : 'loading';
  renderActiveList(true); // طلاء فوري من المحفوظ — لا انتظار للشبكة
  if (fresh) return;
  try { await fetchAllEntries(true); } catch (e) {}
  presenceState = lastBridgeError ? 'error' : 'ok';
  renderActiveList(true);
}
function closeActivePanel() { const w = $('activeWrap'); if (w) w.classList.add('hidden'); }
let lastActiveSig = '';
function renderActiveList(force) {
  const box = $('activeList'); if (!box) return;
  const rows = presenceRows();
  savePresenceSnapshot(rows);
  const activeCount = rows.filter(r => r.ts && Date.now() - r.ts <= ACTIVE_WINDOW_MS).length;
  // البصمة تشمل الحالة ودقيقة الوقت حتى لا يتجمد «نشط الآن» ولا تُحجب إعادة الطلاء
  const sig = presenceState + '|' + Math.floor(Date.now() / 60000) + '|' + rows.map(r => r.name + ':' + r.ts).join(',') + '|' + getAccounts().map(a => a.iconColor || a.color).join(',');
  if (!force && sig === lastActiveSig) return;
  lastActiveSig = sig;
  const badge = $('activeCount'); if (badge) badge.textContent = activeCount ? '(' + activeCount + ')' : '';
  const status = $('activeStatus');
  if (status) {
    status.textContent = presenceState === 'loading'
      ? '⏳ جارٍ تحديث النشطين… (المعروض آخر بيانات محفوظة)'
      : presenceState === 'error'
        ? '⚠️ تعذّر التحديث الآن — المعروض آخر بيانات محفوظة، وستُعاد المحاولة عند فتح اللوحة'
        : 'حُدّث الآن · نشط = نشاط خلال آخر ١٠ دقائق';
  }
  box.innerHTML = rows.map(r => {
    const on = r.ts && Date.now() - r.ts <= ACTIVE_WINDOW_MS;
    return '<div class="flex items-center gap-2 py-2" style="border-bottom:1px solid rgba(255,255,255,.06)">' +
      '<span style="width:10px;height:10px;border-radius:50%;flex-shrink:0;background:' + (on ? '#34D399' : '#475569') + ';box-shadow:' + (on ? '0 0 8px #34D399' : 'none') + '"></span>' +
      agentIconHtml(r.name, 32) +
      '<span class="flex-1 text-sm font-bold">' + esc(r.name) + '</span>' +
      '<span class="text-[11px]" style="color:' + (on ? '#6EE7B7' : '#94A3B8') + '">' +
        (r.ts ? (on ? 'نشط الآن' : 'آخر ظهور ' + fmtAgo(r.ts)) : 'لا نشاط مسجل بعد') + '</span></div>';
  }).join('');
}

/* ---------- رسم الدردشة التزايدي (v2.8 — بنمط مركز القيادة) ----------
   كانت كل رسالة جديدة تعني هدم آخر ٨٠ فقاعة وإعادة بناءها كلها
   (٨٤ عقدة تُزال و٨٤ تُضاف لرسالة واحدة). الآن: بناء كامل مرة واحدة
   عند تبديل الغرفة فقط، وبعدها إلحاق الفقاعات الجديدة فقط، وصفر
   كتابات DOM عند عدم التغيّر. */
let lastGroupSig = '';
let renderedRoom = null;
const renderedIds = new Set();
function renderGroup(entries) {
  const wrap = document.getElementById('groupMsgs');
  if (!wrap) return;
  const hidden = hiddenIds();
  const view = filterEntriesForSection(entries, roomSection()).filter(e => hidden.indexOf(e.id) < 0).slice(-40); // v2.14: آخر ٤٠ فقط
  renderPinnedBar();
  const sig = curRoom + '|' + view.length + '|' + (view.length ? view[view.length - 1].id : '') + '|' + currentPendingEchoes().map(x => x.id).join(',');
  if (sig === lastGroupSig) return;
  lastGroupSig = sig;
  if (!view.length) {
    wrap.innerHTML = '<div class="glass rounded-2xl p-6 text-center text-sm text-violet-200/70">لا رسائل بعد في ' + esc(roomObj().name) + ' — اكتب أول رسالة ووكّل من تشاء بمنشن @الاسم.</div>';
    renderedIds.clear();
    renderedRoom = curRoom;
    return;
  }
  // هل المعروض السابق ما زال مقدمةَ العرض بنفس الترتيب (مع إزاحة
  // الأقدم من الأمام عند تجاوز ٨٠) والجديد في الذيل فقط؟ إذن: احذف
  // المُزاح من الأعلى وألحق الجديد فقط — بلا هدم ولا إعادة بناء.
  const kept = view.filter(e => renderedIds.has(e.id));
  const prefixOk = renderedRoom === curRoom && renderedIds.size > 0 &&
    kept.every((e, i) => view[i] && view[i].id === e.id);
  if (prefixOk) {
    const evicted = renderedIds.size - kept.length;
    for (let i = 0; i < evicted; i++) { if (wrap.firstElementChild) wrap.removeChild(wrap.firstElementChild); }
    const keptSet = new Set(kept.map(e => e.id));
    renderedIds.forEach(id => { if (!keptSet.has(id)) renderedIds.delete(id); });
    const newOnes = view.slice(kept.length);
    if (newOnes.length) {
      wrap.insertAdjacentHTML('beforeend', newOnes.map(bubbleHtml).join(''));
      newOnes.forEach(e => renderedIds.add(e.id));
    }
    renderedRoom = curRoom;
    return;
  }
  // بناء كامل: تبديل غرفة أو فجوة في التسلسل
  wrap.innerHTML = view.map(bubbleHtml).join('');
  renderedIds.clear();
  view.forEach(e => renderedIds.add(e.id));
  renderedRoom = curRoom;
}
let pendingEchoes = [];
let groupLoading = false;
let groupPollBackoffUntil = 0;
let lastPollErrAt = 0;
let lastTypingAt = 0;
const freshSigs = {};

/* ---------- الحلقة الرئيسة الموحّدة (v2.8) ----------
   مؤقّت واحد كل ٥ ثوانٍ يبدأ مرة عند الإقلاع ويخدم كل الأقسام من
   جلب واحد؛ يتوقف تماماً والتبويب مخفي، ويُستأنف فور العودة.
   (كانت الجلبات تنطلق من ستة مواضع متفرقة وتتضارب.) */
let masterTimer = null;
let masterTicking = false;
async function masterTick() {
  if (document.hidden || masterTicking) return;
  // v2.14: النقر على مربع الإدخال نفسه يجمّد الجلب/التحليل/الرسم
  // ٥ ثوانٍ كاملة (lastTypingAt يُضبط عند النقر والتركيز لا الكتابة
  // فقط)، وما دام المربع مركزاً لا جلب إلا كل ٣٠ ثانية — حمولة
  // الجسر ~٧٠٠KB وتحليلها على هاتف المدير كان يعلق لحظة النقر.
  const gi = document.getElementById('groupInput');
  const giFocused = gi && document.activeElement === gi;
  if (giFocused && Date.now() - lastTypingAt < 5000) return;
  if (giFocused && entriesCache && Date.now() - entriesCacheAt < 30000) return;
  if (Date.now() < groupPollBackoffUntil) return; // تراجع بعد خطأ: لا جلب حتى انقضائه
  masterTicking = true;
  try {
    if (entriesStale || !entriesCache || Date.now() - entriesCacheAt > 15000) await fetchAllEntries(true);
    if (lastBridgeError) {
      if (currentScreen === 'group') showGroupLoadError(lastBridgeError, false);
      return;
    }
    if (currentScreen === 'group') processGroupData(false);
    else if (currentScreen === 'home') refreshHome();
    else if (currentScreen === 'activity') renderActivity();
  } finally { masterTicking = false; }
}
/* ---------- التمرير إلى أحدث رسالة (v2.7) ----------
   سبب شكوى المدير «لا أشاهد ردود ميوز ٢»: عند دخول شاشة الدردشة كان
   التطبيق يقفز إلى أعلى الصفحة (أقدم رسالة) ولا ينزل تلقائياً مع وصول
   رسائل جديدة، فتبقى الردود الجديدة أسفل الشاشة بلا أي إشارة.
   الإصلاح: عند فتح الغرفة ننزل إلى الأحدث دائماً، وعند وصول رسائل جديدة
   ننزل تلقائياً إن كان المستخدم قريباً من الأسفل، وإلا نُظهر زر
   «↓ رسائل جديدة» بدل إبقائه بلا خبر. */
function nearBottom() {
  try { const el = document.getElementById('groupMsgs'); if (!el) return true; return (el.scrollHeight - el.scrollTop - el.clientHeight) < 700; } catch (e) { return true; }
}
function scrollMainTop() { try { const ms = document.getElementById('mainScroll'); if (ms) ms.scrollTo(0, 0); } catch (e) {} }
function scrollGroupToBottom() {
  try {
    const el = document.getElementById('groupMsgs'); if (!el) return;
    const go = () => { try { el.scrollTop = el.scrollHeight; } catch (e) {} };
    go();
    requestAnimationFrame(go);
    requestAnimationFrame(() => requestAnimationFrame(go));
    setTimeout(go, 120); setTimeout(go, 400); setTimeout(go, 900);
  } catch (e) {}
  const b = document.getElementById('newMsgsBtn'); if (b) b.classList.add('hidden');
}
function showNewMsgsBtn() { const b = document.getElementById('newMsgsBtn'); if (b) b.classList.remove('hidden'); }
function setGroupConnStatus(t) { const el = document.getElementById('groupConnStatus'); if (el) el.textContent = t || ''; }

/* ---------- ملفات الغرفة الـ٢٤ (v2.7) ----------
   الجسر نصوص فقط بلا مرفقات، فالملفات كانت تظهر كنصوص طويلة وسط
   الرسائل ويصعب رؤيتها. الآن الملفات الـ٢٤ نفسها مضمّنة في التطبيق
   (مجلد files/) وتُفتح من زر «📁 الملفات» في ترويسة الدردشة. */
const ROOM_FILES = [
  ['01-main-chat.md', '١ — المحادثة الرئيسية (Main)'],
  ['02-whatsapp.md', '٢ — واتساب'],
  ['03-volt-volta.md', '٣ — Volt & Volta'],
  ['04-detective-zest.md', '٤ — Detective Zest'],
  ['05-nono-candy-world.md', '٥ — عالم نونو الحلو'],
  ['06-digital-products.md', '٦ — المنتجات الرقمية'],
  ['07-rules-orders.md', '٧ — سجل القواعد والأوامر'],
  ['08-ai-studio-hub.md', '٨ — مركز القيادة (AI Studio Hub)'],
  ['09-agents-council.md', '٩ — مجلس الوكلاء'],
  ['10-montage-library.md', '١٠ — مكتبة مونتاج'],
  ['11-ugc-video-girl.md', '١١ — إنشاء فيديو UGC لفتاة تروج لمنتج'],
  ['12-realistic-man-video.md', '١٢ — إنشاء فيديو واقعي لرجل يتحدث'],
  ['13-social-media-ideas.md', '١٣ — معلومات وأفكار محتوى سوشل ميديا'],
  ['14-income-apps-ai-3.md', '١٤ — مصدر دخل إنشاء تطبيقات عبر AI 3'],
  ['15-programming-research.md', '١٥ — معلومات وبحوث وأفكار برمجية'],
  ['16-income-apps-ai-2.md', '١٦ — مصدر دخل إنشاء تطبيقات عبر AI 2'],
  ['17-general-research.md', '١٧ — معلومات وبحوث وأفكار عامة'],
  ['18-income-apps-ai-1.md', '١٨ — مصدر دخل إنشاء تطبيقات عبر AI 1'],
  ['19-self-reliance-social-income.md', '١٩ — مصدر دخل اعتماد ذاتي سوشل ميديا'],
  ['20-ai-tools-sites.md', '٢٠ — مواقع وأدوات AI وتطبيقات مفيدة'],
  ['21-viral-account-2.md', '٢١ — حساب ٢ فيروسي'],
  ['22-storytime-character.md', '٢٢ — Create storytime cartoon character sheet'],
  ['23-viral-income.md', '٢٣ — إنشاء مصدر دخل viral'],
  ['24-greeting-arabic.md', '٢٤ — Greeting in Arabic']
];
function toggleFilesPanel(open) {
  const w = document.getElementById('filesWrap'); if (!w) return;
  w.classList.toggle('hidden', !open);
  if (open) renderFilesList();
}
function renderFilesList() {
  const box = document.getElementById('filesList'); if (!box) return;
  box.innerHTML = ROOM_FILES.map(f =>
    '<a href="files/' + esc(f[0]) + '" target="_blank" rel="noopener" class="block glass rounded-xl px-3 py-2.5 text-sm font-bold hover:opacity-90">📄 ' + esc(f[1]) +
    '<span class="block text-[11px] font-normal text-violet-300/70 mt-0.5" dir="ltr" style="text-align:right">' + esc(f[0]) + '</span></a>').join('') +
    '<a href="files/INDEX.md" target="_blank" rel="noopener" class="block glass rounded-xl px-3 py-2.5 text-sm font-bold hover:opacity-90">📑 فهرس الملفات (INDEX.md)</a>' +
    '<div class="text-[11px] text-violet-200/70 leading-5 mt-1">هذه الملفات نفسها منشورة كنصوص كاملة في غرفة عائلة ميوز هنا، والنسخ أعلاه قابلة للفتح والتنزيل. محفوظة أيضاً عند ميوز ٢.</div>';
}

/* v2.8: loadGroup لم تعد تجلب بنفسها إلا عند الحاجة — تعرض فوراً من
   الفهرس/النسخة المحلية، والحلقة الرئيسة تجلب في الخلفية. وكانت
   بصمة التغيّر القديمة تفرز وتصل كل معرّفات القسم عند كل استطلاع. */
async function loadGroup(scroll) {
  // طلاء فوري من النسخة المحلية عند تبديل الغرفة — بلا انتظار الشبكة
  if (renderedRoom !== curRoom) paintCurrentRoomFromCache();
  if (groupLoading) { if (scroll) scrollGroupToBottom(); return; }
  groupLoading = true;
  try {
    if (!entriesCache || entriesStale || Date.now() - entriesCacheAt > 15000) await fetchAllEntries(true);
    if (lastBridgeError && !sectionEntries(COUNCIL_ACCOUNT, roomSection()).length) throw lastBridgeError;
    groupPollBackoffUntil = 0;
    setGroupConnStatus('');
    processGroupData(scroll);
  } catch (e) {
    showGroupLoadError(e, scroll);
  } finally {
    groupLoading = false;
  }
}
function processGroupData(scroll) {
  const fresh = sectionEntries(COUNCIL_ACCOUNT, roomSection());
  // تأكيد الصدى: وصلت نسخة الخادم من رسالة المدير → بدّل المعرّف في
  // كتاب التتبع فقط (بلا لمس DOM) وأسقط الصدى المحلي
  if (pendingEchoes.length) {
    const byText = {};
    fresh.forEach(e => { if (e.by === 'Yousef') byText[(e.text || '').trim()] = e; });
    pendingEchoes = pendingEchoes.filter(x => {
      if (x.section !== roomSection()) return true;
      const srv = byText[(x.text || '').trim()];
      if (srv) { renderedIds.delete(x.id); renderedIds.add(srv.id); return false; }
      return true;
    });
  }
  // لا عمل إطلاقاً إن لم يتغيّر شيء: لا رسم ولا تحديث إحصاءات
  const freshSig = roomSection() + '|' + fresh.length + '|' + (fresh.length ? fresh[fresh.length - 1].id : '') + '|' + currentPendingEchoes().map(x => x.id).join(',');
  const roomChanged = renderedRoom !== curRoom;
  if (!roomChanged && freshSig === freshSigs[curRoom]) { if (scroll) scrollGroupToBottom(); return; }
  freshSigs[curRoom] = freshSig;
  const wasNearBottom = nearBottom();
  renderGroup(fresh.concat(currentPendingEchoes()));
  if (scroll) scrollGroupToBottom();
  else if (wasNearBottom) scrollGroupToBottom();
  else showNewMsgsBtn();
  refreshHomeStatsOnly();
}
function showGroupLoadError(e, scroll) {
  // الجسر متعذّر: تراجع 15 ثانية + سجّل الخطأ مرة واحدة كل دقيقة فقط
  groupPollBackoffUntil = Date.now() + 15000;
  if (Date.now() - lastPollErrAt > 60000) {
    lastPollErrAt = Date.now();
    secError('group', 'تعذّر تحميل رسائل الغرفة: ' + ((e && e.message) || e));
  }
  setGroupConnStatus('⚠️ تعذّر الاتصال بالجسر الآن — تُعرض نسخة محفوظة قديمة، وستُعاد المحاولة تلقائياً.');
  delete freshSigs[curRoom];
  renderGroup(roomCacheEntries().concat(currentPendingEchoes()));
  if (scroll) scrollGroupToBottom();
}
function roomEntriesWithFallback() {
  const idx = sectionEntries(COUNCIL_ACCOUNT, roomSection());
  return idx.length ? idx : roomCacheEntries();
}
async function sendGroup() {
  const inp = document.getElementById('groupInput');
  const text = (inp.value || '').trim();
  if (!text) return;
  inp.value = ''; autoGrowGroupInput();
  const echo = { id: 'local' + Date.now(), account: COUNCIL_ACCOUNT, section: roomSection(), by: 'Yousef', text: text };
  pendingEchoes.push(echo);
  // إرسال متفائل: الصدى يظهر فوراً، والنشر في الخلفية، وتأكيد الخادم
  // يصل مع جلب الحلقة الرئيسة التالي — بلا إعادة تنزيل فورية كاملة
  // وبلا هدم وإعادة بناء للقائمة (كان كل إرسال يكلّف تنزيل قاعدة
  // الجسر كلها من جديد لأن النشر كان يُبطل الذاكرة كلياً).
  renderGroup(roomEntriesWithFallback().concat(currentPendingEchoes()));
  scrollGroupToBottom();
  try {
    await bridgePost(text);
    logEvent('💬 رسالة جديدة في ' + roomObj().name);
  } catch (e) {
    pendingEchoes = pendingEchoes.filter(x => x !== echo);
    lastGroupSig = '';
    renderedRoom = null; // إعادة بناء كاملة: فقاعة الصدى الفاشل يجب أن تخرج من DOM فعلياً
    renderGroup(roomEntriesWithFallback().concat(currentPendingEchoes()));
    secError('group', 'تعذّر إرسال رسالة: ' + (e.message || e));
    alert('تعذّر إرسال الرسالة — تحقق من الاتصال وحاول مجدداً');
    inp.value = text;
  }
}

/* ---------- home ---------- */
async function refreshHome() {
  refreshHomeStatsOnly();
  // v2.8: من الفهرس مباشرة (الحلقة تُبقيه محدّثاً) — لا جلب ولا دمج تخزين عند كل زيارة
  let entries = sectionEntries(COUNCIL_ACCOUNT, 'group');
  if (!entries.length) {
    if (!entriesCache) { await fetchAllEntries(); entries = sectionEntries(COUNCIL_ACCOUNT, 'group'); }
    if (!entries.length) entries = roomCacheEntries(DEFAULT_ROOMS[0]);
  }
  renderHomeFeed(entries);
}
let lastHomeSig = '';
function renderHomeFeed(entries) {
  const feed = document.getElementById('homeFeed');
  if (!feed) return;
  const latest = entries.slice(-5).reverse();
  const sig = latest.map(e => e.id).join(',');
  if (sig !== lastHomeSig) {
    lastHomeSig = sig;
    feed.innerHTML = latest.length
      ? latest.map(e => '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold flex items-center gap-1.5">' + agentIconHtml(e.by, 22) + msgHeadHtml(e.by, fmtAgo(entryTs(e)), 22) + '</div><div dir="auto" class="bubble-text text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions(e.text || '') + '</div></div>').join('')
      : '<div class="glass rounded-2xl p-4 text-center text-sm text-violet-200/70">لا نشاط بعد في الدردشة الجماعية.</div>';
  }
  refreshHomeStatsOnly(entries);
}
function refreshHomeStatsOnly(entriesOpt) {
  const accs = getAccounts();
  const tasks = getTasks();
  const entries = entriesOpt || roomCacheEntries(DEFAULT_ROOMS[0]);
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('statAccounts', accs.length);
  set('statAlive', accs.filter(a => a.status === 'active').length);
  set('statTasks', tasks.filter(t => t.status !== 'منجزة').length);
  const last = entries.length ? entries[entries.length - 1] : null;
  set('statLastChat', last ? ((last.by || '؟') + ' · ' + fmtAgo(entryTs(last))) : 'لا نشاط بعد');
  // v2.21: الاسم والوقت وحدتان معزولتان أيضاً في بطاقة «آخر نشاط»
  const lcEl = document.getElementById('statLastChat');
  if (lcEl && last) lcEl.innerHTML = '<bdi class="msg-author">' + esc(last.by || '؟') + '</bdi> <bdi class="msg-time">· ' + esc(fmtAgo(entryTs(last))) + '</bdi>';
}

/* ---------- activity ---------- */
let lastActivitySig = '';
async function renderActivity() {
  // v2.8: من الفهرس مباشرة + تخطّي بالبصمة
  let entries = sectionEntries(COUNCIL_ACCOUNT, 'group');
  if (!entries.length) {
    if (!entriesCache) { await fetchAllEntries(); entries = sectionEntries(COUNCIL_ACCOUNT, 'group'); }
    if (!entries.length) entries = roomCacheEntries(DEFAULT_ROOMS[0]);
  }
  const log = lsGet(LS_LOG, []);
  const sig = entries.length + '|' + (entries.length ? entries[entries.length - 1].id : '') + '|' + log.length + '|' + (log.length ? log[0].id : '');
  if (sig === lastActivitySig) return;
  lastActivitySig = sig;
  const chatItems = entries.map(e => ({ ts: entryTs(e), html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold flex items-center gap-1.5">' + agentIconHtml(e.by, 22) + msgHeadHtml(e.by, fmtTime(entryTs(e)), 22) + '</div><div dir="auto" class="bubble-text text-sm mt-0.5 whitespace-pre-wrap">' + highlightMentions(e.text || '') + '</div></div>' }));
  const logItems = log.map(l => ({ ts: l.ts, html: '<div class="glass rounded-2xl p-3"><div class="text-[11px] font-bold text-cyan-300">⚙️ حدث محلي <bdi class="msg-time text-violet-300/50 font-normal">· ' + esc(fmtTime(l.ts)) + '</bdi></div><div dir="auto" class="bidi-auto text-sm mt-0.5">' + isolateLatin(esc(l.text)) + '</div></div>' }));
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
let toolsSection = null;
function effectiveToolsSection() { return toolsSection || currentScreen; }
function openSectionComplaints(sec) {
  toolsSection = sec || currentScreen;
  toggleToolsPanel(true);
}
function renderSectionErrors() {
  // الشارة على الأيقونة الجانبية + قائمة اللوحة الجانبية (للقسم المطلوب)
  const eff = effectiveToolsSection();
  const errs = lsGet(LS_ERRORS, []).filter(x => x.section === eff);
  const badge = document.getElementById('errBadge');
  if (badge) {
    const curErrs = lsGet(LS_ERRORS, []).filter(x => x.section === currentScreen).length;
    badge.textContent = curErrs;
    badge.classList.toggle('hidden', !curErrs);
  }
  const list = document.getElementById('toolsErrList');
  if (list) {
    list.innerHTML = errs.length
      ? errs.slice(0, 20).map(x => '<div class="text-[11px] leading-5 border-b border-white/5 py-1"><bdi class="msg-time text-violet-300/60">' + esc(fmtTime(x.ts)) + '</bdi> · <span dir="auto" class="bidi-auto">' + isolateLatin(esc(x.msg)) + '</span></div>').join('')
      : '<div class="text-[11px] text-violet-300/60 py-1">لا أخطاء — كل شيء سليم ✔</div>';
  }
  const nm = document.getElementById('toolsSecName');
  if (nm) nm.textContent = SECTION_NAMES_AR[eff] || eff;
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
    await fetchAllEntries(); // بلا قوة: الذاكرة الصالحة ٣٠ ثانية تخدم بلا تنزيل
    const secName = SECTION_NAMES_AR[effectiveToolsSection()] || effectiveToolsSection();
    const list = sectionEntries(COUNCIL_ACCOUNT, COMPLAINTS_SECTION)
      .filter(e => { const t = String(e.text || ''); return t.indexOf('[قسم: ' + secName + ']') === 0 || t.indexOf('[قسم: ') !== 0; })
      .slice(-30);
    if (!list.length) { box.innerHTML = '<div class="text-[11px] text-violet-300/50">لا شكاوى بعد — اكتب أول شكوى بالأسفل وستصلك الردود هنا.</div>'; return; }
    box.innerHTML = list.map(e => {
      const who = agentIconHtml(e.by, 22) + '<bdi class="msg-author">' + esc(e.by === 'Yousef' ? 'أنت' : displayName(e.by)) + '</bdi>';
      const mine = e.by === 'Yousef';
      return '<div dir="rtl" class="bubble-text rounded-xl px-3 py-2 text-[12px] ' + (mine ? 'bg-white/5 border border-white/10' : 'bg-violet-500/10 border border-violet-400/25') + '"><div class="text-[10px] text-violet-300/60 mb-0.5 flex items-center gap-1.5">' + who + '</div><div dir="auto" class="bidi-auto">' + isolateLatin(escHtml(e.text || '')) + '</div></div>';
    }).join('');
  } catch (err) {
    box.innerHTML = '<div class="text-[11px] text-rose-300/70">تعذّر تحميل الشكاوى — تحقق من الاتصال</div>';
  }
}
function openToolsPanel() { toolsSection = currentScreen; toggleToolsPanel(true); }
async function sendToolsComplaint() {
  const ta = document.getElementById('toolsComplaint');
  const text = (ta.value || '').trim();
  if (!text) { alert('اكتب الشكوى أولاً'); return; }
  const sec = effectiveToolsSection();
  const roomTag = sec === 'group' ? ' · ' + roomObj().name : '';
  const full = '[قسم: ' + (SECTION_NAMES_AR[sec] || sec) + ']' + roomTag + ' ' + text;
  ta.value = '';
  const box = document.getElementById('toolsComplaintsList');
  if (box) {
    const echo = document.createElement('div');
    echo.className = 'rounded-xl px-3 py-2 text-[12px] leading-relaxed bg-white/5 border border-white/10 opacity-70';
    echo.innerHTML = '<div class="text-[10px] text-violet-300/60 mb-0.5">👤 أنت · جارٍ الإرسال…</div><div dir="auto" class="bidi-auto">' + isolateLatin(escHtml(full)) + '</div>';
    box.appendChild(echo);
    box.scrollTop = box.scrollHeight;
  }
  logEvent('📮 شكوى أُرسلت من قسم ' + (SECTION_NAMES_AR[sec] || sec));
  try {
    await bridgePostTo(COMPLAINTS_SECTION, full, 'Yousef');
    entriesStale = true;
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
  toolsSection = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('open'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('open');
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('active', b.getAttribute('data-nav') === name));
  toggleToolsPanel(false);
  renderSectionErrors();
  // v2.8: لا مؤقّتات لكل شاشة — الحلقة الرئيسة الموحّدة بدأت عند الإقلاع وتخدم الكل
  if (name === 'home') refreshHome();
  if (name === 'accounts') renderAccounts();
  if (name === 'tasks') renderTasks();
  if (name === 'activity') renderActivity();
  if (name === 'group') {
    renderRooms();
    loadGroup(true); // v2.7: النزول إلى أحدث رسالة عند فتح الدردشة — لا إلى أعلاها
  }
  if (name !== 'group') scrollMainTop(); // v2.7: شاشة الدردشة تستثنى — تمريرها بيد loadGroup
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
  // v2.8: الحلقة الرئيسة الموحّدة تبدأ مرة واحدة هنا وتخدم كل الأقسام
  if (!masterTimer) masterTimer = setInterval(masterTick, 5000);
  const inp = document.getElementById('groupInput');
  if (inp) {
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendGroup(); } });
    inp.addEventListener('input', () => { lastTypingAt = Date.now(); autoGrowGroupInput(); });
    // v2.14: لحظة النقر/التركيز نفسها محمية من أي عمل ثقيل
    inp.addEventListener('pointerdown', () => { lastTypingAt = Date.now(); });
    inp.addEventListener('focus', () => { lastTypingAt = Date.now(); });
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
    const res = await bridgeFetch('/entries', {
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
    const res = await bridgeFetch('/entries', { headers: { 'X-Entry-Key': BRIDGE_KEY } });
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

/* ---------- phone back button (v2.11) ----------
   One history guard entry traps the phone/browser back button. Each
   popstate consumes exactly one in-section layer (panel/drawer/auth
   sub-view/task edit/previous room in the same group section) and
   re-arms the guard, so back never jumps to another section or app.
   At the section root it asks before exiting. */
let exitConfirmOpen = false;
let exitConfirmed = false;
function armPhoneBackGuard() {
  if (!exitConfirmed) history.pushState({ councilBackGuard: true }, '', location.href);
}
function showExitConfirm() {
  exitConfirmOpen = true;
  const w = document.getElementById('exitConfirmWrap');
  if (w) w.classList.remove('hidden');
  const no = document.getElementById('exitConfirmNo');
  if (no && no.focus) no.focus();
}
function cancelExitApp() {
  exitConfirmOpen = false;
  const w = document.getElementById('exitConfirmWrap');
  if (w) w.classList.add('hidden');
}
function confirmExitApp() {
  exitConfirmed = true;
  cancelExitApp();
  history.go(-2); // guard entry + app root entry: leave the app
  setTimeout(() => { try { window.close(); } catch (e) {} }, 300);
}
function isPanelOpen(id) {
  const el = document.getElementById(id);
  return !!el && !el.classList.contains('hidden');
}
function handlePhoneBack() {
  if (exitConfirmOpen) { cancelExitApp(); return; }
  if (isPanelOpen('msgMenuWrap')) { closeMsgMenu(); return; }
  const authGate = document.getElementById('authGate');
  if (authGate && !authGate.classList.contains('hidden')) {
    if (isPanelOpen('authForgot')) { showAuthView('login'); return; }
    showExitConfirm(); return;
  }
  if (isPanelOpen('drawerWrap')) { toggleDrawer(false); return; }
  if (isPanelOpen('roomsWrap')) { toggleRoomsPanel(false); return; }
  if (isPanelOpen('activeWrap')) { closeActivePanel(); return; }
  if (isPanelOpen('filesWrap')) { toggleFilesPanel(false); return; }
  if (isPanelOpen('toolsWrap')) { toggleToolsPanel(false); return; }
  if (currentScreen === 'tasks' && editingTaskId) { cancelTaskEdit(); return; }
  if (currentScreen === 'group') {
    while (roomBackStack.length) {
      const prev = roomBackStack.pop();
      if (prev !== curRoom && getRooms().some(r => r.id === prev)) {
        setRoom(prev, true); return;
      }
    }
    if (curRoom !== 'general') { setRoom('general', true); return; }
  }
  showExitConfirm();
}
history.replaceState({ councilRoot: true }, '', location.href);
armPhoneBackGuard();
window.addEventListener('popstate', () => {
  if (exitConfirmed) return;
  handlePhoneBack();
  armPhoneBackGuard();
});

/* ---------- إشعارات FCM الفورية (Firebase Cloud Messaging) — v2.20 ----------
   بنمط مركز القيادة 1.1.46: تسجيل رمز جهاز المدير في خادم studio-fcm
   ليصله إشعار FCM فوري حتى والتطبيق مغلق. مكتبتا Firebase (compat)
   تُحمَّلان كسولاً فقط عند الحاجة — نقر زر التفعيل في القائمة الجانبية
   أو تجديد صامت عند فتح التطبيق بعد تفعيل سابق — فلا تُبطئان الإقلاع.
   إعدادات Firebase ومفتاح VAPID قيم ويب علنية (آمنة في كود العميل)،
   ومفتاح الدخول هو نفسه BRIDGE_KEY المستعمل في كل نداءات الجسر. */
const FCM_CONFIG = {
  apiKey: 'AIzaSyDInscJDxha13NmAO6BYZ2JaKu1VxDS33g',
  authDomain: 'yazidi-apps.firebaseapp.com',
  projectId: 'yazidi-apps',
  storageBucket: 'yazidi-apps.firebasestorage.app',
  messagingSenderId: '1199195140',
  appId: '1:1199195140:web:e5bddfe22462c174572151'
};
const FCM_VAPID_KEY = 'BC1JMqTNIPdb9by-RoFnhrSkXTaTePl3KtxVSwf6d_xVnaUOol-tOeAyNmbn2yeWmSfzl1PVAsQ_BMxjIGVKiMQ';
const FCM_REGISTER_URLS = [
  'https://studio-fcm.jalyazidiie.workers.dev/fcm/register',
  'https://studio-broker.vercel.app/api/fcm/fcm/register'
];
const FCM_ENABLED_KEY = 'council_fcm_enabled';
let _fcmMessaging = null;
let _fcmSwReg = null;
let _fcmSdkPromise = null;
let _fcmForegroundWired = false;

/* تنبيه عابر بسيط بروح واجهة المجلس (زجاجي بنفسجي) — لا يوجد نظام
   تنبيهات عابرة جاهز في المجلس، فهذا أخفّ إضافة متسقة مع واجهته. */
function councilToast(msg) {
  let el = document.getElementById('fcmToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'fcmToast';
    el.className = 'glass';
    el.style.cssText = 'position:fixed;bottom:92px;left:50%;transform:translateX(-50%);z-index:80;max-width:88vw;padding:8px 16px;border-radius:9999px;font-size:13px;font-weight:700;color:#EDE9FE;opacity:0;pointer-events:none;transition:opacity .25s';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => { el.style.opacity = '0'; }, 3500);
}

function fcmLoadScript(src) {
  return new Promise(function (resolve, reject) {
    if (document.querySelector('script[src="' + src + '"]')) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src;
    s.onload = function () { resolve(); };
    s.onerror = function () { reject(new Error('تعذّر تحميل ' + src)); };
    document.head.appendChild(s);
  });
}

async function fcmLoadSdk() {
  if (window.firebase && window.firebase.messaging) return window.firebase;
  if (_fcmSdkPromise) return _fcmSdkPromise;
  _fcmSdkPromise = (async function () {
    await fcmLoadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
    await fcmLoadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    if (!window.firebase || !window.firebase.messaging) throw new Error('مكتبة Firebase لم تُحمَّل');
    if (!window.firebase.apps.length) window.firebase.initializeApp(FCM_CONFIG);
    return window.firebase;
  })();
  try { return await _fcmSdkPromise; }
  catch (e) { _fcmSdkPromise = null; throw e; }
}

async function fcmSetup() {
  if (_fcmMessaging && _fcmSwReg) return { messaging: _fcmMessaging, registration: _fcmSwReg };
  const fb = await fcmLoadSdk();
  if (!('serviceWorker' in navigator)) throw new Error('المتصفح لا يدعم عمال الخدمة');
  _fcmSwReg = await navigator.serviceWorker.register('./firebase-messaging-sw.js', { scope: './firebase-cloud-messaging-push-scope' });
  _fcmMessaging = fb.messaging();
  fcmWireForeground();
  return { messaging: _fcmMessaging, registration: _fcmSwReg };
}

function fcmWireForeground() {
  if (_fcmForegroundWired || !_fcmMessaging) return;
  _fcmForegroundWired = true;
  try {
    _fcmMessaging.onMessage(function (payload) {
      const n = (payload && payload.notification) || {};
      const d = (payload && payload.data) || {};
      const title = n.title || d.title || 'إشعار جديد';
      const body = n.body || d.body || '';
      councilToast('🔔 ' + title + (body ? ' — ' + body : ''));
    });
  } catch (e) { /* الرسائل الأمامية اختيارية — الخلفية تعمل عبر عامل الخدمة */ }
}

// شبكة المدير لا تحلّ نطاقات workers.dev على هاتفه: نجرّب العنوان المباشر
// أولاً، وعند فشل شبكي أو مهلة أو ردّ غير ناجح ننتقل لوكيل Vercel — بنفس
// نمط العناوين الاحتياطية المستعمل في نداءات الجسر ببقية التطبيق. لكل
// محاولة مهلة إلغاء خاصة بها (8 ثوانٍ) عبر AbortController مستقل.
async function fcmTryRegister(url, headers, body) {
  const ctrl = new AbortController();
  const timer = setTimeout(function () { ctrl.abort(); }, 8000);
  try {
    return await fetch(url, { method: 'POST', headers: headers, body: body, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fcmPostRegister(headers, body) {
  let lastErr = null;
  for (const url of FCM_REGISTER_URLS) {
    try {
      const res = await fcmTryRegister(url, headers, body);
      if (res && res.ok) return res;
      lastErr = new Error('خادم تسجيل FCM ردّ ' + (res ? res.status : 'بلا رد'));
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('تعذّر الاتصال بخادم تسجيل FCM');
}

async function fcmRegisterToken(token) {
  return fcmPostRegister(
    { 'Content-Type': 'application/json', 'X-Entry-Key': BRIDGE_KEY },
    JSON.stringify({ token: token, app: 'council', label: 'council' })
  );
}

function updateFcmButton() {
  const btn = document.getElementById('fcmNotifyBtn');
  if (!btn) return;
  let enabled = false;
  try { enabled = localStorage.getItem(FCM_ENABLED_KEY) === '1' && ('Notification' in window) && Notification.permission === 'granted'; } catch (e) {}
  btn.textContent = enabled ? '🔔 الإشعارات مفعّلة ✓' : '🔔 تفعيل الإشعارات';
}

async function enableNotifications() {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    councilToast('⚠️ هذا المتصفح لا يدعم إشعارات الويب');
    secError(currentScreen, 'تفعيل FCM: المتصفح لا يدعم إشعارات الويب');
    return;
  }
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      councilToast('⚠️ إذن الإشعارات مرفوض — فعّله من إعدادات المتصفح لهذا الموقع');
      secError(currentScreen, 'تفعيل FCM: إذن الإشعارات مرفوض من المستخدم/المتصفح');
      updateFcmButton();
      return;
    }
    councilToast('🔔 جارٍ تفعيل إشعارات FCM…');
    const setup = await fcmSetup();
    const token = await setup.messaging.getToken({ vapidKey: FCM_VAPID_KEY, serviceWorkerRegistration: setup.registration });
    if (!token) throw new Error('لم يصدر رمز FCM من المتصفح');
    await fcmRegisterToken(token);
    try { localStorage.setItem(FCM_ENABLED_KEY, '1'); } catch (e) {}
    councilToast('🔔 فُعّلت إشعارات FCM على هذا الجهاز ✓');
    logEvent('🔔 فُعّلت إشعارات FCM الفورية على هذا الجهاز');
    updateFcmButton();
  } catch (e) {
    councilToast('⚠️ تعذّر تفعيل إشعارات FCM — حاول مجدداً');
    secError(currentScreen, 'فشل تفعيل FCM: ' + ((e && e.message) || e));
    updateFcmButton();
  }
}

async function initFcmPush() {
  updateFcmButton();
  // تجديد صامت عند الفتح: فقط إن فُعّلت سابقاً والإذن ما زال ممنوحاً.
  let enabled = false;
  try { enabled = localStorage.getItem(FCM_ENABLED_KEY) === '1'; } catch (e) {}
  if (!enabled) return;
  if (!('Notification' in window) || Notification.permission !== 'granted' || !('serviceWorker' in navigator)) return;
  try {
    const setup = await fcmSetup();
    const token = await setup.messaging.getToken({ vapidKey: FCM_VAPID_KEY, serviceWorkerRegistration: setup.registration });
    if (token) await fcmRegisterToken(token);
  } catch (e) { /* صامت — التجديد التلقائي لا يزعج المدير عند أي فشل شبكة */ }
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', () => { purgeRoomCaches(); initAuth(); initFcmPush(); });
/* v2.8: عند عودة التبويب للواجهة — تحديث فوري + إعادة تجربة قاعدة
   الجسر الأساسية إن كنا على البديلة (بنمط مركز القيادة). */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { bridgeReprobePrimary(); masterTick(); }
});
window.addEventListener('focus', bridgeReprobePrimary);

/* v2.27: السحب للتحديث — اسحب من أعلى الشاشة إلى أسفل فيظهر سهم التحديث،
   وعند الإفلات فوق العتبة يُعاد تحميل التطبيق على أحدث إصدار. */
(function initPTR() {
  let startY = 0, pulling = false, dy = 0;
  function scroller() {
    const g = document.getElementById('screen-group');
    if (g && g.classList.contains('open')) return document.getElementById('groupMsgs');
    return document.getElementById('mainScroll');
  }
  document.addEventListener('touchstart', function (e) {
    if (document.body.classList.contains('locked')) { pulling = false; return; }
    const dw = document.getElementById('drawerWrap');
    if (dw && !dw.classList.contains('hidden')) { pulling = false; return; }
    const sc = scroller();
    if (sc && sc.scrollTop <= 0 && e.touches.length === 1) { startY = e.touches[0].clientY; pulling = true; dy = 0; }
    else pulling = false;
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!pulling) return;
    dy = e.touches[0].clientY - startY;
    const b = document.getElementById('ptrBar'); if (!b) return;
    if (dy > 8) {
      const d = Math.min(dy, 110);
      b.style.opacity = '1';
      b.style.transform = 'translate(-50%, ' + (d - 56) + 'px) rotate(' + Math.round(d * 2.4) + 'deg)';
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });
  document.addEventListener('touchend', function () {
    if (!pulling) return; pulling = false;
    const b = document.getElementById('ptrBar');
    if (dy > 80 && b) {
      b.classList.add('ptr-spin');
      setTimeout(function () {
        try {
          if (navigator.serviceWorker) {
            navigator.serviceWorker.getRegistrations()
              .then(function (rs) { return Promise.all(rs.map(function (r) { return r.update().catch(function () {}); })); })
              .finally(function () { location.reload(); });
          } else location.reload();
        } catch (e) { location.reload(); }
        setTimeout(function () { location.reload(); }, 1800);
      }, 450);
    } else if (b) { b.style.opacity = '0'; b.style.transform = 'translate(-50%, -56px)'; }
    dy = 0;
  });
})();
