/* ---------- home ---------- */
function viewHome(el){
  const s=Api.settings(),t=Api.today(),w=Api.weekly();
  el.innerHTML=
  '<section class="hero"><div class="hero__bg" style="background-image:url('+imgOf('hero')+')"></div>'+
    '<div class="hero__in"><span class="hero__kicker">'+ico('heart')+' أهلاً وسهلاً في</span>'+
      '<h1>كافتيريا الشركة</h1>'+
      '<p class="hero__sub">أكل لذيذ .. طاقة أفضل</p>'+
      '<div class="hero__cta"><a class="btn btn--gold btn--lg" href="#/menu">اطلب من القائمة</a>'+
        '<a class="btn btn--ghost btn--lg" href="#/today" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.35)">طبق اليوم</a></div>'+
      '<div class="hero__feats">'+
        '<span class="feat-chip">'+ico('smile')+'مذاق مميز</span>'+
        '<span class="feat-chip">'+ico('leaf')+'مكونات صحية</span>'+
        '<span class="feat-chip">'+ico('chef')+'جودة عالية</span>'+
        '<span class="feat-chip">'+ico('utensils')+'أطعمة طازجة</span></div>'+
    '</div></section>'+

  '<section class="sec"><div class="wrap">'+
    '<div class="sec__head"><span class="sec__icon">'+ico('chef')+'</span>'+
      '<h2>مواعيد عمل الكافتيريا</h2>'+
      '<p>نقدم لكم وجبات لذيذة طوال أيام الأسبوع من الأحد إلى الخميس</p></div>'+
    '<div class="info-grid">'+
      '<div class="info-card"><div class="info-card__ico">'+ico('clock')+'</div><h3>ساعات العمل</h3>'+
        '<span class="info-card__val">'+ico('clock')+'<span dir="ltr">'+esc(s.hours)+'</span></span></div>'+
      '<div class="info-card"><div class="info-card__ico">'+ico('coffee')+'</div><h3>وقت الفطار</h3>'+
        '<span class="info-card__val">'+ico('clock')+'<span dir="ltr">'+esc(s.breakfast)+'</span></span></div>'+
      '<div class="info-card"><div class="info-card__ico">'+ico('tray')+'</div><h3>وقت الغداء</h3>'+
        '<span class="info-card__val">'+ico('clock')+'<span dir="ltr">'+esc(s.lunch)+'</span></span></div>'+
    '</div>'+
    '<div class="pill-note"><span>'+ico('calendar')+'من الأحد إلى الخميس فقط</span></div>'+
  '</div></section>'+

  '<section class="band"><div class="band__bg" style="background-image:url('+imgOf(t.img)+')"></div>'+
    '<div class="band__in"><div style="flex:1;min-width:260px">'+
      '<span class="hero__kicker">'+ico('sparkle')+' طبق اليوم</span>'+
      '<h2 style="margin-top:8px">'+esc(t.title)+'</h2>'+
      '<p>'+esc(t.desc)+'</p></div>'+
      '<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">'+
        '<div style="background:#fff;color:var(--navy-800);border-radius:16px;padding:10px 18px;font-weight:800;font-size:22px">'+money(t.price)+' <small style="font-size:12px;color:var(--muted)">ج.م</small></div>'+
        '<a class="btn btn--gold" href="#/today">اعرف تفاصيل الطبق</a></div></div></section>'+

  '<section class="sec sec--alt"><div class="wrap">'+
    '<div class="sec__head"><span class="sec__icon">'+ico('calendar')+'</span>'+
      '<h2>الوجبات الأسبوعية</h2><p>قائمة متجددة كل يوم من الأحد إلى الخميس</p></div>'+
    '<div class="week-grid">'+w.map(d=>'<a class="wday" href="#/weekly">'+
      '<div class="wday__head">'+esc(d.day)+'</div>'+
      '<div class="wday__img"><img src="'+imgOf(d.img)+'" alt="'+esc(d.main)+'"></div>'+
      '<div class="wday__body"><div class="wday__name">'+esc(d.main)+'</div></div></a>').join('')+'</div>'+
    '<div style="text-align:center;margin-top:26px"><a class="btn btn--ghost" href="#/weekly">كل الوجبات والمكونات</a></div>'+
  '</div></section>'+

  '<section class="band" style="background:var(--blue-50)"><div class="band__in">'+
    '<div style="flex:1;min-width:260px"><h2 style="color:var(--navy-800)">وجباتك المفضلة في مكان واحد</h2>'+
    '<p style="color:var(--muted)">اطلب من أي مكان، اختار طريقة الاستلام والدفع، وهيوصلك رقم طلبك فوراً. ورأيك يساعدنا نطوّر القائمة.</p></div>'+
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn--blue" href="#/order">تسجيل طلب</a>'+
    '<a class="btn btn--ghost" href="#/poll">شاركنا رأيك</a></div></div></section>';
}

