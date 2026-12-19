/* ---------- order ---------- */
let lastOrder=null;
const STATUS={new:['جديد','st-new'],prep:['قيد التحضير','st-prep'],ready:['جاهز للاستلام','st-ready'],done:['مكتمل','st-done'],cancel:['ملغي','st-cancel']};
const PAY={instapay:'إنستا باي',wallet:'محفظة إلكترونية',cash:'كاش عند الاستلام'};
const PICK={counter:'استلام من الكافتيريا',office:'توصيل للمكتب'};
function viewOrder(el){
  const lines=Api.cart(),total=Api.cartTotal(),s=Api.settings();
  el.innerHTML='<section class="phero"><div class="phero__bg" style="background-image:url('+imgOf('hero')+')"></div>'+
    '<div class="phero__in"><h1>تسجيل طلب</h1><p>اختار أصنافك، حدد طريقة الاستلام والدفع، وهيوصلك رقم الطلب فوراً</p></div></section>'+
    '<div class="wrap">'+(lastOrder?orderSuccess(lastOrder):orderForm(lines,total,s))+
    myOrders()+'</div>';
  bindSide();
  const f=$('#orderForm');
  if(f)f.onsubmit=e=>{e.preventDefault();submitOrder(f).catch(()=>toast('تعذّر تسجيل الطلب'));};
  const nf=$('#newOrderBtn');if(nf)nf.onclick=()=>{lastOrder=null;route();};
}
function orderForm(lines,total,s){
  if(!lines.length)return '<div class="sec"><div class="empty">'+ico('cart')+
    '<b>السلة فاضية</b><span style="display:block;margin-bottom:16px">اختار الأصناف من قائمة الطعام الأول</span>'+
    '<a class="btn btn--blue" href="#/menu">تصفح قائمة الطعام</a></div></div>';
  return '<div class="order-grid"><form class="card" id="orderForm" novalidate>'+
    '<h2>بيانات الطلب</h2><p class="card__sub">كل الحقول المطلوبة عليها علامة *</p>'+
    '<div class="field-row"><div class="field"><label>الاسم <span class="req">*</span></label>'+
      '<input class="input" name="name" placeholder="اسم الموظف"><div class="err-msg">اكتب اسمك من فضلك</div></div>'+
      '<div class="field"><label>رقم الموظف <span class="req">*</span></label>'+
      '<input class="input" name="emp" placeholder="مثال: 1024"><div class="err-msg">اكتب رقم الموظف</div></div></div>'+
    '<div class="field"><label>طريقة الاستلام <span class="req">*</span></label><div class="choices">'+
      '<label class="choice"><input type="radio" name="pick" value="counter" checked>'+ico('store')+
        '<span class="choice__t"><b>استلام من الكافتيريا</b><span>الاستلام خلال وقت الغداء</span></span></label>'+
      '<label class="choice"><input type="radio" name="pick" value="office">'+ico('truck')+
        '<span class="choice__t"><b>توصيل للمكتب</b><span>يتم التوصيل داخل مبنى الإدارة</span></span></label></div></div>'+
    '<div class="field"><label>طريقة الدفع <span class="req">*</span></label><div class="choices">'+
      '<label class="choice"><input type="radio" name="pay" value="instapay" checked>'+ico('wallet')+
        '<span class="choice__t"><b>إنستا باي</b><span dir="ltr">'+esc(s.instapay)+'</span></span></label>'+
      '<label class="choice"><input type="radio" name="pay" value="wallet">'+ico('phone')+
        '<span class="choice__t"><b>محفظة إلكترونية</b><span dir="ltr">'+esc(s.wallet)+'</span></span></label>'+
      '<label class="choice"><input type="radio" name="pay" value="cash">'+ico('wallet')+
        '<span class="choice__t"><b>كاش عند الاستلام</b><span>الدفع عند استلام الطلب</span></span></label></div></div>'+
    '<div class="field"><label>ملاحظات (اختياري)</label><textarea class="input" name="notes" placeholder="أي تفاصيل إضافية عن الطلب"></textarea></div>'+
    '<button class="btn btn--blue btn--lg btn--block" type="submit">تأكيد الطلب</button></form>'+
    '<aside class="side" style="position:static">'+orderSummary(lines,total)+
      '<div class="note">'+ico('info')+'<span>الأسعار بالجنيه المصري. الدفع الإلكتروني يُحسب على حساب الموظف، والكاش يُحصّل عند الاستلام.</span></div></aside></div>';
}
function orderSummary(lines,total){
  return '<div class="panel"><div class="panel__head"><h3>'+ico('cart')+'ملخص الطلب</h3></div>'+
    lines.map(l=>'<div class="cart-line"><img src="'+imgOf(l.img)+'" alt=""><div class="cart-line__t"><b>'+esc(l.name)+'</b>'+
      '<span>'+money(l.price)+' ج.م × '+l.qty+'</span></div>'+
      '<div class="qty"><button data-qty="-" data-id="'+l.id+'">−</button><span>'+l.qty+'</span><button data-qty="+" data-id="'+l.id+'">+</button></div></div>').join('')+
    '<div class="summary-line"><span>عدد الأصناف</span><b>'+Api.cartCount()+'</b></div>'+
    '<div class="summary-total"><span>الإجمالي</span><span>'+money(total)+' ج.م</span></div></div>';
}
async function submitOrder(f){
  const d=new FormData(f);let ok=true;
  const name=(d.get('name')||'').trim(),emp=(d.get('emp')||'').trim();
  const setBad=(n,bad)=>{const el2=f.querySelector('[name="'+n+'"]');const fl=el2.closest('.field');fl.classList.toggle('bad',bad);if(bad)ok=false;};
  setBad('name',!name);setBad('emp',!emp);
  if(!Api.cart().length){toast('السلة فاضية، اختار أصناف أولاً');return;}
  if(!ok){toast('راجع الحقول المطلوبة');return;}
  const lines=Api.cart();
  try{
    const order=await Api.placeOrder({name:name,emp:emp,pickup:d.get('pick'),payment:d.get('pay'),
      notes:(d.get('notes')||'').trim(),items:lines.map(l=>({id:l.id,qty:l.qty}))});
    Api.clearCart();lastOrder=order;route();
  }catch(e){toast(e.message||'تعذّر تسجيل الطلب');}
}
function orderSuccess(o){
  return '<div class="sec"><div class="card ok-card" style="max-width:640px;margin:0 auto">'+
    '<div class="ok-ico">'+ico('check')+'</div><h2>تم تسجيل طلبك بنجاح</h2>'+
    '<p class="card__sub">هيتم تحضير الطلب ويوصلك إشعار لما يكون جاهز</p>'+
    '<div class="order-no">'+ico('tag')+esc(o.no)+'</div>'+
    '<div style="text-align:start;max-width:420px;margin:0 auto">'+
      o.items.map(i=>'<div class="summary-line"><span>'+esc(i.name)+' × '+i.qty+'</span><b>'+money(i.price*i.qty)+' ج.م</b></div>').join('')+
      '<div class="summary-line"><span>طريقة الاستلام</span><b>'+esc(PICK[o.pickup]||o.pickup)+'</b></div>'+
      '<div class="summary-line"><span>طريقة الدفع</span><b>'+esc(PAY[o.payment]||o.payment)+'</b></div>'+
      '<div class="summary-total"><span>الإجمالي</span><span>'+money(o.total)+' ج.م</span></div></div>'+
    '<div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">'+
      '<button class="btn btn--blue" id="newOrderBtn">اطلب حاجة تانية</button>'+
      '<a class="btn btn--ghost" href="#/menu">رجوع للقائمة</a></div></div></div>';
}
function myOrders(){
  const all=Api.myOrders().slice(0,6);
  if(!all.length)return '';
  return '<div class="sec sec--tight"><div class="card"><h2 style="font-size:18px;margin-bottom:4px">آخر الطلبات</h2>'+
    '<p class="card__sub">الطلبات المسجلة من هذا الجهاز</p><div class="my-orders">'+
    all.map(o=>'<div class="my-order"><div class="my-order__top"><b>'+esc(o.no)+'</b>'+
      '<span class="status '+(STATUS[o.status]||['جديد','st-new'])[1]+'">'+(STATUS[o.status]||['جديد'])[0]+'</span></div>'+
      '<div class="my-order__meta">'+esc(o.stamp||'')+' · '+(o.count||0)+' صنف · <b style="color:var(--navy-800)">'+money(o.total)+' ج.م</b></div></div>').join('')+
    '</div></div></div>';
}

