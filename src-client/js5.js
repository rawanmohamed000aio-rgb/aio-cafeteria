/* ---------- admin ---------- */
let adminTab='orders', editing=null;
function isAdmin(){return ADMIN;}
function viewAdmin(el){
  if(!ADMIN){el.innerHTML=loginHTML();bindLogin();return;}
  const s=Api.settings();
  el.innerHTML='<div class="wrap"><div class="sec sec--tight">'+
    '<div class="admin-bar"><div>'+ico('lock')+'<span>لوحة التحكم الإدارية</span></div>'+
    '<div style="display:flex;gap:8px;align-items:center">'+
      '<a class="btn btn--sm" href="#/">عرض الموقع</a>'+
      '<button class="btn btn--sm" id="logoutBtn">'+ico('logout')+'خروج</button></div></div>'+
    '<div class="admin-shell"><nav class="atabs">'+
      tabBtn('orders','list','الطلبات')+tabBtn('reports','chart','التقارير')+
      tabBtn('items','box','الأصناف والأسعار')+tabBtn('today','chef','طبق اليوم')+
      tabBtn('weekly','calendar','الوجبات الأسبوعية')+
      tabBtn('poll','chart','الاستطلاع')+tabBtn('messages','note','الرسائل')+
      '<div class="atabs__out"></div>'+tabBtn('settings','settings','الإعدادات')+
    '</nav><div class="apanel" id="apanel"></div></div></div></div>';
  $('#logoutBtn').onclick=async()=>{try{await Api.logout();}catch(e){}adminTab='orders';route();};
  $$('[data-tab]').forEach(b=>b.onclick=()=>{adminTab=b.dataset.tab;editing=null;renderAdminPanel();});
  renderAdminPanel();
}
function tabBtn(id,icon,label){
  return '<button data-tab="'+id+'" class="'+(adminTab===id?'on':'')+'">'+ico(icon)+'<span>'+label+'</span></button>';
}
function loginHTML(){
  return '<div class="login-wrap"><form class="login" id="loginForm">'+
    '<div class="login__ico">'+ico('lock')+'</div><h1>لوحة التحكم</h1>'+
    '<p>الدخول مخصص لمسؤول الكافتيريا</p>'+
    '<div class="field"><label>اسم المستخدم</label><input class="input" name="u" value="admin" autocomplete="username"></div>'+
    '<div class="field"><label>كلمة المرور</label><input class="input" name="p" type="password" placeholder="••••••••" autocomplete="current-password"><div class="err-msg" id="loginErr">بيانات الدخول غير صحيحة</div></div>'+
    '<button class="btn btn--blue btn--block" type="submit">دخول</button>'+
    '<div class="hint">كلمة المرور محفوظة مشفّرة على السيرفر (bcrypt) — تتغيّر من تبويب الإعدادات</div></form></div>';
}
function bindLogin(){
  const f=$('#loginForm');if(!f)return;
  f.onsubmit=async e=>{
    e.preventDefault();
    const btn=f.querySelector('button[type=submit]');btn.disabled=true;
    try{
      await Api.login(f.u.value.trim(),f.p.value);
      await refreshAdmin();renderShell();
      toast('أهلاً بك');route();
    }catch(err){
      f.querySelector('[name=p]').closest('.field').classList.add('bad');
      toastErr(err.status===401?'اسم المستخدم أو كلمة المرور غير صحيحة':(err.message||'تعذّر الدخول'));
    }finally{btn.disabled=false;}
  };
}
function renderAdminPanel(){
  const p=$('#apanel');if(!p)return;
  if(adminTab==='items')p.innerHTML=adminItems();
  else if(adminTab==='today')p.innerHTML=adminToday();
  else if(adminTab==='weekly')p.innerHTML=adminWeekly();
  else if(adminTab==='orders')p.innerHTML=adminOrders();
  else if(adminTab==='reports')p.innerHTML=adminReports();
  else if(adminTab==='poll')p.innerHTML=adminPoll();
  else if(adminTab==='messages')p.innerHTML=adminMessages();
  else p.innerHTML=adminSettings();
  bindAdmin();
}
function statsHTML(){
  const st=ADMIN_DATA.stats||{};
  return '<div class="stat-row">'+
    '<div class="stat"><div class="stat__ico">'+ico('list')+'</div><b>'+(st.todayCount||0)+'</b><span>طلبات النهارده</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('chart')+'</div><b>'+money(st.todayTotal||0)+'</b><span>إجمالي اليوم (ج.م)</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('box')+'</div><b>'+(st.orders||0)+'</b><span>كل الطلبات</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('wallet')+'</div><b>'+money(st.revenue||0)+'</b><span>إجمالي المبيعات (ج.م)</span></div></div>';
}
function adminOrders(){
  const orders=ADMIN_DATA.orders||[];
  if(!orders.length)return '<div class="apanel__head"><div><h2>الطلبات</h2><p>لا توجد طلبات مسجلة بعد</p></div></div>'+statsHTML()+
    '<div class="card"><div class="empty">'+ico('list')+'<b>مفيش طلبات لسه</b><span>أول ما موظف يعمل طلب من تليفونه هيظهر هنا على طول</span></div></div>';
  const totals=orders.reduce((s,o)=>s+o.total,0);
  return '<div class="apanel__head"><div><h2>الطلبات</h2><p>'+orders.length+' طلب — إجمالي '+money(totals)+' ج.م — بتتحدّث لحظياً من أي جهاز</p></div>'+
    '<button class="btn btn--ghost btn--sm" id="reloadAdmin">'+ico('eye')+'تحديث</button></div>'+statsHTML()+
  '<div class="tbl-wrap"><table><thead><tr><th>رقم الطلب</th><th>الموظف</th><th>الأصناف</th><th>الإجمالي</th><th>الدفع</th><th>الاستلام</th><th>الحالة</th><th></th></tr></thead><tbody>'+
    orders.map(o=>'<tr><td><b style="color:var(--navy-800)">'+esc(o.no)+'</b><div style="font-size:11px;color:var(--muted)">'+esc(o.stamp||'')+'</div></td>'+
      '<td>'+esc(o.name)+'<div style="font-size:11px;color:var(--muted)">#'+esc(o.emp)+'</div></td>'+
      '<td style="font-size:11.5px;max-width:220px">'+o.items.map(i=>esc(i.name)+' ×'+i.qty).join('<br>')+'</td>'+
      '<td><b>'+money(o.total)+'</b> ج.م</td><td>'+esc(PAY[o.payment]||o.payment)+'</td>'+
      '<td>'+esc(PICK[o.pickup]||o.pickup)+'</td>'+
      '<td><select class="input" style="padding:6px 8px;font-size:12px" data-status="'+o.id+'">'+
        Object.keys(STATUS).map(k=>'<option value="'+k+'"'+(o.status===k?' selected':'')+'>'+STATUS[k][0]+'</option>').join('')+'</select></td>'+
      '<td><button class="mini-btn danger" data-delorder="'+o.id+'" aria-label="حذف">'+ico('trash')+'</button></td></tr>').join('')+
  '</tbody></table></div>';
}
function adminReports(){
  const st=ADMIN_DATA.stats||{}, top=ADMIN_DATA.top||[];
  const max=Math.max(1,...top.map(t=>t.qty));
  return '<div class="apanel__head"><div><h2>التقارير</h2><p>الأكثر طلباً وإجمالي اليوم — بيتحدّث مع كل طلب جديد</p></div></div>'+
    statsHTML()+
    '<div class="card"><div class="panel__head"><h3>'+ico('chart')+'الأصناف الأكثر طلباً</h3><span style="font-size:12px;color:var(--muted)">من كل الطلبات</span></div>'+
      (top.length?top.map(t=>{const pc=Math.round(t.qty/max*100);
        return '<div class="bar"><div class="bar__top"><span style="color:var(--navy-800)">'+esc(t.name)+'</span>'+
        '<span>'+t.qty+' طلب · '+money(t.revenue)+' ج.م</span></div>'+
        '<div class="bar__track"><div class="bar__fill" style="width:'+pc+'%"></div></div></div>';}).join('')
        :'<div class="cart-empty">لسه مفيش طلبات كفاية لعمل تقرير</div>')+'</div>'+
    '<div class="card"><div class="panel__head"><h3>'+ico('wallet')+'ملخص</h3></div>'+
      '<div class="summary-line"><span>طلبات النهارده</span><b>'+(st.todayCount||0)+'</b></div>'+
      '<div class="summary-line"><span>إجمالي النهارده</span><b>'+money(st.todayTotal||0)+' ج.م</b></div>'+
      '<div class="summary-line"><span>إجمالي كل الطلبات</span><b>'+money(st.revenue||0)+' ج.م</b></div>'+
      '<div class="summary-line"><span>أصوات الاستطلاع</span><b>'+(st.votes||0)+'</b></div>'+
      '<div class="summary-line"><span>رسائل تواصل معنا</span><b>'+(st.messages||0)+'</b></div></div>';
}
function adminItems(){
  const items=ADMIN_DATA.items&&ADMIN_DATA.items.length?ADMIN_DATA.items:Api.items();
  const cur=editing?items.find(i=>i.id===editing):null;
  const imgs=Object.keys(IMG_KEYS);
  return '<div class="apanel__head"><div><h2>الأصناف والأسعار</h2><p>إضافة صنف جديد، تعديل السعر أو الوصف، أو إيقاف صنف مؤقتاً</p></div></div>'+
  '<div class="card"><h2 style="font-size:17px;margin-bottom:14px">'+(cur?'تعديل الصنف: '+esc(cur.name):'إضافة صنف جديد')+'</h2>'+
    '<form id="itemForm" class="form-grid">'+
      '<div class="field"><label>اسم الصنف <span class="req">*</span></label><input class="input" name="name" value="'+esc(cur?cur.name:'')+'" placeholder="مثال: سندوتش شاورما"></div>'+
      '<div class="field"><label>التصنيف</label><select name="cat">'+CATS.map(c=>'<option value="'+c.id+'"'+(cur&&cur.cat===c.id?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>السعر (ج.م) <span class="req">*</span></label><input class="input" name="price" type="number" min="0" step="1" value="'+(cur?cur.price:'')+'" placeholder="0"></div>'+
      '<div class="field"><label>ملصق (اختياري)</label><input class="input" name="tag" value="'+esc(cur?cur.tag||'':'')+'" placeholder="مثال: الأكثر طلباً"></div>'+
      '<div class="field full"><label>الوصف</label><input class="input" name="desc" value="'+esc(cur?cur.description||'':'')+'" placeholder="مكونات الصنف"></div>'+
      '<div class="field full"><label>الصورة</label><div class="img-pick" id="imgPick">'+
        imgs.map(k=>'<button type="button" data-img="'+k+'" class="'+(cur&&cur.img===k?'on':'')+'"><img src="/img/'+k+'.jpg" alt=""></button>').join('')+
      '</div><input type="hidden" name="img" value="'+esc(cur?cur.img:'rice_chicken')+'"></div>'+
      '<div class="full" style="display:flex;gap:10px"><button class="btn btn--blue" type="submit">'+(cur?'حفظ التعديلات':'إضافة الصنف')+'</button>'+
      (cur?'<button class="btn btn--ghost" type="button" id="cancelEdit">إلغاء</button>':'')+'</div>'+
    '</form></div>'+
  '<div class="tbl-wrap"><table><thead><tr><th>الصورة</th><th>الصنف</th><th>التصنيف</th><th>السعر</th><th>ظاهر</th><th>إجراءات</th></tr></thead><tbody>'+
    items.map(i=>'<tr><td><img src="'+imgOf(i.img)+'" alt=""></td>'+
      '<td><b style="color:var(--navy-800)">'+esc(i.name)+'</b><div style="font-size:11.5px;color:var(--muted)">'+esc((i.description||'').slice(0,46))+'</div></td>'+
      '<td>'+esc((CATS.find(c=>c.id===i.cat)||{}).name||'')+'</td>'+
      '<td><b>'+money(i.price)+'</b> ج.م</td>'+
      '<td><button class="switch'+(i.active?' on':'')+'" data-toggle="'+i.id+'" aria-label="تبديل الظهور"></button></td>'+
      '<td><div class="row-actions"><button class="mini-btn" data-edit="'+i.id+'" aria-label="تعديل">'+ico('edit')+'</button>'+
      '<button class="mini-btn danger" data-del="'+i.id+'" aria-label="حذف">'+ico('trash')+'</button></div></td></tr>').join('')+
  '</tbody></table></div>';
}
function adminToday(){
  const t=Api.today(),items=ADMIN_DATA.items||Api.items();
  return '<div class="apanel__head"><div><h2>طبق اليوم</h2><p>الطبق اللي يظهر في الصفحة الرئيسية وصفحة طبق اليوم — يتغيّر يومياً</p></div></div>'+
  '<div class="card"><form id="todayForm" class="form-grid">'+
    '<div class="field"><label>اختر الصنف</label><select name="itemId">'+items.map(i=>'<option value="'+i.id+'"'+(t.itemId===i.id?' selected':'')+'>'+esc(i.name)+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>السعر المعروض (ج.م)</label><input class="input" name="price" type="number" min="0" value="'+t.price+'"></div>'+
    '<div class="field full"><label>اسم الطبق على الصفحة</label><input class="input" name="title" value="'+esc(t.title||'')+'"></div>'+
    '<div class="field full"><label>وصف الطبق</label><textarea class="input" name="desc">'+esc(t.desc||'')+'</textarea></div>'+
    '<div class="full"><button class="btn btn--blue" type="submit">حفظ طبق اليوم</button></div></form></div>'+
  '<div class="card"><div class="panel__head"><h3>معاينة</h3></div>'+
    '<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><img src="'+imgOf(t.img)+'" alt="" style="width:180px;border-radius:14px">'+
    '<div><b style="font-size:16px;color:var(--navy-800)">'+esc(t.title||'')+'</b><div style="font-size:13px;color:var(--muted);max-width:52ch">'+esc(t.desc||'')+'</div>'+
    '<div style="font-weight:800;color:var(--navy-800);margin-top:8px">'+money(t.price)+' ج.م</div></div></div></div>';
}
function adminWeekly(){
  const w=Api.weekly(),items=ADMIN_DATA.items||Api.items();
  return '<div class="apanel__head"><div><h2>الوجبات الأسبوعية</h2><p>الأحد إلى الخميس — الجمعة والسبت إجازة ولا تظهر في الجدول</p></div></div>'+
  '<div class="card"><form id="weeklyForm"><div class="days-edit">'+
    w.map((d,i)=>'<div class="day-edit"><div class="day-edit__head"><b>'+esc(d.day)+'</b><img src="'+imgOf(d.img)+'" alt=""></div>'+
      '<div class="form-grid"><div class="field"><label>اسم الوجبة</label><input class="input" name="main'+i+'" value="'+esc(d.main)+'"></div>'+
      '<div class="field"><label>الصنف المرتبط (للإضافة للسلة)</label><select name="item'+i+'">'+
        items.map(it=>'<option value="'+it.id+'"'+(d.itemId===it.id?' selected':'')+'>'+esc(it.name)+'</option>').join('')+'</select></div>'+
      '<div class="field full"><label>المكونات (افصل بينها بفاصلة)</label><input class="input" name="sides'+i+'" value="'+esc((d.sides||[]).join('، '))+'"></div></div></div>').join('')+
  '</div><button class="btn btn--blue" type="submit" style="margin-top:14px">حفظ جدول الأسبوع</button></form></div>';
}
function adminPoll(){
  const p=ADMIN_DATA.poll||{options:[],total:0};
  const total=p.total||0;
  const rows=(p.options||[]).slice().sort((a,b)=>b.votes-a.votes);
  const sugg=ADMIN_DATA.suggestions||[];
  return '<div class="apanel__head"><div><h2>نتائج الاستطلاع</h2><p>'+total+' صوت · '+sugg.length+' اقتراح — بيتجمّع من كل الأجهزة</p></div></div>'+
  '<div class="card">'+(rows.length?rows.map(r=>{const pc=total?Math.round(r.votes/total*100):0;
    return '<div class="bar"><div class="bar__top"><span style="color:var(--navy-800)">'+esc(r.name||r.item_id)+'</span><span>'+pc+'% · '+r.votes+' صوت</span></div>'+
    '<div class="bar__track"><div class="bar__fill" style="width:'+pc+'%"></div></div></div>';}).join('')
    :'<div class="cart-empty">لسه مفيش تصويتات</div>')+'</div>'+
  '<div class="card"><div class="panel__head"><h3>اقتراحات الموظفين</h3></div>'+
    (sugg.length?sugg.map(sg=>'<div class="sugg">'+ico('sparkle')+'<div>'+esc(sg.text)+
      '<time>'+new Date(sg.ts).toLocaleString('ar-EG')+'</time></div></div>').join('')
      :'<div class="cart-empty">لا توجد اقتراحات</div>')+'</div>';
}
function adminMessages(){
  const m=ADMIN_DATA.messages||[];
  return '<div class="apanel__head"><div><h2>رسائل تواصل معنا</h2><p>'+m.length+' رسالة</p></div></div>'+
  '<div class="card">'+(m.length?m.map(x=>'<div class="sugg">'+ico('mail')+'<div><b style="color:var(--navy-800)">'+esc(x.name)+'</b> <span style="font-size:11px;color:var(--muted)" dir="ltr">'+esc(x.phone||'')+'</span><div>'+esc(x.msg)+'</div>'+
    '<time>'+new Date(x.ts).toLocaleString('ar-EG')+'</time></div></div>').join(''):'<div class="cart-empty">لا توجد رسائل</div>')+'</div>';
}
function adminSettings(){
  const s=Api.settings();
  const f=(n,l,v,type)=>'<div class="field"><label>'+l+'</label><input class="input" name="'+n+'" type="'+(type||'text')+'" value="'+esc(v||'')+'"></div>';
  return '<div class="apanel__head"><div><h2>الإعدادات</h2><p>بيانات الكافتيريا ومواعيد العمل وبيانات الدفع</p></div></div>'+
  '<div class="card"><form id="setForm" class="form-grid">'+
    f('brandAr','اسم الجهة',s.brandAr)+f('brandEn','الاسم بالإنجليزي',s.brandEn)+
    f('hours','ساعات العمل',s.hours)+f('breakfast','وقت الفطار',s.breakfast)+
    f('lunch','وقت الغداء',s.lunch)+f('phone','الهاتف',s.phone)+
    f('email','البريد الإلكتروني',s.email)+f('address','العنوان',s.address)+
    f('instapay','حساب إنستا باي',s.instapay)+f('wallet','رقم المحفظة الإلكترونية',s.wallet)+
    '<div class="full"><button class="btn btn--blue" type="submit">حفظ الإعدادات</button></div></form></div>'+
  '<div class="card"><div class="panel__head"><h3>'+ico('lock')+'تغيير كلمة المرور</h3></div>'+
    '<form id="passForm" class="form-grid">'+
      '<div class="field"><label>كلمة المرور الحالية</label><input class="input" name="current" type="password" autocomplete="current-password"></div>'+
      '<div class="field"><label>كلمة المرور الجديدة (٦ حروف على الأقل)</label><input class="input" name="next" type="password" autocomplete="new-password"></div>'+
      '<div class="full"><button class="btn btn--ghost" type="submit">تغيير كلمة المرور</button></div></form></div>'+
  '<div class="card"><div class="panel__head"><h3>نسخة احتياطية</h3></div>'+
    '<p class="card__sub">كل البيانات في قاعدة بيانات SQLite على السيرفر. تقدر تنزّل نسخة JSON كاملة في أي وقت.</p>'+
    '<a class="btn btn--ghost btn--sm" href="/api/admin/export">'+ico('download')+'تنزيل نسخة JSON</a></div>';
}
function bindAdmin(){
  const rl=$('#reloadAdmin');
  if(rl)rl.onclick=async()=>{try{await refreshAdmin();renderAdminPanel();toast('تم التحديث');}catch(e){toastErr('تعذّر التحديث');}};
  const ip=$('#imgPick');
  if(ip)ip.onclick=e=>{const b=e.target.closest('[data-img]');if(!b)return;
    $$('#imgPick button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
    $('#itemForm [name=img]').value=b.dataset.img;};
  const ifm=$('#itemForm');
  if(ifm)ifm.onsubmit=async e=>{e.preventDefault();
    const d=new FormData(ifm);
    const data={name:(d.get('name')||'').trim(),cat:d.get('cat'),price:Number(d.get('price'))||0,
      desc:d.get('desc')||'',img:d.get('img'),tag:d.get('tag')||''};
    if(!data.name){toastErr('اكتب اسم الصنف');return;}
    const btn=ifm.querySelector('button[type=submit]');btn.disabled=true;
    try{
      if(editing){await Api.updateItem(editing,data);editing=null;toast('تم تحديث الصنف');}
      else{await Api.addItem(data);toast('تمت إضافة الصنف');}
      await refreshAdmin();renderAdminPanel();
    }catch(err){toastErr(err.message||'تعذّر الحفظ');}
    finally{btn.disabled=false;}};
  const ce=$('#cancelEdit');if(ce)ce.onclick=()=>{editing=null;renderAdminPanel();};
  $$('[data-edit]').forEach(b=>b.onclick=()=>{editing=b.dataset.edit;renderAdminPanel();});
  $$('[data-del]').forEach(b=>b.onclick=async()=>{
    if(!confirm('حذف الصنف نهائياً؟'))return;
    try{await Api.removeItem(b.dataset.del);await refreshAdmin();renderAdminPanel();toast('تم حذف الصنف');}
    catch(err){toastErr(err.message||'تعذّر الحذف');}});
  $$('[data-toggle]').forEach(b=>b.onclick=async()=>{
    const it=(ADMIN_DATA.items||[]).find(i=>i.id===b.dataset.toggle);
    try{await Api.updateItem(b.dataset.toggle,{active:!it.active});await refreshAdmin();renderAdminPanel();
      toast(it.active?'تم إخفاء الصنف من الموقع':'تم إظهار الصنف');}
    catch(err){toastErr(err.message||'تعذّر التحديث');}});
  const tf=$('#todayForm');
  if(tf)tf.onsubmit=async e=>{e.preventDefault();const d=new FormData(tf);
    try{await Api.setToday({itemId:d.get('itemId'),title:d.get('title'),desc:d.get('desc'),price:Number(d.get('price'))||0});
      await refreshAdmin();renderAdminPanel();toast('تم حفظ طبق اليوم');}
    catch(err){toastErr(err.message||'تعذّر الحفظ');}};
  const wf=$('#weeklyForm');
  if(wf)wf.onsubmit=async e=>{e.preventDefault();
    const days=Api.weekly();
    try{
      for(let i=0;i<days.length;i++){
        await Api.setWeekDay(i,{main:wf['main'+i].value.trim(),itemId:wf['item'+i].value,
          sides:wf['sides'+i].value.split(/[،,]/).map(x=>x.trim()).filter(Boolean)});
      }
      await refreshAdmin();renderAdminPanel();toast('تم حفظ جدول الأسبوع');
    }catch(err){toastErr(err.message||'تعذّر الحفظ');}};
  $$('[data-status]').forEach(s=>s.onchange=async()=>{
    try{await Api.setOrderStatus(s.dataset.status,s.value);await refreshAdmin();renderAdminPanel();toast('تم تحديث حالة الطلب');}
    catch(err){toastErr(err.message||'تعذّر التحديث');}});
  $$('[data-delorder]').forEach(b=>b.onclick=async()=>{
    if(!confirm('حذف الطلب؟'))return;
    try{await Api.removeOrder(b.dataset.delorder);await refreshAdmin();renderAdminPanel();toast('تم حذف الطلب');}
    catch(err){toastErr(err.message||'تعذّر الحذف');}});
  const sf=$('#setForm');
  if(sf)sf.onsubmit=async e=>{e.preventDefault();const d=new FormData(sf);const o={};
    ['brandAr','brandEn','hours','breakfast','lunch','phone','email','address','instapay','wallet'].forEach(k=>o[k]=d.get(k));
    try{await Api.saveSettings(o);renderShell();renderAdminPanel();toast('تم حفظ الإعدادات');}
    catch(err){toastErr(err.message||'تعذّر الحفظ');}};
  const pf=$('#passForm');
  if(pf)pf.onsubmit=async e=>{e.preventDefault();
    try{await Api.changePassword(pf.current.value,pf.next.value);pf.reset();toast('تم تغيير كلمة المرور');}
    catch(err){toastErr(err.message||'تعذّر تغيير كلمة المرور');}};
}

/* ---------- boot ---------- */
(async function boot(){
  try{
    await Api.me();
    await refresh();
    if(ADMIN)await refreshAdmin();
  }catch(e){
    $('#app').innerHTML='<div class="wrap"><div class="sec"><div class="empty">'+ico('alert')+
      '<b>تعذّر الاتصال بالسيرفر</b><span>اتأكد إن السيرفر شغّال، وبعدين حدّث الصفحة.</span></div></div></div>';
    return;
  }
  renderShell();
  route();
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#drawer').classList.remove('open');
    const sh=$('#cartSheet');if(sh)sh.classList.remove('open');document.body.classList.remove('lock');}});
})();
