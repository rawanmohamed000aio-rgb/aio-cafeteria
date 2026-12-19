/* ================= AIO Cafeteria — app ================= */
(function(){
'use strict';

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
const imgOf=k=>{if(!k)return '';k=String(k);if(/^(https?:|data:|\/)/.test(k))return k;return '/img/'+k.replace(/\.[a-z]+$/i,'')+'.jpg';};
const todayIdx=new Date().getDay(); /* 0=Sun */
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
const nowStamp=()=>{const d=new Date();return d.toLocaleDateString('ar-EG',{day:'2-digit',month:'long'})+' - '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});};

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