/* ---------- menu ---------- */
let menuState={cat:'all',q:''};
function viewMenu(el){
  const cats=CATS,items=Api.items().filter(i=>i.active);
  el.innerHTML=
  '<section class="phero"><div class="phero__bg" style="background-image:url('+imgOf('hero')+')"></div>'+
    '<div class="phero__in"><h1>قائمة الطعام</h1><p>أشهى الأطباق .. بنكهات مميزة</p></div></section>'+
  '<div class="wrap"><div class="menu-shell">'+
    '<div><div class="cats" id="cats">'+
      '<button class="cat'+(menuState.cat==='all'?' on':'')+'" data-cat="all">'+ico('list')+'كل الأصناف <span class="cat__n">'+items.length+'</span></button>'+
      cats.map(c=>'<button class="cat'+(menuState.cat===c.id?' on':'')+'" data-cat="'+c.id+'">'+ico(c.icon)+esc(c.name)+
        ' <span class="cat__n">'+items.filter(i=>i.cat===c.id).length+'</span></button>').join('')+'</div>'+
      '<div class="field" style="margin:6px 0 20px"><input class="input" id="menuSearch" placeholder="ابحث عن صنف..." value="'+esc(menuState.q)+'"></div>'+
      '<div id="menuList"></div></div>'+
    '<aside class="side">'+sideHTML()+'</aside>'+
  '</div></div>'+
  '<button class="cart-fab" id="cartFab">'+ico('cart')+'<span>سلة الطلبات</span><span class="n" id="fabCount" style="display:none">0</span></button>'+
  '<div class="sheet" id="cartSheet"><div class="sheet__scrim" data-close-sheet></div><div class="sheet__panel">'+
    '<div class="sheet__grab"></div><div id="cartSheetBody"></div></div></div>';
  $('#cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;menuState.cat=b.dataset.cat;
    $$('#cats .cat').forEach(c=>c.classList.toggle('on',c.dataset.cat===menuState.cat));renderMenuList();};
  $('#menuSearch').oninput=e=>{menuState.q=e.target.value.trim();renderMenuList();};
  $('#cartFab').onclick=()=>{renderCartSheet();$('#cartSheet').classList.add('open');document.body.classList.add('lock');};
  $$('[data-close-sheet]').forEach(b=>b.onclick=()=>{$('#cartSheet').classList.remove('open');document.body.classList.remove('lock');});
  renderMenuList();cartBadge();bindSide();
}
function renderMenuList(){
  const q=menuState.q.toLowerCase();
  const items=Api.items().filter(i=>i.active&&(!q||i.name.toLowerCase().includes(q)||(i.desc||'').toLowerCase().includes(q)));
  const list=$('#menuList');if(!list)return;
  if(!items.length){list.innerHTML='<div class="empty">'+ico('search')+'<b>مفيش نتائج</b><span>جرّب كلمة تانية أو اختار تصنيف مختلف</span></div>';return;}
  const cats=menuState.cat==='all'?CATS:CATS.filter(c=>c.id===menuState.cat);
  list.innerHTML=cats.map(c=>{
    const arr=items.filter(i=>i.cat===c.id);if(!arr.length)return '';
    return '<div class="cat-group"><div class="cat-group__head">'+ico(c.icon)+'<h3>'+esc(c.name)+'</h3><span class="cat-group__line"></span></div>'+
      '<div class="items">'+arr.map(dishCard).join('')+'</div></div>';
  }).join('');
}
function dishCard(it){
  const inCart=Api.cart().find(c=>c.id===it.id);
  return '<article class="dish'+(it.active?'':' off')+'">'+
    '<div class="dish__img"><img src="'+imgOf(it.img)+'" alt="'+esc(it.name)+'">'+
      (it.tag?'<span class="tag'+(it.tag==='طبق اليوم'?' tag--gold':'')+'">'+esc(it.tag)+'</span>':'')+'</div>'+
    '<div class="dish__body"><div class="dish__name">'+esc(it.name)+'</div>'+
      '<div class="dish__desc">'+esc(it.desc||'')+'</div>'+
      '<div class="dish__foot"><span class="price">'+money(it.price)+' <small>ج.م</small></span>'+
      '<button class="add" data-add="'+it.id+'" aria-label="أضف '+esc(it.name)+'">'+(inCart?ico('check'):ico('plus'))+'</button></div></div></article>';
}
function sideHTML(){
  const t=Api.today(),w=Api.weekly(),s=Api.settings();
  return '<div class="panel" id="cartPanel">'+cartPanelInner()+'</div>'+
  '<div class="panel panel--today"><div class="panel__head"><h3>'+ico('chef')+'طبق اليوم</h3></div>'+
    '<img src="'+imgOf(t.img)+'" alt="'+esc(t.title)+'">'+
    '<div class="t-name">'+esc(t.title)+'</div><div class="t-desc">'+esc(t.desc)+'</div>'+
    '<div class="t-row"><span class="price">'+money(t.price)+' <small>ج.م</small></span>'+
    '<a class="btn btn--gold btn--sm" href="#/today">اطلب الآن</a></div></div>'+
  '<div class="panel"><div class="panel__head"><h3>'+ico('calendar')+'جدول الوجبات الأسبوعية</h3></div>'+
    '<div class="mini-week">'+w.map(d=>'<div><b>'+esc(d.day)+'</b><span>'+esc(d.main)+'</span></div>').join('')+
    '<div class="closed"><b>الجمعة</b><span>إجازة</span></div><div class="closed"><b>السبت</b><span>إجازة</span></div></div></div>'+
  '<div class="panel"><div class="panel__head"><h3>'+ico('chart')+'استطلاع رأي الموظفين</h3></div>'+
    '<p style="font-size:12.5px;color:var(--muted);margin-bottom:10px">ما هو نوع الطعام المفضل لديك؟</p>'+
    '<a class="btn btn--ghost btn--block btn--sm" href="#/poll">شارك في الاستطلاع</a></div>';
}
function cartPanelInner(){
  const lines=Api.cart();
  if(!lines.length)return '<div class="panel__head"><h3>'+ico('cart')+'سلة الطلبات</h3></div>'+
    '<div class="cart-empty">'+ico('cart')+'<div style="margin-top:8px">لا يوجد أطباق في السلة بعد</div></div>'+
    '<a class="btn btn--block btn--sm" href="#/menu">تصفح القائمة</a>';
  return '<div class="panel__head"><h3>'+ico('cart')+'سلة الطلبات</h3><span style="font-size:12px;color:var(--muted)">'+Api.cartCount()+' صنف</span></div>'+
    lines.map(l=>'<div class="cart-line"><img src="'+imgOf(l.img)+'" alt=""><div class="cart-line__t"><b>'+esc(l.name)+'</b>'+
      '<span>'+money(l.price)+' ج.م</span></div>'+
      '<div class="qty"><button data-qty="-" data-id="'+l.id+'">−</button><span>'+l.qty+'</span><button data-qty="+" data-id="'+l.id+'">+</button></div></div>').join('')+
    '<div class="cart-total"><span>الإجمالي</span><span>'+money(Api.cartTotal())+' ج.م</span></div>'+
    '<a class="btn btn--block" href="#/order">إتمام الطلب</a>';
}
function renderCartPanels(){
  const p=$('#cartPanel');if(p){p.innerHTML=cartPanelInner();bindSide();}
  const sh=$('#cartSheetBody');
  if(sh&&$('#cartSheet').classList.contains('open'))renderCartSheet();
  cartBadge();
}
function renderCartSheet(){
  const b=$('#cartSheetBody');if(!b)return;
  b.innerHTML='<div class="panel__head"><h3>'+ico('cart')+'سلة الطلبات</h3><span style="font-size:12px;color:var(--muted)">'+Api.cartCount()+' صنف</span></div>'+
    cartPanelInner().replace(/<div class="panel__head">[\s\S]*?<\/div>/,'')+
    '<button class="btn btn--ghost btn--block" style="margin-top:10px" data-close-sheet2>متابعة التسوق</button>';
  $$('[data-close-sheet2]').forEach(x=>x.onclick=()=>{$('#cartSheet').classList.remove('open');document.body.classList.remove('lock');});
  bindSide();
}
function bindSide(){
  $$('[data-add]').forEach(b=>{b.onclick=()=>addToCart(b.dataset.add,b);});
  $$('[data-qty]').forEach(b=>{b.onclick=()=>{
    const id=b.dataset.id,cur=(Api.cart().find(c=>c.id===id)||{qty:0}).qty;
    Api.setQty(id,b.dataset.qty==='+'?cur+1:cur-1);renderCartPanels();
    if(menuState&&$('#menuList'))renderMenuList();
  };});
}

