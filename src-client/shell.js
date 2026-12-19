/* ---------- ui bits, shell, router ---------- */
let toastTimer=null;
function toast(msg){
  let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}
  t.innerHTML='<div>'+ico('check')+'<span>'+esc(msg)+'</span></div>';
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.innerHTML='';},2600);
}
function toastErr(msg){
  let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}
  t.innerHTML='<div style="background:#8c2f24">'+ico('alert')+'<span>'+esc(msg)+'</span></div>';
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.innerHTML='';},3200);
}
function cartBadge(){
  const n=Api.cartCount();const b=$('#cartCount');if(b){b.textContent=n;b.style.display=n?'grid':'none';}
  const fab=$('#fabCount');if(fab){fab.textContent=n;fab.style.display=n?'inline-block':'none';}
}
function addToCart(id,btn){
  const it=Api.item(id);if(!it||!it.active)return;
  Api.addToCart(id,1);cartBadge();renderCartPanels();
  if(btn){btn.classList.add('on');setTimeout(()=>btn.classList.remove('on'),700);}
  toast('تمت إضافة '+it.name+' إلى السلة');
}

const NAV=[['#/','الرئيسية'],['#/menu','قائمة الطعام'],['#/today','طبق اليوم'],['#/weekly','الوجبات الأسبوعية'],['#/order','الطلبات'],['#/poll','استطلاع الرأي'],['#/contact','تواصل معنا']];
function renderShell(){
  const s=Api.settings();
  $('#top').innerHTML='<div class="top__in">'+
    '<a class="brand" href="#/">'+
      '<img class="brand__logo" src="/logo.png" alt="شعار الشركة العربية العالمية للبصريات">'+
      '<span class="brand__txt"><span class="brand__ar">'+esc(s.brandAr||'')+'</span>'+
      '<span class="brand__en">AIO <span>Cafeteria</span></span>'+
      '<span class="brand__tag">'+esc(s.tagline||'')+'</span></span></a>'+
    '<nav class="nav">'+NAV.map(n=>'<a href="'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a>').join('')+'</nav>'+
    '<div class="top__tools">'+
      '<button class="icon-btn" id="searchBtn" aria-label="بحث">'+ico('search')+'</button>'+
      '<a class="icon-btn" href="#/order" aria-label="سلة الطلبات">'+ico('cart')+'<span class="badge-count" id="cartCount" style="display:none">0</span></a>'+
      '<a class="icon-btn" href="#/admin" aria-label="لوحة التحكم">'+ico('user')+'</a>'+
      '<button class="icon-btn burger" id="burger" aria-label="القائمة">'+ico('menu')+'</button>'+
    '</div></div>';
  $('#drawer').innerHTML='<div class="drawer__scrim" data-close-drawer></div>'+
    '<div class="drawer__panel"><div class="drawer__head">'+
      '<span style="font-weight:800;color:var(--navy-800)">القائمة</span>'+
      '<button class="icon-btn" data-close-drawer aria-label="إغلاق">'+ico('close')+'</button></div>'+
      NAV.map(n=>'<a href="'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a>').join('')+
      '<div class="drawer__foot">'+esc(s.hours||'')+'<br>'+esc(s.phone||'')+'</div></div>';
  $('#foot').innerHTML=footHTML();
  $('#burger').onclick=()=>$('#drawer').classList.add('open');
  $$('[data-close-drawer]').forEach(b=>b.onclick=()=>$('#drawer').classList.remove('open'));
  $('#searchBtn').onclick=()=>{location.hash='#/menu';setTimeout(()=>{const q=$('#menuSearch');if(q)q.focus();},80);};
  cartBadge();
}
function footHTML(){
  const s=Api.settings();
  return '<div class="foot__grid">'+
    '<div><div class="foot__brand"><img src="/logo.png" alt="AIO">'+
      '<div><b>'+esc(s.brandAr||'')+'</b><span>AIO Cafeteria · '+esc(s.tagline||'')+'</span></div></div>'+
      '<p style="font-size:12.5px;color:#93b1cd;margin-top:14px;max-width:34ch;line-height:1.8">منصة الكافتيريا الرقمية: قائمة الطعام، طبق اليوم، الوجبات الأسبوعية، وتسجيل الطلبات لموظفي الشركة.</p></div>'+
    '<div><h4>روابط سريعة</h4><div class="foot__links">'+
      '<a href="#/">الرئيسية</a><a href="#/menu">قائمة الطعام</a><a href="#/weekly">الوجبات الأسبوعية</a>'+
      '<a href="#/order">الطلبات</a><a href="#/poll">استطلاع الرأي</a><a href="#/contact">تواصل معنا</a></div></div>'+
    '<div><h4>تواصل معنا</h4><div class="foot__contact">'+
      '<div>'+ico('phone')+'<span dir="ltr">'+esc(s.phone||'')+'</span></div>'+
      '<div>'+ico('mail')+'<span>'+esc(s.email||'')+'</span></div>'+
      '<div>'+ico('pin')+'<span>'+esc(s.address||'')+'</span></div>'+
      '<div>'+ico('clock')+'<span>'+esc(s.hours||'')+'</span></div></div></div>'+
    '<div style="display:flex;flex-direction:column;align-items:center"><div class="foot__qr">'+QR_SVG+'</div>'+
      '<div class="foot__qr-note">امسح الكود للوصول إلى الموقع من الموبايل</div></div>'+
  '</div>'+
  '<div class="foot__bar"><span>© جميع الحقوق محفوظة - '+esc(s.brandAr||'')+'</span>'+
  '<span>أكل صحي .. طاقة أفضل '+ico('heart')+'</span></div>';
}

const ROUTES={'#/':viewHome,'#/menu':viewMenu,'#/today':viewToday,'#/weekly':viewWeekly,'#/order':viewOrder,'#/poll':viewPoll,'#/contact':viewContact,'#/admin':viewAdmin};
let routing=false;
async function route(){
  const h=(location.hash||'#/').split('?')[0];
  const fn=ROUTES[h]||viewHome;
  $$('[data-nav]').forEach(a=>a.classList.toggle('on',a.getAttribute('data-nav')===h));
  $('#drawer').classList.remove('open');
  const app=$('#app');
  try{
    await refresh();
    if(h==='#/admin'&&ADMIN)await refreshAdmin();
  }catch(e){
    app.innerHTML='<div class="wrap"><div class="sec"><div class="empty">'+ico('alert')+
      '<b>تعذّر الاتصال بالسيرفر</b><span>اتأكد إن السيرفر شغّال وإن الإنترنت متاح، وبعدين حاول تحدّث الصفحة.</span></div></div></div>';
    return;
  }
  app.className='reveal';
  app.innerHTML='';
  fn(app);
  cartBadge();
  window.scrollTo({top:0,behavior:'instant'});
  document.title=h==='#/'?'AIO Cafeteria — كافتيريا الشركة':'AIO Cafeteria — '+((NAV.find(n=>n[0]===h)||[])[1]||'لوحة التحكم');
}
window.addEventListener('hashchange',()=>{route();});