/* ---------- poll ---------- */

function viewPoll(el){
  const p=Api.poll();
  const opts=p.options.map(id=>Api.item(id)).filter(Boolean);
  const total=Object.values(p.votes).reduce((a,b)=>a+b,0)||0;
  const voted=!!p.voted;
  const sorted=opts.slice().sort((a,b)=>(p.votes[b.id]||0)-(p.votes[a.id]||0));
  el.innerHTML='<section class="phero"><div class="phero__bg" style="background-image:url('+imgOf('caesar')+')"></div>'+
    '<div class="phero__in"><h1>استطلاع رأي الموظفين</h1><p>رأيك يساعدنا نطوّر قائمة الكافتيريا</p></div></section>'+
  '<div class="wrap"><div class="poll-grid">'+
    '<div class="card"><h2>ما هي الأصناف الأكثر طلباً بالنسبة لك؟</h2>'+
      '<p class="card__sub">اختار حتى ٣ أصناف '+(voted?'— تم تسجيل تصويتك بالفعل، شكراً لك':'')+'</p>'+
      '<form id="pollForm">'+opts.map(o=>'<label class="opt"><input type="checkbox" name="vote" value="'+o.id+'" '+(voted?'disabled':'')+'>'+
        '<img src="'+imgOf(o.img)+'" alt=""><span class="opt__n">'+esc(o.name)+'</span>'+
        '<span style="font-size:12px;color:var(--muted)">'+money(o.price)+' ج.م</span></label>').join('')+
      '<button class="btn btn--blue btn--block" type="submit" style="margin-top:12px" '+(voted?'disabled':'')+'>إرسال التصويت</button></form>'+
      '<div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--line-soft)">'+
        '<h3 style="font-size:16px;margin-bottom:10px">اقتراحاتك</h3>'+
        '<form id="suggForm"><div class="field"><textarea class="input" name="sugg" placeholder="اكتب اقتراحك لأصناف أو وجبات جديدة..." required></textarea></div>'+
        '<button class="btn btn--ghost btn--block" type="submit">إرسال الاقتراح</button></form></div></div>'+
    '<aside class="side" style="position:static"><div class="panel"><div class="panel__head"><h3>'+ico('chart')+'نتائج التصويت</h3>'+
      '<span style="font-size:12px;color:var(--muted)">'+total+' صوت</span></div>'+
      (total?sorted.map(o=>{const v=p.votes[o.id]||0,pc=Math.round(v/total*100);
        return '<div class="bar"><div class="bar__top"><span style="color:var(--navy-800)">'+esc(o.name)+'</span><span>'+pc+'% · '+v+'</span></div>'+
        '<div class="bar__track"><div class="bar__fill" style="width:'+pc+'%"></div></div></div>';}).join('')
        :'<div class="cart-empty">لسه مفيش تصويتات — كن أول من يصوّت</div>')+'</div>'+
      '<div class="panel"><div class="panel__head"><h3>'+ico('note')+'اقتراحات الموظفين</h3></div>'+
      (p.suggestions.length?p.suggestions.slice(0,6).map(sg=>'<div class="sugg">'+ico('sparkle')+'<div>'+esc(sg.text)+
        '<time>'+new Date(sg.ts).toLocaleDateString('ar-EG')+'</time></div></div>').join('')
        :'<div class="cart-empty">لا توجد اقتراحات بعد</div>')+'</div></aside>'+
  '</div></div>';
  const pf=$('#pollForm');
  if(pf)pf.onsubmit=e=>{e.preventDefault();
    const ids=$$('input[name="vote"]:checked').map(i=>i.value);
    if(!ids.length){toast('اختار صنف واحد على الأقل');return;}
    if(ids.length>3){toast('اختار ٣ أصناف كحد أقصى');return;}
    (async()=>{try{await Api.vote(ids);await refresh();
      toast('تم تسجيل تصويتك، شكراً لك');viewPoll($('#app'));}
      catch(e){toast(e.message||'تعذّر تسجيل التصويت');}})();};
  const sf=$('#suggForm');
  if(sf)sf.onsubmit=e=>{e.preventDefault();const v=sf.sugg.value.trim();if(!v)return;
    (async()=>{try{await Api.suggest(v);await refresh();toast('تم إرسال اقتراحك');viewPoll($('#app'));}
      catch(err){toast(err.message||'تعذّر إرسال الاقتراح');}})();};
}

