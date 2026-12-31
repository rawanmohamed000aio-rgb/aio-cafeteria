(function(){
'use strict';
/* ================= AIO Cafeteria — app ================= */

/* ---------- icons ---------- */
const ICONS={
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 coffee:'<path d="M4 9h12v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M16 10h2a2 2 0 1 1 0 4h-2"/><path d="M6 4v2M10 3v3M14 4v2"/>',
 tray:'<path d="M3 13h18"/><path d="M5 13a7 7 0 0 1 14 0"/><path d="M2 17h20"/><path d="M12 6V4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
 leaf:'<path d="M4 20c0-8 6-14 16-15 0 10-6 15-14 15"/><path d="M4 20c3-5 7-8 12-9"/>',
 chef:'<path d="M6 14a4 4 0 1 1 .6-7.9A4.5 4.5 0 0 1 12 4a4.5 4.5 0 0 1 5.4 2.1A4 4 0 1 1 18 14z"/><path d="M6 14h12v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
 utensils:'<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 12v9"/><path d="M17 3c-1.5 1-2 3-2 5s.5 3 2 3v10"/>',
 cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.6L20 7H6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 phone:'<path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
 pin:'<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
 check:'<path d="m5 13 4 4L19 7"/>',
 trash:'<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/>',
 edit:'<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m14 6 4 4"/>',
 eye:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/>',
 box:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.3a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H1a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 2.7 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H7a1.7 1.7 0 0 0 1-1.5V1a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 2.7a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V7a1.7 1.7 0 0 0 1.5 1H23a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
 download:'<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>',
 upload:'<path d="M12 21V9"/><path d="m7 13 5-5 5 5"/><path d="M4 3h16"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 heart:'<path d="M12 20s-7-4.4-7-9.3A4.1 4.1 0 0 1 12 7.6 4.1 4.1 0 0 1 19 10.7C19 15.6 12 20 12 20z"/>',
 arrow:'<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
 note:'<path d="M4 4h11l5 5v11H4z"/><path d="M8 12h8M8 16h5"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 tag:'<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
 sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.3 6.3 2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/>',
 alert:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.2"/>',
 truck:'<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>',
 store:'<path d="M4 10h16v10H4z"/><path d="M3 10l2-6h14l2 6"/><path d="M9 20v-6h6v6"/>',
 qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3M17 20h4"/>',
 fire:'<path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 1-3s0 2 2 2 2-4 2-8z"/>',
 bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1 1-2 1-3M13 7c0-1 1-2 1-3"/>',
 sand:'<path d="M3 15h18"/><path d="M5 15a7 7 0 0 1 14 0"/><path d="M12 8V5"/><path d="M4 19h16"/>',
 drink:'<path d="M6 4h12l-1.5 9a4 4 0 0 1-4 3.4h-1a4 4 0 0 1-4-3.4z"/><path d="M12 17v4M9 21h6"/>',
 cake:'<path d="M4 21h16"/><path d="M5 21v-6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6"/><path d="M12 12V9"/><path d="M12 5.5c0 .8-.6 1.5-1.4 1.5"/>',
 salad:'<path d="M3 12h18a9 9 0 0 1-9 8 9 9 0 0 1-9-8z"/><path d="M7 9c1-2 3-3 5-3s4 1 5 3"/>',
};
function ico(n,cls){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'+(cls?' class="'+cls+'"':'')+'>'+(ICONS[n]||'')+'</svg>';}

/* ---------- helpers ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Number(n||0).toLocaleString('en-US');
const uid=p=>p+'-'+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
/* Only photos she uploaded from the admin are shown. The ready-made photos that
   used to ship with the site are gone, so an item without an upload has no photo. */
const imgOf=k=>{if(!k)return '';k=String(k);if(/^(https?:|data:|\/)/.test(k))return k;return '';};
const hasImg=k=>!!imgOf(k);
const phBox=(cls,icon)=>'<div class="ph'+(cls?' '+cls:'')+'" aria-hidden="true">'+ico(icon||'utensils')+'</div>';
const picOr=(k,alt,icon)=>hasImg(k)?'<img src="'+esc(imgOf(k))+'" alt="'+esc(alt||'')+'">':phBox('',icon);
/* shrink a photo from the phone into a small JPEG data URL before uploading */
function shrinkImage(file,maxSide,quality){
  return new Promise((resolve,reject)=>{
    if(!file||!/^image\//.test(file.type||'')){reject(new Error('الملف ليس صورة'));return;}
    const url=URL.createObjectURL(file);
    const im=new Image();
    im.onload=()=>{
      try{
        let w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
        const s=Math.min(1,(maxSide||1200)/Math.max(w,h));
        w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));
        const c=document.createElement('canvas');c.width=w;c.height=h;
        const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);
        URL.revokeObjectURL(url);
        let q=quality||0.85,out=c.toDataURL('image/jpeg',q);
        while(out.length>1200000&&q>0.45){q-=0.1;out=c.toDataURL('image/jpeg',q);}
        resolve(out);
      }catch(e){URL.revokeObjectURL(url);reject(e);}
    };
    im.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('تعذّر قراءة الصورة'));};
    im.src=url;
  });
}
const todayIdx=new Date().getDay(); /* 0=Sun */
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
const nowStamp=()=>{const d=new Date();return d.toLocaleDateString('ar-EG',{day:'2-digit',month:'long'})+' - '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});};

/* ---------- photos ---------- */
function heroImg(){const s=(typeof Api!=='undefined'&&Api.settings)?Api.settings():{};return imgOf(s.heroImg||'hero');}
function photoBox(id,cur,hint){
  return '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">'+
    '<div id="pv-'+id+'" class="ph pv">'+(hasImg(cur)?'<img src="'+esc(imgOf(cur))+'" alt="">':ico('utensils'))+'</div>'+
    '<div style="display:flex;flex-direction:column;gap:6px">'+
      '<label class="btn btn--blue btn--sm" style="cursor:pointer;margin:0">'+ico('upload')+'اختر صورة من الجهاز'+
        '<input type="file" accept="image/*" style="display:none" data-photo-input="'+id+'"></label>'+
      '<span data-photo-hint="'+id+'" style="font-size:12px;color:var(--muted)">'+esc(hint||'من الهاتف المحمول أو الكمبيوتر')+'</span>'+
    '</div></div>'+
    '<input type="hidden" name="'+id+'" value="'+esc(cur||'')+'">';
}
function bindPhotoBoxes(root){
  $$('[data-photo-input]',root).forEach(inp=>{
    inp.onchange=async()=>{
      const id=inp.dataset.photoInput,f=inp.files&&inp.files[0];if(!f)return;
      const hint=$('[data-photo-hint="'+id+'"]',root),pv=$('#pv-'+id);
      try{
        if(hint)hint.textContent='جارٍ رفع الصورة...';
        const dataUrl=await shrinkImage(f,1200,0.85);
        const r=await Api.uploadImage(dataUrl);
        const hidden=$('[name="'+id+'"]',root);if(hidden)hidden.value=r.img;
        if(pv)pv.innerHTML='<img src="'+esc(r.img)+'" alt="">';
        if(hint)hint.textContent='تم رفع الصورة ✓';
      }catch(err){if(hint)hint.textContent='تعذّر رفع الصورة، يرجى المحاولة مرة أخرى';toastErr(err.message||'تعذّر رفع الصورة');}
    };
  });
}

/* ---------- seed data ---------- */
let CATS=[
 {id:'sandwiches',name:'السندوتشات',icon:'sand'},
 {id:'meals',name:'الوجبات',icon:'tray'},
 {id:'main',name:'الأطباق الرئيسية',icon:'utensils'},
 {id:'salads',name:'السلطات',icon:'salad'},
 {id:'appetizers',name:'المقبلات',icon:'bowl'},
 {id:'drinks',name:'المشروبات',icon:'drink'},
 {id:'desserts',name:'الحلويات',icon:'cake'},
];



/* ---------- API layer ----------
   The whole UI reads one in-memory snapshot (`DB`) that is refreshed from
   the server. Every change goes through the REST API, then the snapshot is
   refreshed, so what you see is what the database holds. */
const API_BASE='/api';
let DB={settings:{},items:[],categories:[],weekly:[],today:{},todaySlots:[],tables:{tables:[],open:true,cutoff:'08:30',booked:0,total:50},poll:{options:[],votes:{},total:0,voted:false,suggestions:[]}};
let ADMIN_DATA={orders:[],messages:[],suggestions:[],stats:{},top:[],poll:{options:[],total:0}};
let ADMIN=false;
const CART_KEY='aio_cart_v1';
const MYORDERS_KEY='aio_my_orders_v1';

async function req(path,opts){
  const o=Object.assign({headers:{'Content-Type':'application/json'}},opts||{});
  const r=await fetch(API_BASE+path,o);
  let data=null;
  try{data=await r.json();}catch(e){data=null;}
  if(!r.ok){
    const msg=(data&&data.error)||('خطأ '+r.status);
    const err=new Error(msg);err.status=r.status;throw err;
  }
  return data;
}

async function refresh(){
  const d=await req('/bootstrap');
  DB.settings=d.settings||{};
  DB.items=d.items||[];
  DB.categories=d.categories||[];
  DB.weekly=d.weekly||[];
  DB.today=d.today||{};
  DB.todaySlots=d.todaySlots||[];
  DB.tables=d.tables||{tables:[],open:true,cutoff:'08:30',booked:0,total:50};
  const p=d.poll||{options:[],total:0};
  const votes={};let total=0;
  (p.options||[]).forEach(o=>{votes[o.itemId||o.item_id]=o.votes||0;total+=o.votes||0;});
  DB.poll={options:(p.options||[]).map(o=>o.itemId||o.item_id),votes:votes,total:total,
    voted:!!p.voted,suggestions:p.suggestions||[],raw:p.options||[]};
  if(DB.categories.length)CATS=DB.categories;
  return DB;
}
async function refreshAdmin(){
  const d=await req('/admin/bootstrap');
  ADMIN_DATA={orders:d.orders||[],messages:d.messages||[],suggestions:d.suggestions||[],
    stats:d.stats||{},top:d.top||[],poll:d.poll||{options:[],total:0},items:d.items||[],
    dishTotals:d.dishTotals||[],todayDishTotals:d.todayDishTotals||[],tables:d.tables||null,day:d.day||''};
  if(d.items)DB.items=d.items;
  if(d.categories&&d.categories.length)ADMIN_CATS=d.categories;
  if(d.today)DB.today=d.today;
  if(d.todaySlots)DB.todaySlots=d.todaySlots;
  if(d.weekly)DB.weekly=d.weekly;
  if(d.settings)DB.settings=d.settings;
  if(d.categories&&d.categories.length)CATS=d.categories;
  return ADMIN_DATA;
}

/* ---------- cart: stays on this device ---------- */
function readCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]');}catch(e){return [];}}
function writeCart(c){try{localStorage.setItem(CART_KEY,JSON.stringify(c));}catch(e){}}
function readMyOrders(){try{return JSON.parse(localStorage.getItem(MYORDERS_KEY)||'[]');}catch(e){return [];}}
function saveMyOrder(o){const l=readMyOrders().filter(x=>x.no!==o.no);l.unshift({no:o.no,id:o.id,total:o.total,status:o.status,stamp:o.stamp,count:(o.items||[]).length});writeCart(readCart());try{localStorage.setItem(MYORDERS_KEY,JSON.stringify(l.slice(0,8)));}catch(e){}}

