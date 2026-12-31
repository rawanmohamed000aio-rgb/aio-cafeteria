/* فيديوهات استرشادية للموقع:
   1) فيديو في الصفحة الرئيسية يشرح استخدام الموقع للموظفين.
   2) فيديو في لوحة التحكم يشرح اللوحة للمسؤول.
   ملف مستقل عشان مايتلمسش كود الصفحات التانية. */
(function () {
  'use strict';
  var HOME_VIDEO = '/site-guide-v2.mp4';
  var HOME_POSTER = '/site-guide-v2-poster.jpg';
  var OPTIONS_VIDEO = '/site-options.mp4';
  var OPTIONS_POSTER = '/site-options-poster.jpg';
  /* فيديوهات الصفحة الرئيسية متوقفة لحد ما تختار: الملفات موجودة في public/
     وجاهزة، وبيكفي تحويل العلم ده لـ true عشان ترجع تاني. */
  var SHOW_HOME_GUIDE = false;
  var SHOW_OPTIONS = false;
  var ADMIN_VIDEO = '/admin-walkthrough.mp4';
  var ADMIN_POSTER = '/admin-walkthrough-poster.jpg';

  var CSS = [
    /* ---------- فيديو الصفحة الرئيسية ---------- */
    '.guideBlock{padding:56px 0 64px;background:var(--blue-50,#f2f7fd)}',
    '.guideBlock--alt{background:#fff;border-top:1px solid var(--line,#dfe8f2)}',
    '.guideBlock .guide__frame{width:min(330px,88vw);margin:0 auto;background:#000;border-radius:20px;overflow:hidden;box-shadow:var(--sh-3,0 18px 50px rgba(10,39,73,.16));border:1px solid rgba(10,39,73,.08)}',
    '.guideBlock .guide__frame video{display:block;width:100%;height:auto;background:#000}',
    '.guideBlock .guide__note{margin:14px 0 0;text-align:center;color:var(--muted,#63788f);font-size:13.5px}',
    '@media(max-width:520px){.guideBlock{padding:40px 0 48px}.guideBlock .sec__head{margin-bottom:22px}}',
    /* ---------- فيديو لوحة التحكم ---------- */
    '.aguide{margin:18px 0 0;background:#fff;border:1px solid var(--line,#dfe8f2);border-radius:var(--r-lg,20px);box-shadow:var(--sh-1,0 2px 8px rgba(10,39,73,.05));overflow:hidden}',
    '.aguide>summary{display:flex;align-items:center;gap:14px;padding:12px 16px;cursor:pointer;list-style:none;outline-offset:-3px}',
    '.aguide>summary::-webkit-details-marker{display:none}',
    '.aguide>summary::marker{content:""}',
    '.aguide__thumb{position:relative;width:62px;height:62px;border-radius:12px;overflow:hidden;flex:0 0 auto;background:#0a2749}',
    '.aguide__thumb img{width:100%;height:100%;object-fit:cover;object-position:center}',
    '.aguide__play{position:absolute;inset:0;display:grid;place-items:center;color:#fff;background:rgba(6,26,51,.42)}',
    '.aguide__play svg{width:26px;height:26px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))}',
    '.aguide__txt{min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.aguide__txt b{font-size:15px;color:#0a2749;font-weight:800}',
    '.aguide__txt span{font-size:12.5px;color:#63788f;line-height:1.5}',
    '.aguide__chev{margin-inline-start:auto;color:#63788f;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#f2f7fd;transition:transform .2s}',
    '.aguide__chev svg{width:18px;height:18px}',
    '.aguide[open] .aguide__chev{transform:rotate(180deg)}',
    '.aguide__body{padding:2px 16px 18px;display:flex;flex-direction:column;align-items:center;gap:10px;border-top:1px solid #edf3f9}',
    '.aguide__frame{width:min(320px,86vw);margin-top:16px;background:#000;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(10,39,73,.08)}',
    '.aguide__frame video{display:block;width:100%;height:auto;background:#000}',
    '.aguide__note{margin:0;text-align:center;font-size:12.5px;color:#c9761a;max-width:46ch}',
    '@media(max-width:520px){.aguide>summary{gap:11px;padding:10px 12px}.aguide__thumb{width:52px;height:52px;border-radius:10px}.aguide__txt b{font-size:14px}.aguide__txt span{font-size:11.5px}.aguide__body{padding:2px 12px 16px}}'
  ].join('\n');

  var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var CHEV_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function isHome() {
    var h = (location.hash || '#/').split('?')[0];
    return h === '#/' || h === '#' || h === '';
  }

  function buildHome() {
    var sec = document.createElement('section');
    sec.className = 'sec guideBlock';
    sec.id = 'guideSection';
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="sec__head">' +
          '<span class="sec__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.4l6 3.6-6 3.6z"/></svg></span>' +
          '<h2>كيف تستخدم الموقع؟</h2>' +
          '<p>فيديو قصير يشرح خطوة بخطوة طريقة استخدام الموقع: القائمة، طبق اليوم، حجز الطاولة، والطلب.</p>' +
        '</div>' +
        '<div class="guide__frame">' +
          '<video controls playsinline preload="metadata" poster="' + HOME_POSTER + '" width="1080" height="1920">' +
            '<source src="' + HOME_VIDEO + '" type="video/mp4">' +
            'المتصفح بتاعك مايدعمش تشغيل الفيديو.' +
          '</video>' +
        '</div>' +
        '<p class="guide__note">اضغط على زر التشغيل لمشاهدة الشرح خطوة بخطوة.</p>' +
      '</div>';
    return sec;
  }

  function buildOptions() {
    var sec = document.createElement('section');
    sec.className = 'sec guideBlock guideBlock--alt';
    sec.id = 'optionsSection';
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="sec__head">' +
          '<span class="sec__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h18"/><path d="M5 13a7 7 0 0 1 14 0"/><path d="M2 17h20"/><path d="M12 6V4"/></svg></span>' +
          '<h2>الخيارات الجديدة: كافيتيريا أو تيك أواي</h2>' +
          '<p>فيديو قصير يشرح الخيارين في صفحة الحجز: تناول الطعام في الكافتيريا مع حجز طاولة، أو استلام الطلب تيك أواي لشخص واحد دون حجز طاولة.</p>' +
        '</div>' +
        '<div class="guide__frame">' +
          '<video controls playsinline preload="metadata" poster="' + OPTIONS_POSTER + '" width="1080" height="1920">' +
            '<source src="' + OPTIONS_VIDEO + '" type="video/mp4">' +
            'المتصفح بتاعك مايدعمش تشغيل الفيديو.' +
          '</video>' +
        '</div>' +
        '<p class="guide__note">اضغط على زر التشغيل لمشاهدة شرح الخيارين.</p>' +
      '</div>';
    return sec;
  }

  function buildAdmin() {
    var box = document.createElement('details');
    box.className = 'aguide';
    box.id = 'adminGuide';
    box.innerHTML =
      '<summary>' +
        '<span class="aguide__thumb"><img src="' + ADMIN_POSTER + '" alt="">' +
          '<span class="aguide__play">' + PLAY_ICON + '</span></span>' +
        '<span class="aguide__txt"><b>فيديو استرشادي للوحة التحكم</b>' +
          '<span>شرح خطوة بخطوة لكل تبويب، اضغط لتشغيل الفيديو</span></span>' +
        '<span class="aguide__chev">' + CHEV_ICON + '</span>' +
      '</summary>' +
      '<div class="aguide__body"><div class="aguide__frame">' +
        '<video controls playsinline preload="none" poster="' + ADMIN_POSTER + '" width="1080" height="1920">' +
          '<source src="' + ADMIN_VIDEO + '" type="video/mp4">المتصفح بتاعك مايدعمش تشغيل الفيديو.</video>' +
        '</div><p class="aguide__note">الأرقام اللي في الفيديو تجريبية للشرح بس، مش طلبات حقيقية.</p></div>';
    return box;
  }

  function ensureHome(app) {
    var guide = document.getElementById('guideSection');
    var options = document.getElementById('optionsSection');
    if (!isHome() || !SHOW_HOME_GUIDE) {
      if (guide) guide.remove();
      if (options) options.remove();
      return;
    }
    if (options && !SHOW_OPTIONS) options.remove();
    if (!app.children.length) return;
    var after = app.firstElementChild;
    var blocks = [['guideSection', buildHome]];
    if (SHOW_OPTIONS) blocks.push(['optionsSection', buildOptions]);
    for (var i = 0; i < blocks.length; i++) {
      var el = document.getElementById(blocks[i][0]) || blocks[i][1]();
      if (el.previousElementSibling !== after) after.parentNode.insertBefore(el, after.nextSibling);
      after = el;
    }
  }

  function ensureAdmin(app) {
    var has = document.getElementById('adminGuide');
    var bar = app.querySelector('.admin-bar');
    if (!bar) { if (has) has.remove(); return; }
    if (has) {
      if (has.previousElementSibling !== bar) bar.parentNode.insertBefore(has, bar.nextSibling);
      return;
    }
    bar.parentNode.insertBefore(buildAdmin(), bar.nextSibling);
  }

  function ensure() {
    var app = document.getElementById('app');
    if (!app) return;
    ensureHome(app);
    ensureAdmin(app);
  }

  function boot() {
    var style = document.createElement('style');
    style.id = 'guideStyle';
    style.textContent = CSS;
    document.head.appendChild(style);
    var app = document.getElementById('app');
    if (!app) return;
    new MutationObserver(function () { ensure(); }).observe(app, { childList: true });
    window.addEventListener('hashchange', function () { setTimeout(ensure, 0); });
    ensure();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