/* ---------- today ---------- */
function viewToday(el){
  const t=Api.today(),w=Api.weekly();
  el.innerHTML=
  '<section class="today-hero"><div class="today-hero__in">'+
    '<div><span class="today-hero__badge">'+ico('chef')+'طبق اليوم</span>'+
      '<h1>'+esc(t.title)+'</h1><p>'+esc(t.desc)+'</p>'+
      '<div class="today-hero__price"><b>'+money(t.price)+'</b><span>جنيه مصري</span></div>'+
      '<div class="today-cta"><button class="btn btn--blue btn--lg" data-add="'+esc(t.itemId)+'">'+ico('cart')+'اطلب الآن</button>'+
      '<a class="btn btn--ghost btn--lg" href="#/weekly">شوف وجبات الأسبوع</a></div></div>'+
    '<div class="today-hero__img"><img src="'+imgOf(t.img)+'" alt="'+esc(t.title)+'">'+
      '<div class="today-hero__stamp">'+ico('star')+'مذاق مميز كل يوم</div></div>'+
  '</div></section>'+
  '<div class="wrap"><div class="sec sec--tight"><div class="strip4">'+
    '<div>'+ico('clock')+'<div><b>جودة وسلامة</b><span>في كل وجبة</span></div></div>'+
    '<div>'+ico('chef')+'<div><b>إعداد يومي</b><span>بأيدي أمهر الطهاة</span></div></div>'+
    '<div>'+ico('leaf')+'<div><b>أطباق متنوعة</b><span>تناسب جميع الأذواق</span></div></div>'+
    '<div>'+ico('tray')+'<div><b>مكونات طازجة</b><span>بجودة أعلى وطعم أفضل</span></div></div>'+
  '</div></div>'+
  '<div class="sec"><div class="sec__head sec__head--start"><h2>وجبات الأسبوع</h2>'+
    '<p>من الأحد إلى الخميس .. قائمة مختلفة كل يوم</p></div>'+
    '<div class="week-grid">'+w.map(d=>'<a class="wday" href="#/weekly"><div class="wday__head">'+esc(d.day)+'</div>'+
      '<div class="wday__img"><img src="'+imgOf(d.img)+'" alt="'+esc(d.main)+'"></div>'+
      '<div class="wday__body"><div class="wday__name">'+esc(d.main)+'</div></div></a>').join('')+'</div></div></div>';
  bindSide();
}