/* ---------- contact ---------- */
function viewContact(el){
  const s=Api.settings();
  el.innerHTML='<section class="phero"><div class="phero__bg" style="background-image:url('+imgOf('hero')+')"></div>'+
    '<div class="phero__in"><h1>تواصل معنا</h1><p>إحنا هنا لأي استفسار أو اقتراح</p></div></section>'+
  '<div class="wrap"><div class="contact-grid">'+
    '<div class="card"><h2 style="font-size:18px">بيانات الكافتيريا</h2>'+
      '<div style="margin-top:8px">'+
      '<div class="c-item"><div class="c-item__ico">'+ico('phone')+'</div><div><b>الهاتف</b><span dir="ltr">'+esc(s.phone)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('mail')+'</div><div><b>البريد الإلكتروني</b><span>'+esc(s.email)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('pin')+'</div><div><b>الموقع</b><span>'+esc(s.address)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('clock')+'</div><div><b>ساعات العمل</b><span dir="ltr">'+esc(s.hours)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('tray')+'</div><div><b>وقت الفطار والغداء</b><span dir="ltr">'+esc(s.breakfast)+' — '+esc(s.lunch)+'</span></div></div>'+
      '</div></div>'+
    '<div class="card"><h2>أرسل لنا رسالة</h2><p class="card__sub">هنتواصل معاك في أقرب وقت</p>'+
      '<form id="contactForm"><div class="field-row">'+
        '<div class="field"><label>الاسم <span class="req">*</span></label><input class="input" name="cname" placeholder="اسمك"></div>'+
        '<div class="field"><label>رقم الموبايل</label><input class="input" name="cphone" placeholder="01xxxxxxxxx"></div></div>'+
        '<div class="field"><label>الرسالة <span class="req">*</span></label><textarea class="input" name="cmsg" placeholder="اكتب رسالتك"></textarea></div>'+
        '<button class="btn btn--blue" type="submit">إرسال الرسالة</button></form>'+
      '<div class="map-card" style="margin-top:22px"><div class="map-card__grid"></div>'+
        '<div><div class="map-card__pin">'+ico('pin')+'</div><b>'+esc(s.address)+'</b>'+
        '<span>مبنى الإدارة — الدور الأرضي</span></div></div></div>'+
  '</div></div>';
  const f=$('#contactForm');
  if(f)f.onsubmit=e=>{e.preventDefault();
    const n=f.cname.value.trim(),m=f.cmsg.value.trim();
    if(!n||!m){toast('اكتب اسمك ورسالتك');return;}
    (async()=>{try{await Api.sendMessage({name:n,phone:f.cphone.value.trim(),msg:m});
      toast('تم إرسال رسالتك، شكراً لك');f.reset();}
      catch(err){toast(err.message||'تعذّر إرسال الرسالة');}})();};
}
