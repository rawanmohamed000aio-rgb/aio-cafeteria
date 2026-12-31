/* فيديو استرشادي لطريقة استخدام الموقع — يظهر في الصفحة الرئيسية بس.
   ملف مستقل عشان مايتلمسش كود الصفحات التانية. */
(function () {
  'use strict';
  var VIDEO = '/site-guide.mp4';
  var POSTER = '/site-guide-poster.jpg';

  var CSS = [
    '#guideSection{padding:56px 0 64px;background:var(--blue-50,#f2f7fd)}',
    '#guideSection .guide__frame{width:min(330px,88vw);margin:0 auto;background:#000;border-radius:20px;overflow:hidden;box-shadow:var(--sh-3,0 18px 50px rgba(10,39,73,.16));border:1px solid rgba(10,39,73,.08)}',
    '#guideSection .guide__frame video{display:block;width:100%;height:auto;background:#000}',
    '#guideSection .guide__note{margin:14px 0 0;text-align:center;color:var(--muted,#63788f);font-size:13.5px}',
    '@media(max-width:520px){#guideSection{padding:40px 0 48px}#guideSection .sec__head{margin-bottom:22px}}'
  ].join('\n');

  function isHome() {
    var h = (location.hash || '#/').split('?')[0];
    return h === '#/' || h === '#' || h === '';
  }

  function build() {
    var sec = document.createElement('section');
    sec.className = 'sec';
    sec.id = 'guideSection';
    var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/>' +
      '<path d="M10 8.4l6 3.6-6 3.6z"/></svg>';
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="sec__head">' +
          '<span class="sec__icon">' + icon + '</span>' +
          '<h2>كيف تستخدم الموقع؟</h2>' +
          '<p>فيديو قصير يشرح خطوة بخطوة طريقة استخدام الموقع: القائمة، طبق اليوم، حجز الطاولة، والطلب.</p>' +
        '</div>' +
        '<div class="guide__frame">' +
          '<video controls playsinline preload="metadata" poster="' + POSTER + '" width="1080" height="1920">' +
            '<source src="' + VIDEO + '" type="video/mp4">' +
            'المتصفح بتاعك مايدعمش تشغيل الفيديو.' +
          '</video>' +
        '</div>' +
        '<p class="guide__note">اضغط على زر التشغيل لمشاهدة الشرح خطوة بخطوة.</p>' +
      '</div>';
    return sec;
  }

  function ensure() {
    var app = document.getElementById('app');
    if (!app) return;
    var has = document.getElementById('guideSection');
    if (!isHome()) { if (has) has.remove(); return; }
    if (!app.children.length) return;
    if (has) { if (has.previousElementSibling !== app.firstElementChild) app.insertBefore(has, app.firstElementChild.nextSibling); return; }
    var hero = app.firstElementChild;
    if (hero && hero.nextSibling) app.insertBefore(build(), hero.nextSibling);
    else app.appendChild(build());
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