const Api={
  all(){return DB;},
  settings(){return DB.settings||{};},
  items(){return DB.items||[];},
  item(id){return (DB.items||[]).find(i=>i.id===id);},
  todaySlots(){return DB.todaySlots||[];},
  /* a cart line is either a menu dish or one of the four «طبق اليوم» slots she wrote */
  line(id){const it=this.item(id);if(it)return{id:it.id,name:it.name,price:it.price,img:it.img};
    const m=/^slot-(\d+)$/.exec(String(id||''));
    if(m){const s=(DB.todaySlots||[]).find(x=>Number(x.idx)===Number(m[1]));
      if(s&&String(s.title||'').trim())return{id:'slot-'+s.idx,name:s.title,price:Number(s.price)||0,img:s.img};}
    return null;},
  today(){return DB.today||{};},
  tables(){return DB.tables||{tables:[],open:true,cutoff:'08:30',booked:0,total:50};},
  weekly(){return DB.weekly||[];},
  poll(){return DB.poll;},
  myOrders(){return readMyOrders();},
  adminData(){return ADMIN_DATA;},

  /* ---- admin writes ---- */
  async login(username,password){const d=await req('/auth/login',{method:'POST',body:JSON.stringify({username,password})});ADMIN=true;return d;},
  async logout(){await req('/auth/logout',{method:'POST'});ADMIN=false;},
  async logoutAll(){const r=await req('/admin/logout-all',{method:'POST'});ADMIN=false;return r;},
  async me(){try{const d=await req('/auth/me');ADMIN=!!d.admin;return ADMIN;}catch(e){ADMIN=false;return false;}},
  async addItem(data){const r=await req('/admin/items',{method:'POST',body:JSON.stringify(data)});await refresh();return r;},
  async updateItem(id,data){const r=await req('/admin/items/'+encodeURIComponent(id),{method:'PUT',body:JSON.stringify(data)});await refresh();return r;},
  async removeItem(id){await req('/admin/items/'+encodeURIComponent(id),{method:'DELETE'});await refresh();},
  async uploadImage(dataUrl){return req('/admin/upload',{method:'POST',body:JSON.stringify({dataUrl})});},
  async setCategoryActive(id,active){const r=await req('/admin/categories/'+encodeURIComponent(id),{method:'PUT',body:JSON.stringify({active})});return r;},
  async setToday(o){const r=await req('/admin/today',{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async setTodaySlots(o){const r=await req('/admin/today-slots',{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async setWeekDay(idx,o){const r=await req('/admin/weekly/'+idx,{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async setOrderStatus(id,s){const r=await req('/admin/orders/'+encodeURIComponent(id)+'/status',{method:'PUT',body:JSON.stringify({status:s})});return r;},
  async removeOrder(id){await req('/admin/orders/'+encodeURIComponent(id),{method:'DELETE'});},
  async saveSettings(o){const r=await req('/admin/settings',{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async changePassword(current,next){return req('/admin/password',{method:'POST',body:JSON.stringify({current,next})});},
  async dailyReport(day){return req('/admin/reports/daily?date='+encodeURIComponent(day||''));},

  /* ---- public writes ---- */
  async placeOrder(payload){const r=await req('/orders',{method:'POST',body:JSON.stringify(payload)});saveMyOrder(r);return r;},
  async vote(ids){const r=await req('/poll/vote',{method:'POST',body:JSON.stringify({items:ids})});return r;},
  async suggest(text){return req('/poll/suggestions',{method:'POST',body:JSON.stringify({text})});},
  async sendMessage(m){return req('/messages',{method:'POST',body:JSON.stringify(m)});},

  /* ---- cart ---- */
  cart(){return readCart().map(c=>{const it=this.line(c.id);return it?{id:c.id,name:it.name,price:it.price,img:it.img,qty:c.qty}:null;}).filter(Boolean);},
  cartCount(){return readCart().reduce((s,c)=>s+c.qty,0);},
  cartTotal(){return readCart().reduce((s,c)=>{const it=this.line(c.id);return s+(it?it.price*c.qty:0);},0);},
  addToCart(id,q){const c=readCart();const l=c.find(x=>x.id===id);if(l)l.qty+=q||1;else c.push({id,qty:q||1});writeCart(c);},
  setQty(id,q){let c=readCart();const l=c.find(x=>x.id===id);if(!l)return;l.qty=q;if(l.qty<=0)c=c.filter(x=>x.id!==id);writeCart(c);},
  clearCart(){writeCart([]);},
};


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
  const menuItem=Api.item(id);
  if(menuItem&&!menuItem.active)return;
  const it=Api.line(id);if(!it)return;
  Api.addToCart(id,1);cartBadge();renderCartPanels();
  if(btn){btn.classList.add('on');setTimeout(()=>btn.classList.remove('on'),700);}
  toast('تمت إضافة '+it.name+' إلى السلة');
}

const NAV=[['#/','الرئيسية'],['#/menu','قائمة الطعام'],['#/today','طبق اليوم'],['#/order','الطلبات'],['#/poll','استطلاع الرأي'],['#/contact','تواصل معنا']];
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
      '<div class="drawer__foot">وقت الفطار: '+esc(s.breakfast||'')+'<br>وقت الغداء: '+esc(s.lunch||'')+'</div></div>';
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
      '<p style="font-size:12.5px;color:#93b1cd;margin-top:14px;max-width:34ch;line-height:1.8">منصة الكافتيريا الرقمية: قائمة الطعام، طبق اليوم، وتسجيل الطلبات لموظفي الشركة.</p></div>'+
    '<div><h4>روابط سريعة</h4><div class="foot__links">'+
      '<a href="#/">الرئيسية</a><a href="#/menu">قائمة الطعام</a><a href="#/today">طبق اليوم</a>'+
      '<a href="#/order">الطلبات</a><a href="#/poll">استطلاع الرأي</a><a href="#/contact">تواصل معنا</a></div></div>'+
    '<div><h4>تواصل معنا</h4><div class="foot__contact">'+
      '<div>'+ico('mail')+'<span>'+esc(s.email||'')+'</span></div>'+
      '<div>'+ico('pin')+'<span>'+esc(s.address||'')+'</span></div>'+
      '<div>'+ico('coffee')+'<span>وقت الفطار: '+esc(s.breakfast||'')+'</span></div>'+
      '<div>'+ico('tray')+'<span>وقت الغداء: '+esc(s.lunch||'')+'</span></div>'+
      '</div></div>'+
    '<div style="display:flex;flex-direction:column;align-items:center"><div class="foot__qr">'+QR_SVG+'</div>'+
      '<div class="foot__qr-note">امسح الرمز للوصول إلى الموقع من الهاتف المحمول</div></div>'+
  '</div>'+
  '<div class="foot__bar"><span>© جميع الحقوق محفوظة - '+esc(s.brandAr||'')+'</span>'+
  '<span>غذاء صحي .. طاقة أفضل '+ico('heart')+'</span></div>';
}

const ROUTES={'#/':viewHome,'#/menu':viewMenu,'#/today':viewToday,'#/order':viewOrder,'#/poll':viewPoll,'#/contact':viewContact,'#/admin':viewAdmin};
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
      '<b>تعذّر الاتصال بالخادم</b><span>يرجى التأكد من تشغيل الخادم ومن توفر الاتصال بالإنترنت، ثم إعادة تحميل الصفحة.</span></div></div></div>';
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


const pheroBG=()=>{const u=imgOf(heroImg());return u?'<div class="phero__bg" style="background-image:url('+esc(u)+')"></div>':'';};

/* ---------- home ---------- */
function viewHome(el){
  const s=Api.settings();
  el.innerHTML=
  '<section class="hero">'+(hasImg(heroImg())?'<div class="hero__bg" style="background-image:url('+esc(imgOf(heroImg()))+')"></div>':'')+
    '<div class="hero__in"><span class="hero__kicker">'+ico('heart')+' مرحباً بكم في</span>'+
      '<h1>كافتيريا الشركة</h1>'+
      '<p class="hero__sub">غذاء لذيذ .. طاقة أفضل</p>'+
      '<div class="hero__cta"><a class="btn btn--gold btn--lg" href="#/today">اطلب من طبق اليوم</a>'+
        '<a class="btn btn--ghost btn--lg" href="#/menu" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.35)">المنيو</a></div>'+
      '<div class="hero__feats">'+
        '<span class="feat-chip">'+ico('smile')+'مذاق مميز</span>'+
        '<span class="feat-chip">'+ico('leaf')+'مكونات صحية</span>'+
        '<span class="feat-chip">'+ico('chef')+'جودة عالية</span>'+
        '<span class="feat-chip">'+ico('utensils')+'أطعمة طازجة</span></div>'+
    '</div></section>'+

  '<section class="sec"><div class="wrap">'+
    '<div class="sec__head"><span class="sec__icon">'+ico('chef')+'</span>'+
      '<h2>مواعيد الوجبات</h2>'+
      '<p>نقدم لكم وجبات لذيذة طوال أيام الأسبوع من الأحد إلى الخميس</p></div>'+
    '<div class="info-grid">'+
      '<div class="info-card"><div class="info-card__ico">'+ico('coffee')+'</div><h3>وقت الفطار</h3>'+
        '<span class="info-card__val">'+ico('clock')+'<span dir="ltr">'+esc(s.breakfast)+'</span></span></div>'+
      '<div class="info-card"><div class="info-card__ico">'+ico('tray')+'</div><h3>وقت الغداء</h3>'+
        '<span class="info-card__val">'+ico('clock')+'<span dir="ltr">'+esc(s.lunch)+'</span></span></div>'+
    '</div>'+
  '</div></section>'+

  '<section class="band" style="background:var(--blue-50)"><div class="band__in">'+
    '<div style="flex:1;min-width:260px"><h2 style="color:var(--navy-800)">وجباتك المفضلة في مكان واحد</h2>'+
    '<p style="color:var(--muted)">اختر من طبق اليوم، وحدّد طريقة الطلب: تناول في الكافتيريا على طاولة (٥٠ طاولة، كل طاولة ٤ أفراد) أو استلام تيك أواي، علماً بأن الحجز والدفع نقداً حتى الساعة ٨:٣٠ صباحاً. ورأيك يساعدنا في تطوير القائمة.</p></div>'+
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn--blue" href="#/today">احجز من طبق اليوم</a>'+
    '<a class="btn btn--ghost" href="#/poll">شاركنا رأيك</a></div></div></section>';
}

/* ---------- the four «طبق اليوم» slots: free text she writes in the admin ---------- */
function orderOpen(){return !!Api.tables().open;}
function todaySlotList(){return (Api.todaySlots()||[]).filter(s=>String(s.title||'').trim()&&s.active!==false);}
function slotCard(s,open){
  const id='slot-'+s.idx,inCart=Api.cart().find(c=>c.id===id),canOrder=s.price!=null;
  const catName=((typeof CATS!=='undefined'?CATS:[])||[]).find(c=>c.id===s.cat);
  return '<article class="dish">'+
    '<div class="dish__img">'+picOr(s.img,s.title)+
      (catName?'<span class="tag">'+esc(catName.name)+'</span>':'')+'</div>'+
    '<div class="dish__body"><div class="dish__name">'+esc(s.title)+'</div>'+
      (String(s.desc||'').trim()?'<div class="dish__desc">'+esc(s.desc)+'</div>':'')+
      '<div class="dish__foot">'+(s.price!=null?'<span class="price">'+money(s.price)+' <small>ج.م</small></span>':'<span></span>')+
      (canOrder?'<button class="add'+(inCart?' on':'')+'" data-add="'+id+'" aria-label="أضف للسلة">'+(inCart?ico('check'):ico('plus'))+'</button>':'')+
      '</div></div></article>';
}
function todaySlotsHTML(open){
  const list=todaySlotList();
  if(!list.length)return '<div class="empty">'+ico('chef')+'<b>لم تُحدَّد أصناف اليوم بعد</b><span>تُحدَّد من لوحة التحكم ← طبق اليوم</span></div>';
  return '<div class="items">'+list.map(s=>slotCard(s,open)).join('')+'</div>';
}

/* ---------- menu: a display menu only, no ordering from here ---------- */
let menuState={cat:'all',q:''};
function viewMenu(el){
  const cats=CATS,items=Api.items().filter(i=>i.active),hero=imgOf(heroImg());
  el.innerHTML=
  '<section class="phero">'+(hero?'<div class="phero__bg" style="background-image:url('+esc(hero)+')"></div>':'')+
    '<div class="phero__in"><h1>قائمة الطعام</h1><p>أشهى الأطباق .. بنكهات مميزة</p></div></section>'+
  '<div class="wrap"><div class="sec sec--tight">'+
    '<div class="order-note">'+ico('info')+'<span>هذه الصفحة لعرض قائمة الطعام فقط. الحجز والطلب من صفحة <b>طبق اليوم</b>.</span>'+
      '<a class="btn btn--gold btn--sm" href="#/today">اطلب من طبق اليوم</a></div>'+
    '<div class="cats" id="cats">'+
      '<button class="cat'+(menuState.cat==='all'?' on':'')+'" data-cat="all">'+ico('list')+'كل الأصناف <span class="cat__n">'+items.length+'</span></button>'+
      cats.map(c=>'<button class="cat'+(menuState.cat===c.id?' on':'')+'" data-cat="'+c.id+'">'+ico(c.icon)+esc(c.name)+
        ' <span class="cat__n">'+items.filter(i=>i.cat===c.id).length+'</span></button>').join('')+'</div>'+
    '<div class="field" style="margin:6px 0 20px"><input class="input" id="menuSearch" placeholder="ابحث عن صنف..." value="'+esc(menuState.q)+'"></div>'+
    '<div id="menuList"></div>'+
  '</div></div>';
  $('#cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;menuState.cat=b.dataset.cat;
    $$('#cats .cat').forEach(c=>c.classList.toggle('on',c.dataset.cat===menuState.cat));renderMenuList();};
  $('#menuSearch').oninput=e=>{menuState.q=e.target.value.trim();renderMenuList();};
  renderMenuList();
}
function renderMenuList(){
  const q=menuState.q.toLowerCase();
  const items=Api.items().filter(i=>i.active&&(!q||i.name.toLowerCase().includes(q)||(i.desc||'').toLowerCase().includes(q)));
  const list=$('#menuList');if(!list)return;
  if(!items.length){list.innerHTML='<div class="empty">'+ico('search')+'<b>لا توجد نتائج</b><span>حاول البحث بكلمة أخرى أو اختر قسماً مختلفاً</span></div>';return;}
  const cats=menuState.cat==='all'?CATS:CATS.filter(c=>c.id===menuState.cat);
  list.innerHTML=cats.map(c=>{
    const arr=items.filter(i=>i.cat===c.id);if(!arr.length)return '';
    return '<div class="cat-group"><div class="cat-group__head">'+ico(c.icon)+'<h3>'+esc(c.name)+'</h3><span class="cat-group__line"></span></div>'+
      '<div class="items">'+arr.map(dishCard).join('')+'</div></div>';
  }).join('');
}
function dishCard(it){
  return '<article class="dish">'+
    '<div class="dish__img">'+picOr(it.img,it.name)+
      (it.tag?'<span class="tag'+(it.tag==='طبق اليوم'?' tag--gold':'')+'">'+esc(it.tag)+'</span>':'')+'</div>'+
    '<div class="dish__body"><div class="dish__name">'+esc(it.name)+'</div>'+
      '<div class="dish__desc">'+esc(it.desc||'')+'</div>'+
      '<div class="dish__foot"><span class="price">'+money(it.price)+' <small>ج.م</small></span></div></div></article>';
}
/* the + button lives only on the «طبق اليوم» page */
function orderCard(it){
  const inCart=Api.cart().find(c=>c.id===it.id),open=orderOpen();
  return '<article class="dish">'+
    '<div class="dish__img">'+picOr(it.img,it.name)+
      (it.tag?'<span class="tag'+(it.tag==='طبق اليوم'?' tag--gold':'')+'">'+esc(it.tag)+'</span>':'')+'</div>'+
    '<div class="dish__body"><div class="dish__name">'+esc(it.name)+'</div>'+
      '<div class="dish__desc">'+esc(it.desc||'')+'</div>'+
      '<div class="dish__foot"><span class="price">'+money(it.price)+' <small>ج.م</small></span>'+
      (open?'<button class="add'+(inCart?' on':'')+'" data-add="'+it.id+'" aria-label="أضف '+esc(it.name)+'">'+(inCart?ico('check'):ico('plus'))+'</button>':'')+
      '</div></div></article>';
}
function cartPanelInner(){
  const lines=Api.cart(),open=orderOpen(),tb=Api.tables();
  if(!lines.length)return '<div class="panel__head"><h3>'+ico('cart')+'سلة الطلب</h3></div>'+
    '<div class="cart-empty">'+ico('cart')+'<div style="margin-top:8px">لا توجد أصناف في سلة الطلب بعد</div></div>'+
    (open?'<a class="btn btn--block btn--sm" href="#/today">اختر من طبق اليوم</a>':'');
  return '<div class="panel__head"><h3>'+ico('cart')+'سلة الطلب</h3><span style="font-size:12px;color:var(--muted)">'+Api.cartCount()+' صنف</span></div>'+
    lines.map(l=>'<div class="cart-line">'+(hasImg(l.img)?'<img src="'+esc(imgOf(l.img))+'" alt="">':phBox('ph--sm'))+
      '<div class="cart-line__t"><b>'+esc(l.name)+'</b><span>'+money(l.price)+' ج.م</span></div>'+
      '<div class="qty"><button data-qty="-" data-id="'+l.id+'" aria-label="تقليل الكمية">−</button><span>'+l.qty+'</span><button data-qty="+" data-id="'+l.id+'" aria-label="زيادة الكمية">+</button>'+
      '<button class="qty__del" data-remove="'+l.id+'" aria-label="حذف الصنف">'+ico('trash')+'</button></div></div>').join('')+
    '<div class="cart-total"><span>الإجمالي</span><span>'+money(Api.cartTotal())+' ج.م</span></div>'+
    '<button class="cart-clear" data-clear>'+ico('trash')+'<span>تفريغ السلة</span></button>'+
    (open?'<a class="btn btn--block" href="#/order">إتمام الطلب والحجز</a>'
         :'<div class="closed-note">'+ico('clock')+'<span>انتهى وقت الحجز لهذا اليوم — الحجز والدفع نقداً حتى الساعة '+esc(tb.cutoff)+' صباحاً</span></div>');
}
function renderCartPanels(){
  const p=$('#cartPanel');if(p){p.innerHTML=cartPanelInner();bindSide();}
  const sh=$('#cartSheetBody');
  if(sh&&$('#cartSheet').classList.contains('open'))renderCartSheet();
  cartBadge();
}
function renderCartSheet(){
  const b=$('#cartSheetBody');if(!b)return;
  b.innerHTML='<div class="panel__head"><h3>'+ico('cart')+'سلة الطلب</h3><span style="font-size:12px;color:var(--muted)">'+Api.cartCount()+' صنف</span></div>'+
    cartPanelInner().replace(/<div class="panel__head">[\s\S]*?<\/div>/,'')+
    '<button class="btn btn--ghost btn--block" style="margin-top:10px" data-close-sheet2>متابعة التسوق</button>';
  $$('[data-close-sheet2]').forEach(x=>x.onclick=()=>{$('#cartSheet').classList.remove('open');document.body.classList.remove('lock');});
  bindSide();
}
function bindSide(){
  $$('[data-add]').forEach(b=>{b.onclick=()=>addToCart(b.dataset.add,b);});
  $$('[data-remove]').forEach(b=>{b.onclick=()=>{
    Api.setQty(b.dataset.remove,0);renderCartPanels();
    if($('#menuList'))renderMenuList();
    if($('#todayItems'))renderTodayItems();
    toast('تم حذف الصنف من سلة الطلب');
  };});
  $$('[data-clear]').forEach(b=>{b.onclick=()=>{Api.clearCart();renderCartPanels();if($('#todayItems'))renderTodayItems();toast('تم تفريغ سلة الطلب');};});
  $$('[data-qty]').forEach(b=>{b.onclick=()=>{
    const id=b.dataset.id,cur=(Api.cart().find(c=>c.id===id)||{qty:0}).qty;
    Api.setQty(id,b.dataset.qty==='+'?cur+1:cur-1);renderCartPanels();
    if($('#menuList'))renderMenuList();
    if($('#todayItems'))renderTodayItems();
  };});
}
function cartAside(){
  const tb=Api.tables();
  return '<aside class="side">'+
    '<div class="panel" id="cartPanel">'+cartPanelInner()+'</div>'+
    '<div class="panel"><div class="panel__head"><h3>'+ico('info')+'الحجز والدفع</h3></div>'+
      '<ul class="side-list">'+
        '<li>'+ico('clock')+'<span>الحجز والدفع نقداً حتى الساعة <b>'+esc(tb.cutoff)+' صباحاً</b>، وبعد ذلك يُغلق الحجز لهذا اليوم.</span></li>'+
        '<li>'+ico('store')+'<span>تتسع كل طاولة لـ<b>٤ أفراد</b>، ولا يمكن حجز الطاولة المحجوزة مرة أخرى في اليوم نفسه.</span></li>'+
        '<li>'+ico('tray')+'<span>ولمن يستلم طلبه تيك أواي، اختر <b>استلام تيك أواي</b> عند الطلب، دون حجز طاولة.</span></li>'+
        '<li>'+ico('wallet')+'<span>الدفع نقداً في الكافتيريا.</span></li>'+
      '</ul></div></aside>';
}

/* ---------- today: the only page you order from ---------- */
function viewToday(el){
  const tb=Api.tables(),open=!!tb.open;
  el.innerHTML=
  '<section class="phero">'+pheroBG()+
    '<div class="phero__in"><h1>طبق اليوم</h1><p>أصناف اليوم التي تقدمها الكافتيريا</p></div></section>'+
  '<div class="wrap">'+
    (open?'':'<div class="closed-banner">'+ico('clock')+'<div><b>الحجز والدفع نقداً حتى الساعة '+esc(tb.cutoff)+' صباحاً</b></div></div>')+
    '<div class="sec sec--tight"><div class="sec__head sec__head--start"><h2>أصناف اليوم</h2><p>الأصناف التي تقدمها الكافتيريا اليوم — اختر ثم حدّد طريقة الطلب: تناول في الكافتيريا مع حجز طاولة أو استلام تيك أواي</p></div></div>'+
    '<div class="menu-shell"><div id="todayItems">'+todaySlotsHTML(open)+'</div>'+cartAside()+'</div>'+
  '</div>'+
  '<button class="cart-fab" id="cartFab">'+ico('cart')+'<span>سلة الطلب</span><span class="n" id="fabCount" style="display:none">0</span></button>'+
  '<div class="sheet" id="cartSheet"><div class="sheet__scrim" data-close-sheet></div><div class="sheet__panel">'+
    '<div class="sheet__grab"></div><div id="cartSheetBody"></div></div></div>';
  const fab=$('#cartFab');
  if(fab)fab.onclick=()=>{renderCartSheet();$('#cartSheet').classList.add('open');document.body.classList.add('lock');};
  $$('[data-close-sheet]').forEach(b=>b.onclick=()=>{$('#cartSheet').classList.remove('open');document.body.classList.remove('lock');});
  bindSide();cartBadge();
}
function renderTodayItems(){
  const box=$('#todayItems');if(!box)return;
  box.innerHTML=todaySlotsHTML(orderOpen());
  bindSide();
}

/* ---------- order ---------- */
let lastOrder=null;
const STATUS={new:['جديد','st-new'],prep:['قيد التحضير','st-prep'],ready:['جاهز للاستلام','st-ready'],done:['مكتمل','st-done'],cancel:['ملغي','st-cancel']};
const PAY={cash:'نقداً عند الاستلام'};
const PICK={counter:'استلام من الكافتيريا'};
/* where the food is eaten: الأكل في الكافتيريا على طاولة، أو تيك أواي بدون طاولة */
const PLACE={cafeteria:'تناول في الكافتيريا',takeaway:'استلام تيك أواي'};
const isTakeaway=o=>!!o&&o.place==='takeaway';
/* Arabic count for the report summary: 1 طلب، طلبان، ٤ طلبات، ١٥ طلباً */
function arCount(n,one,two,few,many){n=Number(n)||0;if(n===1)return one;if(n===2)return two;if(n>=3&&n<=10)return money(n)+' '+few;return money(n)+' '+many;}
function placeLabel(o){
  return isTakeaway(o)?'<b style="color:var(--navy-800)">استلام تيك أواي</b>':'<span style="color:var(--muted)">تناول في الكافتيريا</span>';
}
function viewOrder(el){
  const lines=Api.cart(),total=Api.cartTotal(),s=Api.settings(),tb=Api.tables();
  el.innerHTML='<section class="phero">'+pheroBG()+
    '<div class="phero__in"><h1>الحجز والطلب</h1><p>الاسم، ورقم الموظف، وطريقة الطلب: تناول في الكافتيريا مع حجز طاولة، أو استلام تيك أواي، والدفع نقداً</p></div></section>'+
    '<div class="wrap">'+(lastOrder?orderSuccess(lastOrder):orderForm(lines,total,s,tb))+
    myOrders()+'</div>';
  bindSide();
  const f=$('#orderForm');
  if(f){f.onsubmit=e=>{e.preventDefault();submitOrder(f).catch(()=>toast('تعذّر تسجيل الطلب'));};bindPlace(f);}
  const nf=$('#newOrderBtn');if(nf)nf.onclick=()=>{lastOrder=null;route();};
}
function orderForm(lines,total,s,tb){
  if(!tb.open)return '<div class="sec"><div class="card" style="max-width:640px;margin:0 auto;text-align:center">'+
    '<div class="ok-ico" style="background:#fdf3e3;color:#c9761a">'+ico('clock')+'</div>'+
    '<h2>انتهى وقت الحجز لهذا اليوم</h2><p class="card__sub">الحجز والدفع نقداً حتى الساعة '+esc(tb.cutoff)+' صباحاً، ويُستأنف الحجز في اليوم التالي.</p>'+
    '<a class="btn btn--ghost" href="#/today">رجوع لطبق اليوم</a></div></div>';
  if(!lines.length)return '<div class="sec"><div class="empty">'+ico('cart')+
    '<b>سلة الطلب فارغة</b><span style="display:block;margin-bottom:16px">يرجى اختيار الأصناف من صفحة طبق اليوم أولاً</span>'+
    '<a class="btn btn--blue" href="#/today">اطلب من طبق اليوم</a></div></div>';
  return '<div class="order-grid"><form class="card" id="orderForm" novalidate>'+
    '<h2>بيانات الطلب</h2><p class="card__sub">كل الحقول المطلوبة عليها علامة *</p>'+
    '<div class="field-row"><div class="field"><label>الاسم <span class="req">*</span></label>'+
      '<input class="input" name="name" placeholder="اسم الموظف"><div class="err-msg">يرجى كتابة الاسم</div></div>'+
      '<div class="field"><label>رقم الموظف <span class="req">*</span></label>'+
      '<input class="input" name="emp" placeholder="مثال: 1024"><div class="err-msg">يرجى كتابة رقم الموظف</div></div></div>'+
    placePicker()+
    '<div id="tableWrap">'+tablePicker(tb)+'</div>'+
    '<div class="field"><label>ملاحظات (اختياري)</label><textarea class="input" name="notes" placeholder="أي تفاصيل إضافية عن الطلب"></textarea></div>'+
    '<button class="btn btn--blue btn--lg btn--block" type="submit">تأكيد الطلب والحجز</button></form>'+
    '<aside class="side" style="position:static">'+orderSummary(lines,total)+
      '<div class="note">'+ico('info')+'<span>الأسعار بالجنيه المصري. الدفع نقداً في الكافتيريا، والحجز والدفع حتى الساعة '+esc(tb.cutoff)+' صباحاً.</span></div></aside></div>';
}
function placePicker(){
  return '<div class="field full"><label>حجز كافيتيريا أو تيك أواي <span class="req">*</span></label>'+
    '<p class="hint-line">اختر «تناول في الكافتيريا» لحجز طاولة لمجموعة لا تزيد على أربعة أفراد، أو «استلام تيك أواي» لشخص واحد دون حجز طاولة.</p>'+
    '<div class="place-grid" id="placeGrid">'+
      '<label class="place-card"><input type="radio" name="place" value="cafeteria" checked>'+
        '<span class="place-card__ico">'+ico('store')+'</span>'+
        '<span class="place-card__t"><b>تناول في الكافتيريا</b><span>لمجموعة لا تزيد على ٤ أفراد، مع حجز طاولة</span></span></label>'+
      '<label class="place-card"><input type="radio" name="place" value="takeaway">'+
        '<span class="place-card__ico">'+ico('tray')+'</span>'+
        '<span class="place-card__t"><b>استلام تيك أواي</b><span>لشخص واحد، دون حجز طاولة</span></span></label>'+
    '</div></div>';
}
function bindPlace(f){
  const sync=()=>{
    const p=f.querySelector('input[name="place"]:checked');
    const takeaway=!!p&&p.value==='takeaway';
    const tw=$('#tableWrap',f);if(tw)tw.style.display=takeaway?'none':'';
    const btn=f.querySelector('button[type="submit"]');
    if(btn)btn.textContent=takeaway?'تأكيد طلب التيك أواي':'تأكيد الطلب والحجز';
  };
  $$('input[name="place"]',f).forEach(r=>{r.onchange=sync;});
  sync();
}
function tablePicker(tb){
  return '<div class="field full"><label>رقم الطاولة <span class="req">*</span></label>'+
    '<p class="hint-line">'+tb.booked+' من '+tb.total+' طاولة محجوزة اليوم — تتسع كل طاولة لـ٤ أفراد، ولا يمكن حجز الطاولة المحجوزة مرة أخرى.</p>'+
    '<div class="tgrid" id="tgrid">'+tb.tables.map(t=>'<label class="tcell'+(t.booked?' taken':'')+'">'+
      '<input type="radio" name="table" value="'+t.no+'"'+(t.booked?' disabled':'')+'>'+
      '<span class="tcell__no">'+t.no+'</span>'+
      '<span class="tcell__st">'+(t.booked?'تم الحجز':'متاحة')+'</span></label>').join('')+'</div></div>';
}
function orderSummary(lines,total){
  return '<div class="panel"><div class="panel__head"><h3>'+ico('cart')+'ملخص الطلب</h3></div>'+
    lines.map(l=>'<div class="cart-line">'+(hasImg(l.img)?'<img src="'+esc(imgOf(l.img))+'" alt="">':phBox('ph--sm'))+'<div class="cart-line__t"><b>'+esc(l.name)+'</b>'+
      '<span>'+money(l.price)+' ج.م × '+l.qty+'</span></div>'+
      '<div class="qty"><button data-qty="-" data-id="'+l.id+'" aria-label="تقليل الكمية">−</button><span>'+l.qty+'</span><button data-qty="+" data-id="'+l.id+'" aria-label="زيادة الكمية">+</button>'+
      '<button class="qty__del" data-remove="'+l.id+'" aria-label="حذف الصنف">'+ico('trash')+'</button></div></div>').join('')+
    '<div class="summary-line"><span>عدد الأصناف</span><b>'+Api.cartCount()+'</b></div>'+
    '<div class="summary-total"><span>الإجمالي</span><span>'+money(total)+' ج.م</span></div></div>';
}
async function submitOrder(f){
  const d=new FormData(f);let ok=true;
  const name=(d.get('name')||'').trim(),emp=(d.get('emp')||'').trim();
  const setBad=(n,bad)=>{const el2=f.querySelector('[name="'+n+'"]');const fl=el2.closest('.field');fl.classList.toggle('bad',bad);if(bad)ok=false;};
  setBad('name',!name);setBad('emp',!emp);
  if(!Api.cart().length){toast('سلة الطلب فارغة، يرجى اختيار أصناف أولاً');return;}
  const placeEl=f.querySelector('input[name="place"]:checked');
  const place=placeEl&&placeEl.value==='takeaway'?'takeaway':'cafeteria';
  const picked=f.querySelector('input[name="table"]:checked');
  if(place==='cafeteria'&&!picked){toast('يرجى اختيار رقم الطاولة');ok=false;}
  if(!ok){toast('يرجى مراجعة الحقول المطلوبة');return;}
  const lines=Api.cart();
  try{
    const order=await Api.placeOrder({name:name,emp:emp,place:place,
      table:place==='cafeteria'?Number(picked.value):null,
      notes:(d.get('notes')||'').trim(),items:lines.map(l=>({id:l.id,qty:l.qty}))});
    Api.clearCart();lastOrder=order;route();
  }catch(e){
    toast(e.message||'تعذّر تسجيل الطلب');
    try{await refresh();}catch(_){}
    if(e.status===409||e.status===403)route();
  }
}
function orderSuccess(o){
  const takeaway=isTakeaway(o);
  return '<div class="sec"><div class="card ok-card" style="max-width:640px;margin:0 auto">'+
    '<div class="ok-ico">'+ico('check')+'</div><h2>'+(takeaway?'تم تسجيل طلب التيك أواي':'تم تسجيل الطلب وحجز الطاولة')+'</h2>'+
    '<p class="card__sub">الدفع نقداً. سيُحضَّر الطلب وسيصلك إشعار عند جاهزيته.</p>'+
    '<div class="order-no">'+ico('tag')+esc(o.no)+'</div>'+
    '<div style="text-align:start;max-width:420px;margin:0 auto">'+
      o.items.map(i=>'<div class="summary-line"><span>'+esc(i.name)+' × '+i.qty+'</span><b>'+money(i.price*i.qty)+' ج.م</b></div>').join('')+
      '<div class="summary-line"><span>طريقة الطلب</span><b>'+(takeaway?'استلام تيك أواي · لشخص واحد':('تناول في الكافتيريا'+(o.tableNo?(' · طاولة '+o.tableNo+' · ٤ أفراد'):'')))+'</b></div>'+
      '<div class="summary-line"><span>الدفع</span><b>نقداً في الكافتيريا</b></div>'+
      '<div class="summary-total"><span>الإجمالي</span><span>'+money(o.total)+' ج.م</span></div></div>'+
    '<div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">'+
      '<button class="btn btn--blue" id="newOrderBtn">تسجيل طلب آخر</button>'+
      '<a class="btn btn--ghost" href="#/today">رجوع لطبق اليوم</a></div></div></div>';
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
  el.innerHTML='<section class="phero">'+pheroBG()+
    '<div class="phero__in"><h1>استطلاع رأي الموظفين</h1><p>رأيك يساعدنا في تطوير قائمة الكافتيريا</p></div></section>'+
  '<div class="wrap"><div class="poll-grid">'+
    '<div class="card"><h2>ما هي الأصناف الأكثر طلباً بالنسبة لك؟</h2>'+
      '<p class="card__sub">اختر حتى ٣ أصناف '+(voted?'— تم تسجيل تصويتك بالفعل، شكراً لك':'')+'</p>'+
      (opts.length?'<form id="pollForm">'+opts.map(o=>'<label class="opt"><input type="checkbox" name="vote" value="'+o.id+'" '+(voted?'disabled':'')+'>'+
        (hasImg(o.img)?'<img src="'+esc(imgOf(o.img))+'" alt="">':'<span class="ph ph--sm">'+ico('utensils')+'</span>')+'<span class="opt__n">'+esc(o.name)+'</span>'+
        '<span style="font-size:12px;color:var(--muted)">'+money(o.price)+' ج.م</span></label>').join('')+
      '<button class="btn btn--blue btn--block" type="submit" style="margin-top:12px" '+(voted?'disabled':'')+'>إرسال التصويت</button></form>'
        :'<div class="cart-empty">لا توجد أصناف في الاستطلاع حالياً</div>')+
      '<div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--line-soft)">'+
        '<h3 style="font-size:16px;margin-bottom:10px">اقتراحاتك</h3>'+
        '<form id="suggForm"><div class="field"><textarea class="input" name="sugg" placeholder="اكتب اقتراحك لأصناف أو وجبات جديدة..." required></textarea></div>'+
        '<button class="btn btn--ghost btn--block" type="submit">إرسال الاقتراح</button></form></div></div>'+
    '<aside class="side" style="position:static"><div class="panel"><div class="panel__head"><h3>'+ico('chart')+'نتائج التصويت</h3>'+
      '<span style="font-size:12px;color:var(--muted)">'+total+' صوت</span></div>'+
      (total?sorted.map(o=>{const v=p.votes[o.id]||0,pc=Math.round(v/total*100);
        return '<div class="bar"><div class="bar__top"><span style="color:var(--navy-800)">'+esc(o.name)+'</span><span>'+pc+'% · '+v+'</span></div>'+
        '<div class="bar__track"><div class="bar__fill" style="width:'+pc+'%"></div></div></div>';}).join('')
        :'<div class="cart-empty">لا توجد تصويتات بعد — كن أول من يصوّت</div>')+'</div>'+
      '<div class="panel"><div class="panel__head"><h3>'+ico('note')+'اقتراحات الموظفين</h3></div>'+
      (p.suggestions.length?p.suggestions.slice(0,6).map(sg=>'<div class="sugg">'+ico('sparkle')+'<div>'+esc(sg.text)+
        '<time>'+new Date(sg.ts).toLocaleDateString('ar-EG')+'</time></div></div>').join('')
        :'<div class="cart-empty">لا توجد اقتراحات بعد</div>')+'</div></aside>'+
  '</div></div>';
  const pf=$('#pollForm');
  if(pf)pf.onsubmit=e=>{e.preventDefault();
    const ids=$$('input[name="vote"]:checked').map(i=>i.value);
    if(!ids.length){toast('يرجى اختيار صنف واحد على الأقل');return;}
    if(ids.length>3){toast('الحد الأقصى ٣ أصناف');return;}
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
  el.innerHTML='<section class="phero">'+pheroBG()+
    '<div class="phero__in"><h1>تواصل معنا</h1><p>نحن هنا لأي استفسار أو اقتراح</p></div></section>'+
  '<div class="wrap"><div class="contact-grid">'+
    '<div class="card"><h2 style="font-size:18px">بيانات الكافتيريا</h2>'+
      '<div style="margin-top:8px">'+
      '<div class="c-item"><div class="c-item__ico">'+ico('mail')+'</div><div><b>البريد الإلكتروني</b><span>'+esc(s.email)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('pin')+'</div><div><b>الموقع</b><span>'+esc(s.address)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('clock')+'</div><div><b>وقت الفطار</b><span dir="ltr">'+esc(s.breakfast)+'</span></div></div>'+
      '<div class="c-item"><div class="c-item__ico">'+ico('tray')+'</div><div><b>وقت الغداء</b><span dir="ltr">'+esc(s.lunch)+'</span></div></div>'+
      '</div></div>'+
    '<div class="card"><h2>أرسل لنا رسالة</h2><p class="card__sub">سنتواصل معك في أقرب وقت</p>'+
      '<form id="contactForm">'+
        '<div class="field"><label>الاسم <span class="req">*</span></label><input class="input" name="cname" placeholder="الاسم"></div>'+
        '<div class="field"><label>الرسالة <span class="req">*</span></label><textarea class="input" name="cmsg" placeholder="اكتب رسالتك هنا"></textarea></div>'+
        '<button class="btn btn--blue" type="submit">إرسال الرسالة</button></form>'+
      '<div class="map-card" style="margin-top:22px"><div class="map-card__grid"></div>'+
        '<div><div class="map-card__pin">'+ico('pin')+'</div><b>'+esc(s.address)+'</b>'+
        '<span>مبنى الإدارة — الدور الأرضي</span></div></div></div>'+
  '</div></div>';
  const f=$('#contactForm');
  if(f)f.onsubmit=e=>{e.preventDefault();
    const n=f.cname.value.trim(),m=f.cmsg.value.trim();
    if(!n||!m){toast('يرجى كتابة الاسم والرسالة');return;}
    (async()=>{try{await Api.sendMessage({name:n,phone:'',msg:m});
      toast('تم إرسال رسالتك، شكراً لك');f.reset();}
      catch(err){toast(err.message||'تعذّر إرسال الرسالة');}})();};
}


/* ---------- admin ---------- */
let adminTab='orders', editing=null, ADMIN_CATS=[];
function isAdmin(){return ADMIN;}
function viewAdmin(el){
  if(!ADMIN){el.innerHTML=loginHTML();bindLogin();return;}
  const s=Api.settings();
  el.innerHTML='<div class="wrap"><div class="sec sec--tight">'+
    '<div class="admin-bar"><div><img src="/logo.png" alt="" style="width:28px;height:28px;object-fit:contain"><span>لوحة التحكم الإدارية</span></div>'+
    '<div style="display:flex;gap:8px;align-items:center">'+
      '<a class="btn btn--sm" href="#/">عرض الموقع</a>'+
      '<button class="btn btn--sm" id="logoutBtn">'+ico('logout')+'خروج</button></div></div>'+
    '<div class="admin-shell"><nav class="atabs">'+
      tabBtn('orders','list','الطلبات')+tabBtn('reports','chart','التقارير')+
      tabBtn('items','box','الأصناف والأسعار')+tabBtn('today','chef','طبق اليوم')+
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
  else if(adminTab==='orders')p.innerHTML=adminOrders();
  else if(adminTab==='reports')p.innerHTML=adminReports();
  else if(adminTab==='poll')p.innerHTML=adminPoll();
  else if(adminTab==='messages')p.innerHTML=adminMessages();
  else p.innerHTML=adminSettings();
  bindAdmin();
  if(adminTab==='reports')loadDailyReport(reportDay);
}
function statsHTML(){
  const st=ADMIN_DATA.stats||{};
  return '<div class="stat-row">'+
    '<div class="stat"><div class="stat__ico">'+ico('list')+'</div><b>'+(st.todayCount||0)+'</b><span>طلبات اليوم</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('chart')+'</div><b>'+money(st.todayTotal||0)+'</b><span>إجمالي اليوم (ج.م)</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('box')+'</div><b>'+(st.orders||0)+'</b><span>كل الطلبات</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('wallet')+'</div><b>'+money(st.revenue||0)+'</b><span>إجمالي المبيعات (ج.م)</span></div></div>';
}
function dishTotalsCard(){
  const all=ADMIN_DATA.dishTotals||[],today=ADMIN_DATA.todayDishTotals||[];
  if(!all.length)return '';
  const tmap={};today.forEach(t=>{tmap[t.name]=(tmap[t.name]||0)+t.qty;});
  const todayQty=today.reduce((s,x)=>s+x.qty,0);
  const rows=all.slice().sort((a,b)=>(tmap[b.name]||0)-(tmap[a.name]||0)||b.qty-a.qty);
  const dayLabel=new Date().toLocaleDateString('ar-EG',{day:'2-digit',month:'long'});
  return '<div class="card"><div class="panel__head"><h3>'+ico('box')+'عدد الأطباق المحجوزة اليوم</h3>'+
    '<span style="font-size:12px;color:var(--muted)">'+todayQty+' طبق · '+dayLabel+'</span></div>'+
    '<div class="tot-list">'+
    rows.map(x=>'<div class="tot-row"><span class="tot-name">'+esc(x.name)+'</span>'+
      '<span class="tot-nums"><b style="font-size:17px">'+(tmap[x.name]||0)+'</b> اليوم</span>'+
      '<span class="tot-money">الإجمالي '+x.qty+' · '+money(x.revenue)+' ج.م</span></div>').join('')+
    '</div></div>';
}
function adminOrders(){
  const orders=ADMIN_DATA.orders||[];
  if(!orders.length)return '<div class="apanel__head"><div><h2>الطلبات</h2><p>لا توجد طلبات مسجلة بعد</p></div></div>'+statsHTML()+
    '<div class="card"><div class="empty">'+ico('list')+'<b>لا توجد طلبات بعد</b><span>سيظهر الطلب هنا فور تسجيله من أحد الموظفين</span></div></div>';
  const totals=orders.reduce((s,o)=>s+o.total,0);
  return '<div class="apanel__head"><div><h2>الطلبات</h2><p>'+orders.length+' طلب — إجمالي '+money(totals)+' ج.م — تُحدَّث لحظياً من أي جهاز</p></div>'+
    '<button class="btn btn--ghost btn--sm" id="reloadAdmin">'+ico('eye')+'تحديث</button></div>'+statsHTML()+
  dishTotalsCard()+
  '<div class="tbl-wrap"><table><thead><tr><th>رقم الطلب</th><th>الموظف</th><th>طريقة الطلب</th><th>الطاولة</th><th>الأصناف</th><th>الإجمالي</th><th>الحالة</th><th></th></tr></thead><tbody>'+
    orders.map(o=>'<tr><td><b style="color:var(--navy-800)">'+esc(o.no)+'</b><div style="font-size:11px;color:var(--muted)">'+esc(o.stamp||'')+'</div></td>'+
      '<td>'+esc(o.name)+'<div style="font-size:11px;color:var(--muted)">#'+esc(o.emp)+'</div></td>'+
      '<td>'+placeLabel(o)+'</td>'+
      '<td>'+(o.tableNo?('<b style="color:var(--navy-800)">'+o.tableNo+'</b><div style="font-size:11px;color:var(--muted)">٤ أفراد</div>'):'—')+'</td>'+
      '<td style="font-size:11.5px;max-width:220px">'+o.items.map(i=>esc(i.name)+' ×'+i.qty).join('<br>')+'</td>'+
      '<td><b>'+money(o.total)+'</b> ج.م</td>'+
      '<td><select class="input" style="padding:6px 8px;font-size:12px" data-status="'+o.id+'">'+
        Object.keys(STATUS).map(k=>'<option value="'+k+'"'+(o.status===k?' selected':'')+'>'+STATUS[k][0]+'</option>').join('')+'</select></td>'+
      '<td><button class="mini-btn danger" data-delorder="'+o.id+'" aria-label="حذف">'+ico('trash')+'</button></td></tr>').join('')+
  '</tbody></table></div>';
}
function adminReports(){
  const r=REPORT, day=reportDay||cairoToday(), today=cairoToday();
  const head='<div class="apanel__head"><div><h2>تقرير الطلبات اليومي</h2><p>اختر اليوم، ثم نزّل تقريراً PDF بعدد الطلبات والأصناف المطلوبة وكمياتها وإجمالي اليوم</p></div>'+
    '<button class="btn btn--blue btn--sm" id="reportPdf"'+(r?'':' disabled')+'>'+ico('download')+'تنزيل التقرير PDF</button></div>';
  const dayBar='<div class="card" style="padding:16px 18px"><div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">'+
    '<div class="field" style="margin:0;min-width:175px"><label>اليوم</label><input class="input" type="date" id="reportDay" value="'+esc(day)+'"></div>'+
    '<button class="btn btn--ghost btn--sm" type="button" data-repday="'+today+'">اليوم</button>'+
    '<button class="btn btn--ghost btn--sm" type="button" data-repday="'+dayShift(today,-1)+'">أمس</button>'+
    (r?'<span style="font-size:12.5px;color:var(--muted);margin-inline-start:auto">'+esc(dayLabelAr(r.day))+'</span>':'')+
  '</div></div>';
  if(!r)return head+dayBar+'<div class="card"><div class="empty">'+ico('chart')+'<b>جارٍ تحميل التقرير…</b><span>لحظات</span></div></div>';
  const stats='<div class="stat-row">'+
    '<div class="stat"><div class="stat__ico">'+ico('list')+'</div><b>'+money(r.ordersCount)+'</b><span>عدد الطلبات</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('box')+'</div><b>'+money(r.qty)+'</b><span>عدد الأصناف المطلوبة</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('wallet')+'</div><b>'+money(r.total)+'</b><span>إجمالي اليوم (ج.م)</span></div>'+
    '<div class="stat"><div class="stat__ico">'+ico('chart')+'</div><b>'+money(Math.round(r.avg))+'</b><span>متوسط قيمة الطلب (ج.م)</span></div></div>';
  const itemsCard='<div class="card"><div class="panel__head"><h3>'+ico('box')+'الأصناف المطلوبة</h3>'+
      '<span style="font-size:12px;color:var(--muted)">'+r.distinct+' صنف · '+money(r.qty)+' وحدة</span></div>'+
    '<div class="tbl-wrap"><table><thead><tr><th>#</th><th>الصنف</th><th>الكمية</th><th>الإجمالي (ج.م)</th></tr></thead><tbody>'+
    ((r.items&&r.items.length)?r.items.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(x.name)+'</td><td><b>'+money(x.qty)+'</b></td><td>'+money(x.revenue)+'</td></tr>').join(''):
      '<tr><td colspan="4" style="text-align:center;color:var(--muted)">لا توجد أصناف مطلوبة في هذا اليوم</td></tr>')+
    '</tbody></table></div></div>';
  const ordersCard='<div class="card"><div class="panel__head"><h3>'+ico('list')+'الطلبات</h3>'+
      '<span style="font-size:12px;color:var(--muted)">'+money((r.orders||[]).length)+' طلب</span></div>'+
    '<div class="tbl-wrap"><table><thead><tr><th>رقم الطلب</th><th>الاسم</th><th>الموظف</th><th>طريقة الطلب</th><th>الطاولة</th><th>الوقت</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>'+
    ((r.orders&&r.orders.length)?r.orders.map(o=>'<tr><td><b style="color:var(--navy-800)">'+esc(o.no)+'</b></td><td>'+esc(o.name)+'</td><td>'+esc(o.emp)+'</td>'+
      '<td>'+(isTakeaway(o)?'استلام تيك أواي':'تناول في الكافتيريا')+'</td>'+
      '<td>'+(o.tableNo?o.tableNo:'—')+'</td><td>'+esc(repTime(o.ts)||o.stamp||'')+'</td><td><b>'+money(o.total)+'</b> ج.م</td>'+
      '<td>'+esc(repStatus(o.status))+'</td></tr>').join(''):
      '<tr><td colspan="8" style="text-align:center;color:var(--muted)">لا توجد طلبات في هذا اليوم</td></tr>')+
    '</tbody></table></div></div>';
  const st=ADMIN_DATA.stats||{};
  const summary='<div class="card"><div class="panel__head"><h3>'+ico('wallet')+'ملخص</h3></div>'+
    '<div class="summary-line"><span>إجمالي اليوم</span><b>'+money(r.total)+' ج.م</b></div>'+
    '<div class="summary-line"><span>تناول في الكافتيريا</span><b>'+arCount(r.cafeteriaCount,'طلب واحد','طلبان','طلبات','طلباً')+'</b></div>'+
    '<div class="summary-line"><span>استلام تيك أواي</span><b>'+arCount(r.takeawayCount,'طلب واحد','طلبان','طلبات','طلباً')+'</b></div>'+
    '<div class="summary-line"><span>طلبات ملغية في اليوم</span><b>'+money(r.canceledCount)+'</b></div>'+
    '<div class="summary-line"><span>إجمالي كل الطلبات (كل الأيام)</span><b>'+money(st.revenue||0)+' ج.م</b></div>'+
    '<div class="summary-line"><span>أصوات الاستطلاع</span><b>'+money(st.votes||0)+'</b></div></div>';
  return head+dayBar+stats+itemsCard+ordersCard+summary;
}
/* ---------- daily report: one day at a time, with a PDF download ---------- */
let REPORT=null, reportDay='';
function cairoToday(){try{return new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});}catch(e){return new Date().toISOString().slice(0,10);}}
function dayShift(day,n){const d=new Date(String(day||cairoToday())+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function dayLabelAr(day){try{return new Date(String(day)+'T12:00:00Z').toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});}catch(e){return String(day||'');}}
function repTime(ts){try{return new Date(Number(ts)).toLocaleTimeString('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit'});}catch(e){return '';}}
function repStatus(k){const s=STATUS[k];return s?s[0]:String(k||'');}

async function loadDailyReport(day,force){
  day=day||reportDay||cairoToday();
  if(!force&&REPORT&&REPORT.day===day)return;
  try{REPORT=await Api.dailyReport(day);reportDay=REPORT.day;}
  catch(e){toastErr(e.message||'تعذّر تحميل التقرير');return;}
  if(adminTab==='reports'){const p=$('#apanel');if(p){p.innerHTML=adminReports();bindAdmin();}}
}

/* ---------- the PDF: the report drawn on A4 canvases, wrapped in one PDF file ---------- */
const PDF_W=1240, PDF_H=1754, PDF_M=64; /* A4 at 150 dpi */
function pdfRR(g,x,y,w,h,r){g.beginPath();
  if(g.roundRect){g.roundRect(x,y,w,h,r);return;}
  g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}

/* one PDF from JPEG page images: catalog, page tree, one image per page */
function pdfFromJpegs(pages,wPt,hPt){
  const enc=new TextEncoder();
  const objs=[]; const add=o=>{objs.push(o);return objs.length;};
  const catNum=add(null), pagesNum=add(null), pageNums=[];
  pages.forEach(p=>{
    const imgNum=add(['<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.bytes.length+' >>\nstream\n',p.bytes,'\nendstream']);
    const content='q '+wPt+' 0 0 '+hPt+' 0 0 cm /Im0 Do Q';
    const contNum=add(['<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream']);
    pageNums.push(add(['<< /Type /Page /Parent '+pagesNum+' 0 R /MediaBox [0 0 '+wPt+' '+hPt+
      '] /Resources << /XObject << /Im0 '+imgNum+' 0 R >> >> /Contents '+contNum+' 0 R >>']));
  });
  objs[catNum-1]='<< /Type /Catalog /Pages '+pagesNum+' 0 R >>';
  objs[pagesNum-1]='<< /Type /Pages /Count '+pageNums.length+' /Kids ['+pageNums.map(n=>n+' 0 R').join(' ')+'] >>';
  const out=[]; let size=0;
  const push=u=>{out.push(u);size+=u.length;};
  const pushText=s=>push(enc.encode(s));
  pushText('%PDF-1.4\n');
  const offsets=[];
  objs.forEach((o,idx)=>{
    offsets.push(size);
    pushText((idx+1)+' 0 obj\n');
    (Array.isArray(o)?o:[o]).forEach(part=>{if(typeof part==='string')pushText(part);else push(part);});
    pushText('\nendobj\n');
  });
  const xrefAt=size;
  let xref='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  offsets.forEach(o=>{xref+=String(o).padStart(10,'0')+' 00000 n \n';});
  pushText(xref);
  pushText('trailer\n<< /Size '+(objs.length+1)+' /Root '+catNum+' 0 R >>\nstartxref\n'+xrefAt+'\n%%EOF\n');
  const total=out.reduce((s,u)=>s+u.length,0);
  const buf=new Uint8Array(total); let off=0;
  out.forEach(u=>{buf.set(u,off);off+=u.length;});
  return buf;
}

async function buildDailyReportPdf(rep){
  try{await document.fonts.ready;await document.fonts.load('700 30px Cairo');await document.fonts.load('400 20px Cairo');}catch(e){}
  const W=PDF_W,H=PDF_H,M=PDF_M,INNER=W-M*2;
  const pages=[]; let ctx=null, y=0;
  const f=(s,w)=>(w||400)+' '+s+'px Cairo, Tahoma, sans-serif';
  const txt=(str,x,yy,s,w,c,a)=>{ctx.font=f(s,w);ctx.fillStyle=c||'#0a2749';ctx.textAlign=a||'right';ctx.fillText(String(str),x,yy);};
  const hair=yy=>{ctx.strokeStyle='#e2e8f0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(M,yy);ctx.lineTo(W-M,yy);ctx.stroke();};
  const newPage=first=>{
    const c=document.createElement('canvas');c.width=W;c.height=H;
    const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,W,H);
    g.direction='rtl';g.textBaseline='top';
    pages.push(c);ctx=g;y=M;
    if(!first){
      txt('تقرير الطلبات اليومي · '+rep.dayLabel,W-M,M,18,700,'#94a3b8');
      hair(M+30);y=M+48;
    }
  };
  const rowH=48;
  const drawHead=cols=>{
    let x=W-M;
    ctx.fillStyle='#0a2749';ctx.fillRect(M,y,INNER,rowH);
    cols.forEach(c=>{
      ctx.font=f(18,700);ctx.fillStyle='#ffffff';ctx.textAlign=c.align||'right';
      ctx.fillText(c.label,c.align==='center'?(x-c.w/2):(x-14),y+15);
      x-=c.w;
    });
    y+=rowH;
  };
  const drawRow=(cols,cells,alt)=>{
    let x=W-M;
    ctx.fillStyle=alt?'#f7fafc':'#ffffff';ctx.fillRect(M,y,INNER,rowH);
    ctx.strokeStyle='#edf2f7';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(M,y+rowH);ctx.lineTo(W-M,y+rowH);ctx.stroke();
    cols.forEach((c,i)=>{
      let v=String(cells[i]==null?'':cells[i]);
      ctx.font=f(18,400);ctx.fillStyle='#0f172a';ctx.textAlign=c.align||'right';
      const maxW=c.w-26;
      while(v.length>1&&ctx.measureText(v).width>maxW)v=v.slice(0,-2)+'…';
      ctx.fillText(v,c.align==='center'?(x-c.w/2):(x-14),y+15);
      x-=c.w;
    });
    y+=rowH;
  };
  const table=(cols,rows,emptyText)=>{
    if(y+rowH*2>H-M-70)newPage(false);
    drawHead(cols);
    if(!rows.length){
      ctx.font=f(18,400);ctx.fillStyle='#94a3b8';ctx.textAlign='center';
      ctx.fillText(emptyText,W/2,y+15);y+=rowH;
      return;
    }
    rows.forEach((cells,i)=>{
      if(y+rowH>H-M-70){newPage(false);drawHead(cols);}
      drawRow(cols,cells,i%2===1);
    });
  };

  /* page 1 header */
  newPage(true);
  ctx.fillStyle='#0a2749';ctx.fillRect(0,0,W,150);
  txt(rep.brand||'كافتيريا AIO',W-M,30,25,600,'#cbd5e1');
  txt('تقرير الطلبات اليومي',W-M,72,44,700,'#ffffff');
  txt(rep.dayLabel,M,44,24,700,'#ffffff','left');
  txt(rep.generatedLabel,M,80,16,400,'#cbd5e1','left');
  y=150+38;

  /* the day in four numbers */
  const bw=(INNER-48)/4, bh=112;
  const boxes=[[money(rep.ordersCount),'عدد الطلبات'],[money(rep.qty),'عدد الأصناف المطلوبة'],
    [money(rep.total),'إجمالي المبيعات (ج.م)'],[money(Math.round(rep.avg)),'متوسط الطلب (ج.م)']];
  let bx=W-M;
  boxes.forEach(b=>{
    const x0=bx-bw;
    ctx.fillStyle='#f4f7fb';ctx.strokeStyle='#e2e8f0';ctx.lineWidth=1;
    pdfRR(ctx,x0,y,bw,bh,14);ctx.fill();ctx.stroke();
    txt(b[0],x0+bw-18,y+24,32,700,'#0a2749');
    txt(b[1],x0+bw-18,y+74,16,600,'#64748b');
    bx=x0-16;
  });
  y+=bh+36;

  /* products asked for */
  txt('الأصناف المطلوبة',W-M,y,25,700,'#0a2749');
  txt(rep.distinct+' صنف · '+rep.qty+' وحدة',M,y+4,17,600,'#64748b','left');
  y+=44;
  table([{w:70,label:'#'},{w:600,label:'الصنف'},{w:170,label:'الكمية',align:'center'},{w:272,label:'الإجمالي (ج.م)'}],
    (rep.items||[]).map((x,i)=>[String(i+1),x.name,String(x.qty),money(x.revenue)+' ج.م']),
    'لا توجد أصناف مطلوبة في هذا اليوم');

  /* the orders themselves */
  y+=34;
  if(y+60>H-M-70)newPage(false);
  txt('الطلبات',W-M,y,25,700,'#0a2749');
  txt((rep.orders||[]).length+' طلب',M,y+4,17,600,'#64748b','left');
  y+=44;
  table([{w:150,label:'رقم الطلب'},{w:200,label:'الاسم'},{w:120,label:'الموظف'},{w:190,label:'طريقة الطلب'},
      {w:90,label:'الطاولة',align:'center'},{w:120,label:'الوقت',align:'center'},{w:140,label:'الإجمالي'},{w:102,label:'الحالة',align:'center'}],
    (rep.orders||[]).map(o=>[o.no,o.name,o.emp,isTakeaway(o)?'استلام تيك أواي':'تناول في الكافتيريا',o.tableNo?String(o.tableNo):'—',repTime(o.ts)||o.stamp||'',money(o.total)+' ج.م',repStatus(o.status)]),
    'لا توجد طلبات في هذا اليوم');

  /* day total + page numbers */
  y+=24;
  if(y+70>H-M-70)newPage(false);
  ctx.fillStyle='#f4f7fb';ctx.strokeStyle='#e2e8f0';
  pdfRR(ctx,M,y,INNER,64,12);ctx.fill();ctx.stroke();
  txt('إجمالي اليوم',W-M-20,y+20,20,700,'#0a2749');
  txt(money(rep.total)+' ج.م',M+20,y+18,24,700,'#0a2749','left');
  txt('عدد الطلبات: '+money(rep.ordersCount)+'   ·   تناول في الكافتيريا: '+money(rep.cafeteriaCount||0)+'   ·   استلام تيك أواي: '+money(rep.takeawayCount||0)+'   ·   ملغية: '+money(rep.canceledCount||0),W/2,y+24,17,600,'#64748b','center');

  const total=pages.length;
  pages.forEach((c,i)=>{
    const g=c.getContext('2d');g.direction='rtl';g.textBaseline='top';
    g.font=f(15,600);g.fillStyle='#94a3b8';
    g.textAlign='right';g.fillText(rep.brand||'',W-M,H-M+2);
    g.textAlign='center';g.fillText(rep.generatedLabel,W/2,H-M+2);
    g.textAlign='left';g.fillText('صفحة '+(i+1)+' من '+total,M,H-M+2);
  });

  const jpegs=[];
  for(const c of pages){
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.92));
    jpegs.push({bytes:new Uint8Array(await blob.arrayBuffer()),w:W,h:H});
  }
  return pdfFromJpegs(jpegs,Math.round(W*72/150),Math.round(H*72/150));
}

async function downloadDailyReportPdf(){
  const btn=$('#reportPdf'); if(btn)btn.disabled=true;
  try{
    const rep=Object.assign({},REPORT||await Api.dailyReport(reportDay||cairoToday()));
    rep.brand=(Api.settings()||{}).brandAr||'كافتيريا AIO';
    rep.dayLabel=dayLabelAr(rep.day);
    rep.generatedLabel='أُنشئ في '+new Date().toLocaleString('ar-EG',{timeZone:'Africa/Cairo',dateStyle:'short',timeStyle:'short'});
    const bytes=await buildDailyReportPdf(rep);
    const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
    const a=document.createElement('a');a.href=url;a.download='تقرير-الطلبات-'+rep.day+'.pdf';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
    toast('تم تنزيل تقرير '+rep.day+' بصيغة PDF');
  }catch(e){toastErr('تعذّر إنشاء ملف PDF');}
  finally{if(btn)btn.disabled=false;}
}

function adminItems(){
  const items=ADMIN_DATA.items&&ADMIN_DATA.items.length?ADMIN_DATA.items:Api.items();
  const cur=editing?items.find(i=>i.id===editing):null;
  return '<div class="apanel__head"><div><h2>الأصناف والأسعار</h2><p>إضافة صنف جديد، تعديل السعر أو الوصف، أو إيقاف صنف مؤقتاً</p></div></div>'+
  '<div class="card"><h2 style="font-size:17px;margin-bottom:14px">'+(cur?'تعديل الصنف: '+esc(cur.name):'إضافة صنف جديد')+'</h2>'+
    '<form id="itemForm" class="form-grid">'+
      '<div class="field"><label>اسم الصنف <span class="req">*</span></label><input class="input" name="name" value="'+esc(cur?cur.name:'')+'" placeholder="مثال: سندوتش شاورما"></div>'+
      '<div class="field"><label>القسم</label><select name="cat">'+(ADMIN_CATS.length?ADMIN_CATS:CATS).map(c=>'<option value="'+c.id+'"'+(cur&&cur.cat===c.id?' selected':'')+'>'+esc(c.name)+(c.active===false?' (مخفي)':'')+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>السعر (ج.م) <span class="req">*</span></label><input class="input" name="price" type="number" min="0" step="1" value="'+(cur?cur.price:'')+'" placeholder="0"></div>'+
      '<div class="field"><label>ملصق (اختياري)</label><input class="input" name="tag" value="'+esc(cur?cur.tag||'':'')+'" placeholder="مثال: الأكثر طلباً"></div>'+
      '<div class="field full"><label>الوصف</label><input class="input" name="desc" value="'+esc(cur?cur.description||'':'')+'" placeholder="مكونات الصنف"></div>'+
      '<div class="field full"><label>صورة الصنف</label>'+
        photoBox('img',cur?cur.img:'','من الهاتف المحمول أو الكمبيوتر — تظهر هذه الصورة في قائمة الطعام وصفحة طبق اليوم')+
      '</div>'+
      '<div class="full" style="display:flex;gap:10px"><button class="btn btn--blue" type="submit">'+(cur?'حفظ التعديلات':'إضافة الصنف')+'</button>'+
      (cur?'<button class="btn btn--ghost" type="button" id="cancelEdit">إلغاء</button>':'')+'</div>'+
    '</form></div>'+
  '<div class="card"><div class="panel__head"><h3>'+ico('list')+'الأقسام</h3></div>'+
    '<p class="card__sub">إخفاء القسم يخفيه من القائمة والصفحة الرئيسية، وتختفي معه أصنافه.</p>'+
    (ADMIN_CATS.length?ADMIN_CATS:CATS).map(c=>{
      const on=c.active!==false;
      const n=(ADMIN_DATA.items||Api.items()).filter(i=>i.cat===c.id).length;
      return '<div class="summary-line" style="align-items:center"><span><b style="color:var(--navy-800)">'+esc(c.name)+'</b>'+
        ' <small style="color:var(--muted)">('+n+' صنف)</small></span>'+
        '<span style="display:flex;gap:10px;align-items:center">'+
        '<small style="color:var(--muted)">'+(on?'ظاهر':'مخفي')+'</small>'+
        '<button class="switch'+(on?' on':'')+'" data-togglecat="'+c.id+'" aria-label="إظهار أو إخفاء القسم"></button></span></div>';
    }).join('')+'</div>'+
  '<div class="tbl-wrap"><table><thead><tr><th>الصورة</th><th>الصنف</th><th>القسم</th><th>السعر</th><th>ظاهر</th><th>إجراءات</th></tr></thead><tbody>'+
    items.map(i=>'<tr><td><span class="ph ph--sm">'+(hasImg(i.img)?'<img src="'+esc(imgOf(i.img))+'" alt="">':ico('utensils'))+'</span></td>'+
      '<td><b style="color:var(--navy-800)">'+esc(i.name)+'</b><div style="font-size:11.5px;color:var(--muted)">'+esc((i.description||'').slice(0,46))+'</div></td>'+
      '<td>'+esc(((ADMIN_CATS.length?ADMIN_CATS:CATS).find(c=>c.id===i.cat)||{}).name||'')+'</td>'+
      '<td><b>'+money(i.price)+'</b> ج.م</td>'+
      '<td><button class="switch'+(i.active?' on':'')+'" data-toggle="'+i.id+'" aria-label="تبديل الظهور"></button></td>'+
      '<td><div class="row-actions"><button class="mini-btn" data-edit="'+i.id+'" aria-label="تعديل">'+ico('edit')+'</button>'+
      '<button class="mini-btn danger" data-del="'+i.id+'" aria-label="حذف">'+ico('trash')+'</button></div></td></tr>').join('')+
  '</tbody></table></div>';
}
function adminToday(){
  const slots=Api.todaySlots();
  const slot=idx=>slots.find(s=>Number(s.idx)===idx)||{idx,title:'',desc:'',price:null,img:'',cat:'',active:true};
  const slotCats=(ADMIN_CATS.length?ADMIN_CATS:CATS);
  const slotBlock=idx=>{const s=slot(idx),filled=!!String(s.title||'').trim(),on=filled&&s.active!==false;
    return '<div class="day-edit"><div class="day-edit__head"><b>الخانة '+idx+'</b>'+
      (hasImg(s.img)?'<img src="'+esc(imgOf(s.img))+'" alt="">':'')+
      '<span style="display:flex;gap:8px;align-items:center;margin-inline-start:auto">'+
        '<small style="font-size:12px;color:var(--muted)">'+(filled?(on?'ظاهر في الموقع':'مخفي'):'فارغة — لن تظهر')+'</small>'+
        '<button type="button" class="switch'+(on?' on':'')+'" data-slotsave="'+idx+'" aria-label="إظهار أو إخفاء الخانة"></button>'+
        (filled?'<button type="button" class="mini-btn danger" data-slotdel="'+idx+'" aria-label="حذف الصنف">'+ico('trash')+'</button>':'')+
      '</span></div>'+
      '<div class="form-grid">'+
        '<div class="field"><label>اسم الصنف</label><input class="input" name="s'+idx+'title" value="'+esc(s.title||'')+'" placeholder="مثال: عصير فراولة"></div>'+
        '<div class="field"><label>القسم</label><select name="s'+idx+'cat"><option value="">بدون قسم</option>'+
          slotCats.map(c=>'<option value="'+c.id+'"'+(s.cat===c.id?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></div>'+
        '<div class="field"><label>السعر (ج.م)</label><input class="input" name="s'+idx+'price" type="number" min="0" step="1" value="'+(s.price==null?'':s.price)+'" placeholder="0"></div>'+
        '<div class="field"><label>الوصف — اختياري</label><input class="input" name="s'+idx+'desc" value="'+esc(s.desc||'')+'" placeholder="مكونات أو أي تفاصيل"></div>'+
        '<div class="field full"><label>الصورة — اختياري</label>'+photoBox('s'+idx+'img',s.img,'من الهاتف المحمول أو الكمبيوتر')+'</div>'+
      '</div></div>';};
  return '<div class="apanel__head"><div><h2>طبق اليوم</h2><p>أصناف اليوم التي تظهر في صفحة طبق اليوم</p></div></div>'+
  '<div class="card"><form id="slotsForm">'+
    '<div class="panel__head"><h3>'+ico('utensils')+'أصناف اليوم — أربع خانات</h3>'+
      '<button type="button" class="btn btn--blue btn--sm" id="addSlotBtn">'+ico('plus')+'إضافة صنف</button></div>'+
    '<p class="card__sub">أضف في كل خانة صنفاً: الاسم، والقسم، والسعر، والصورة. الخانة التي تُترك فارغة لا تظهر في الموقع، ولكل خانة زر إظهار وإخفاء.</p>'+
    '<div class="days-edit">'+[1,2,3,4].map(slotBlock).join('')+'</div>'+
    '<button class="btn btn--blue" type="submit" style="margin-top:14px">حفظ أصناف اليوم</button></form></div>';
}
function adminPoll(){
  const p=ADMIN_DATA.poll||{options:[],total:0};
  const total=p.total||0;
  const rows=(p.options||[]).slice().sort((a,b)=>b.votes-a.votes);
  const sugg=ADMIN_DATA.suggestions||[];
  return '<div class="apanel__head"><div><h2>نتائج الاستطلاع</h2><p>'+total+' صوت · '+sugg.length+' اقتراح — يُجمَع من جميع الأجهزة</p></div></div>'+
  '<div class="card">'+(rows.length?rows.map(r=>{const pc=total?Math.round(r.votes/total*100):0;
    return '<div class="bar"><div class="bar__top"><span style="color:var(--navy-800)">'+esc(r.name||r.item_id)+'</span><span>'+pc+'% · '+r.votes+' صوت</span></div>'+
    '<div class="bar__track"><div class="bar__fill" style="width:'+pc+'%"></div></div></div>';}).join('')
    :'<div class="cart-empty">لا توجد أصناف في الاستطلاع حالياً</div>')+'</div>'+
  '<div class="card"><div class="panel__head"><h3>اقتراحات الموظفين</h3></div>'+
    (sugg.length?sugg.map(sg=>'<div class="sugg">'+ico('sparkle')+'<div>'+esc(sg.text)+
      '<time>'+new Date(sg.ts).toLocaleString('ar-EG')+'</time></div></div>').join('')
      :'<div class="cart-empty">لا توجد اقتراحات</div>')+'</div>';
}
function adminMessages(){
  const m=ADMIN_DATA.messages||[];
  return '<div class="apanel__head"><div><h2>رسائل تواصل معنا</h2><p>'+m.length+' رسالة</p></div></div>'+
  '<div class="card">'+(m.length?m.map(x=>'<div class="sugg">'+ico('mail')+'<div><b style="color:var(--navy-800)">'+esc(x.name)+'</b><div>'+esc(x.msg)+'</div>'+
    '<time>'+new Date(x.ts).toLocaleString('ar-EG')+'</time></div></div>').join(''):'<div class="cart-empty">لا توجد رسائل</div>')+'</div>';
}
function adminSettings(){
  const s=Api.settings();
  const f=(n,l,v,type)=>'<div class="field"><label>'+l+'</label><input class="input" name="'+n+'" type="'+(type||'text')+'" value="'+esc(v||'')+'"></div>';
  return '<div class="apanel__head"><div><h2>الإعدادات</h2><p>بيانات الكافتيريا</p></div></div>'+
  '<div class="card"><form id="setForm" class="form-grid">'+
    f('brandAr','اسم الجهة',s.brandAr)+f('brandEn','الاسم بالإنجليزي',s.brandEn)+
    f('breakfast','وقت الفطار',s.breakfast)+f('lunch','وقت الغداء',s.lunch)+
    f('email','البريد الإلكتروني',s.email)+f('address','العنوان',s.address)+
    '<div class="field full"><label>صورة الغلاف (الخلفية)</label>'+photoBox('heroImg',s.heroImg,'الخلفية الظاهرة في جميع الصفحات')+'</div>'+
    '<div class="full"><button class="btn btn--blue" type="submit">حفظ الإعدادات</button></div></form></div>'+
  '<div class="card"><div class="panel__head"><h3>'+ico('lock')+'تغيير كلمة المرور</h3></div>'+
    '<form id="passForm" class="form-grid">'+
      '<div class="field"><label>كلمة المرور الحالية</label><input class="input" name="current" type="password" autocomplete="current-password"></div>'+
      '<div class="field"><label>كلمة المرور الجديدة (٦ حروف على الأقل)</label><input class="input" name="next" type="password" autocomplete="new-password"></div>'+
      '<div class="full"><button class="btn btn--ghost" type="submit">تغيير كلمة المرور</button></div></form>'+
    '<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line-soft)">'+
      '<p class="card__sub" style="margin-bottom:10px">تسجيل الخروج من جميع الأجهزة يُنهي أي جلسة مفتوحة على لوحة التحكم من أي جهاز آخر.</p>'+
      '<button class="btn btn--ghost btn--sm" type="button" id="logoutAllBtn">'+ico('logout')+'تسجيل الخروج من جميع الأجهزة</button></div></div>'+
  '<div class="card"><div class="panel__head"><h3>نسخة احتياطية</h3></div>'+
    '<p class="card__sub">تُحفظ جميع البيانات في قاعدة بيانات SQLite على الخادم، ويمكن تنزيل نسخة JSON كاملة في أي وقت.</p>'+
    '<a class="btn btn--ghost btn--sm" href="/api/admin/export">'+ico('download')+'تنزيل نسخة JSON</a></div>';
}
function bindAdmin(){
  bindPhotoBoxes($('#apanel'));
  const rl=$('#reloadAdmin');
  if(rl)rl.onclick=async()=>{try{await refreshAdmin();renderAdminPanel();toast('تم التحديث');}catch(e){toastErr('تعذّر التحديث');}};
  const slotFormData=(slf,idx)=>{const d=new FormData(slf),rawPrice=(d.get('s'+idx+'price')||'').toString().trim();
    return {idx:Number(idx),title:(d.get('s'+idx+'title')||'').toString().trim(),
      desc:(d.get('s'+idx+'desc')||'').toString().trim(),
      price:rawPrice===''?null:Number(rawPrice),
      img:(d.get('s'+idx+'img')||'').toString(),
      cat:(d.get('s'+idx+'cat')||'').toString()};};
  const slf=$('#slotsForm');
  if(slf)slf.onsubmit=async e=>{e.preventDefault();
    const before=(Api.todaySlots()||[]);
    const slots=[1,2,3,4].map(idx=>{const o=slotFormData(slf,idx);
      const prev=before.find(x=>Number(x.idx)===idx)||{};
      if(o.title&&!String(prev.title||'').trim())o.active=true; /* خانة كانت فاضية أو محذوفة واتكتب فيها صنف: تظهر */
      return o;});
    const btn=slf.querySelector('button[type=submit]');btn.disabled=true;
    try{await Api.setTodaySlots({slots});await refreshAdmin();renderAdminPanel();toast('تم حفظ أصناف اليوم');}
    catch(err){toastErr(err.message||'تعذّر الحفظ');}
    finally{btn.disabled=false;}};
  $$('[data-slotdel]').forEach(b=>b.onclick=async()=>{
    const idx=b.dataset.slotdel;
    if(!confirm('هل تريد حذف هذا الصنف من صفحة طبق اليوم؟'))return;
    b.disabled=true;
    try{await Api.setTodaySlots({slots:[{idx:Number(idx),title:'',desc:'',price:null,img:'',cat:'',active:false}]});
      await refreshAdmin();renderAdminPanel();toast('تم حذف الصنف من صفحة طبق اليوم');}
    catch(err){toastErr(err.message||'تعذّر الحذف');b.disabled=false;}});
  const addSlotBtn=$('#addSlotBtn');
  if(addSlotBtn)addSlotBtn.onclick=()=>{
    const slots=Api.todaySlots()||[];
    const empty=[1,2,3,4].find(i=>{const s2=slots.find(x=>Number(x.idx)===i);return !s2||!String(s2.title||'').trim();});
    if(!empty){toast('الخانات الأربعة مليانة — احذف صنفاً أولاً لإضافة صنف جديد');return;}
    const inp=document.querySelector('[name=s'+empty+'title]');
    if(inp){inp.scrollIntoView({block:'center'});inp.focus();}
    toast('اكتب اسم الصنف في الخانة '+empty+' ثم اضغط حفظ أصناف اليوم');
  };
  $$('[data-slotsave]').forEach(b=>b.onclick=async()=>{
    const slf2=$('#slotsForm');if(!slf2)return;
    const idx=b.dataset.slotsave;
    const cur=(Api.todaySlots()||[]).find(s=>Number(s.idx)===Number(idx))||{active:true};
    const payload=slotFormData(slf2,idx);
    payload.active=!(cur.active!==false);
    b.disabled=true;
    try{await Api.setTodaySlots({slots:[payload]});await refreshAdmin();renderAdminPanel();
      toast(!payload.active?'تم إخفاء الخانة من الموقع':(payload.title?'تم إظهار الخانة في الموقع':'يرجى كتابة اسم الصنف أولاً ليظهر'));}
    catch(err){toastErr(err.message||'تعذّر التحديث');b.disabled=false;}});
  const ifm=$('#itemForm');
  if(ifm)ifm.onsubmit=async e=>{e.preventDefault();
    const d=new FormData(ifm);
    const data={name:(d.get('name')||'').trim(),cat:d.get('cat'),price:Number(d.get('price'))||0,
      desc:d.get('desc')||'',img:d.get('img'),tag:d.get('tag')||''};
    if(!data.name){toastErr('يرجى كتابة اسم الصنف');return;}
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
    if(!confirm('هل تريد حذف الصنف نهائياً؟'))return;
    try{await Api.removeItem(b.dataset.del);await refreshAdmin();renderAdminPanel();toast('تم حذف الصنف');}
    catch(err){toastErr(err.message||'تعذّر الحذف');}});
  $$('[data-togglecat]').forEach(b=>b.onclick=async()=>{
    const c=(ADMIN_CATS.length?ADMIN_CATS:CATS).find(x=>x.id===b.dataset.togglecat)||{active:true};
    const next=c.active===false;
    b.disabled=true;
    try{await Api.setCategoryActive(b.dataset.togglecat,next);await refreshAdmin();renderAdminPanel();
      toast(next?'تم إظهار القسم':'تم إخفاء القسم');}
    catch(err){toastErr(err.message||'تعذّر التحديث');b.disabled=false;}});
  $$('[data-toggle]').forEach(b=>b.onclick=async()=>{
    const it=(ADMIN_DATA.items||[]).find(i=>i.id===b.dataset.toggle);
    try{await Api.updateItem(b.dataset.toggle,{active:!it.active});await refreshAdmin();renderAdminPanel();
      toast(it.active?'تم إخفاء الصنف من الموقع':'تم إظهار الصنف');}
    catch(err){toastErr(err.message||'تعذّر التحديث');}});
  $$('[data-status]').forEach(s=>s.onchange=async()=>{
    try{await Api.setOrderStatus(s.dataset.status,s.value);await refreshAdmin();renderAdminPanel();toast('تم تحديث حالة الطلب');}
    catch(err){toastErr(err.message||'تعذّر التحديث');}});
  $$('[data-delorder]').forEach(b=>b.onclick=async()=>{
    if(!confirm('هل تريد حذف الطلب؟'))return;
    try{await Api.removeOrder(b.dataset.delorder);await refreshAdmin();renderAdminPanel();toast('تم حذف الطلب');}
    catch(err){toastErr(err.message||'تعذّر الحذف');}});
  const sf=$('#setForm');
  if(sf)sf.onsubmit=async e=>{e.preventDefault();const d=new FormData(sf);const o={};
    ['brandAr','brandEn','breakfast','lunch','email','address','heroImg'].forEach(k=>o[k]=d.get(k));
    try{await Api.saveSettings(o);renderShell();renderAdminPanel();toast('تم حفظ الإعدادات');}
    catch(err){toastErr(err.message||'تعذّر الحفظ');}};
  const la=$('#logoutAllBtn');
  if(la)la.onclick=async()=>{
    if(!confirm('هل تريد إنهاء كل الجلسات المفتوحة على لوحة التحكم من جميع الأجهزة؟'))return;
    la.disabled=true;
    try{await Api.logoutAll();adminTab='orders';toast('تم إنهاء جميع الجلسات');route();}
    catch(err){toastErr(err.message||'تعذّر إنهاء الجلسات');la.disabled=false;}};
  const rd=$('#reportDay');
  if(rd)rd.onchange=()=>{if(rd.value)loadDailyReport(rd.value,true);};
  $$('[data-repday]').forEach(b=>b.onclick=()=>loadDailyReport(b.dataset.repday,true));
  const rpdf=$('#reportPdf');
  if(rpdf)rpdf.onclick=()=>downloadDailyReportPdf();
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
      '<b>تعذّر الاتصال بالخادم</b><span>يرجى التأكد من تشغيل الخادم، ثم إعادة تحميل الصفحة.</span></div></div></div>';
    return;
  }
  renderShell();
  route();
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#drawer').classList.remove('open');
    const sh=$('#cartSheet');if(sh)sh.classList.remove('open');document.body.classList.remove('lock');}});
})();
})();
