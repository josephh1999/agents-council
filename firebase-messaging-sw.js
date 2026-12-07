/* firebase-messaging-sw.js — عامل خدمة إشعارات FCM (Firebase Cloud Messaging)
   للحسابات المتعددة - مجلس الوكلاء (v2.20).
   يعمل بنطاق FCM الخاص (firebase-cloud-messaging-push-scope) بجانب عامل
   الخدمة الرئيسي sw.js دون أي تعارض بينهما: هذا العامل لرسائل FCM في
   الخلفية فقط، والرئيسي لذاكرة التطبيق.
   إعدادات Firebase هنا قيم ويب علنية (آمنة في كود العميل). */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyDInscJDxha13NmAO6BYZ2JaKu1VxDS33g',
  authDomain: 'yazidi-apps.firebaseapp.com',
  projectId: 'yazidi-apps',
  storageBucket: 'yazidi-apps.firebasestorage.app',
  messagingSenderId: '1199195140',
  appId: '1:1199195140:web:e5bddfe22462c174572151'
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  const title = n.title || d.title || 'الحسابات المتعددة - مجلس الوكلاء';
  const options = {
    body: n.body || d.body || '',
    icon: './icon-192.png',
    badge: './icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    data: { url: d.url || d.link || './' }
  };
  return self.registration.showNotification(title, options);
});

/* الضغط على إشعار FCM يركّز نافذة المجلس المفتوحة أو يفتحه. */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].url.indexOf('agents-council') > -1 && 'focus' in list[i]) return list[i].focus();
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