/* ---------- weekly ---------- */
function viewWeekly(el){
  const w=Api.weekly(),s=Api.settings();
  el.innerHTML=
  '<section class="phero"><div class="phero__bg" style="background-image:url('+imgOf('hero')+')"></div>'+
    '<div class="phero__in"><h1>الوجبات الأسبوعية</h1><p>وجبات متنوعة ومتكاملة كل يوم .. لتناسب ذوقك</p></div></section>'+
  '<div class="wrap"><div class="sec sec--tight">'+
    '<div class="week-bar"><div>'+ico('clock')+'<span>ساعات العمل</span> <b dir="ltr" style="font-weight:800;color:var(--navy-800)">'+esc(s.hours)+'</b></div>'+
      '<div>'+ico('calendar')+'<span>مواعيد الوجبات خلال الأسبوع</span> <b style="font-weight:800;color:var(--navy-800)">من الأحد إلى الخميس فقط</b></div></div>'+
    '<div class="week-grid">'+w.map((d,i)=>'<article class="wday"><div class="wday__head">'+esc(d.day)+'</div>'+
      '<div class="wday__img"><img src="'+imgOf(d.img)+'" alt="'+esc(d.main)+'"></div>'+
      '<div class="wday__body"><div class="wday__name">'+esc(d.main)+'</div>'+
      '<ul class="wday__sides">'+(d.sides||[]).map(x=>'<li>'+ico(sideIcon(x))+esc(x)+'</li>').join('')+'</ul>'+
      '<button class="btn btn--ghost btn--sm wday__cta" data-add="'+esc(d.itemId||'')+'">'+ico('plus')+'أضف للسلة</button></div></article>').join('')+'</div>'+
    '<div class="weekend-note">'+ico('alert')+'الجمعة والسبت إجازة — لا تُقدَّم وجبات في هذين اليومين</div>'+
    '<div class="band" style="margin-top:34px;border-radius:var(--r-lg);overflow:hidden"><div class="band__in" style="padding:30px 26px">'+
      '<div style="flex:1;min-width:240px"><h2 style="font-size:22px">وجبات متوازنة لصحتك وطاقة أكبر</h2>'+
      '<p>جميع الوجبات طازجة ومتوافرة يومياً من مطبخ الكافتيريا</p></div>'+
      '<a class="btn btn--gold" href="#/menu">تصفح القائمة كاملة</a></div></div>'+
  '</div></div>';
  bindSide();
}
function sideIcon(txt){
  if(/شوربة/.test(txt))return 'bowl';if(/سلطة/.test(txt))return 'salad';
  if(/أرز|مكرونة/.test(txt))return 'tray';if(/مشروب|عصير/.test(txt))return 'drink';
  if(/خبز/.test(txt))return 'sand';return 'leaf';
}
