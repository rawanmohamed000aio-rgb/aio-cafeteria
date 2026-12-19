/* ---------- API layer ----------
   The whole UI reads one in-memory snapshot (`DB`) that is refreshed from
   the server. Every change goes through the REST API, then the snapshot is
   refreshed, so what you see is what the database holds. */
const API_BASE='/api';
let DB={settings:{},items:[],categories:[],weekly:[],today:{},poll:{options:[],votes:{},total:0,voted:false,suggestions:[]}};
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
    stats:d.stats||{},top:d.top||[],poll:d.poll||{options:[],total:0},items:d.items||[]};
  if(d.items)DB.items=d.items;
  if(d.today)DB.today=d.today;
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
  today(){return DB.today||{};},
  weekly(){return DB.weekly||[];},
  poll(){return DB.poll;},
  myOrders(){return readMyOrders();},
  adminData(){return ADMIN_DATA;},

  /* ---- admin writes ---- */
  async login(username,password){const d=await req('/auth/login',{method:'POST',body:JSON.stringify({username,password})});ADMIN=true;return d;},
  async logout(){await req('/auth/logout',{method:'POST'});ADMIN=false;},
  async me(){try{const d=await req('/auth/me');ADMIN=!!d.admin;return ADMIN;}catch(e){ADMIN=false;return false;}},
  async addItem(data){const r=await req('/admin/items',{method:'POST',body:JSON.stringify(data)});await refresh();return r;},
  async updateItem(id,data){const r=await req('/admin/items/'+encodeURIComponent(id),{method:'PUT',body:JSON.stringify(data)});await refresh();return r;},
  async removeItem(id){await req('/admin/items/'+encodeURIComponent(id),{method:'DELETE'});await refresh();},
  async setToday(o){const r=await req('/admin/today',{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async setWeekDay(idx,o){const r=await req('/admin/weekly/'+idx,{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async setOrderStatus(id,s){const r=await req('/admin/orders/'+encodeURIComponent(id)+'/status',{method:'PUT',body:JSON.stringify({status:s})});return r;},
  async removeOrder(id){await req('/admin/orders/'+encodeURIComponent(id),{method:'DELETE'});},
  async saveSettings(o){const r=await req('/admin/settings',{method:'PUT',body:JSON.stringify(o)});await refresh();return r;},
  async changePassword(current,next){return req('/admin/password',{method:'POST',body:JSON.stringify({current,next})});},

  /* ---- public writes ---- */
  async placeOrder(payload){const r=await req('/orders',{method:'POST',body:JSON.stringify(payload)});saveMyOrder(r);return r;},
  async vote(ids){const r=await req('/poll/vote',{method:'POST',body:JSON.stringify({items:ids})});return r;},
  async suggest(text){return req('/poll/suggestions',{method:'POST',body:JSON.stringify({text})});},
  async sendMessage(m){return req('/messages',{method:'POST',body:JSON.stringify(m)});},

  /* ---- cart ---- */
  cart(){return readCart().map(c=>{const it=this.item(c.id);return it?{id:c.id,name:it.name,price:it.price,img:it.img,qty:c.qty}:null;}).filter(Boolean);},
  cartCount(){return readCart().reduce((s,c)=>s+c.qty,0);},
  cartTotal(){return readCart().reduce((s,c)=>{const it=this.item(c.id);return s+(it?it.price*c.qty:0);},0);},
  addToCart(id,q){const c=readCart();const l=c.find(x=>x.id===id);if(l)l.qty+=q||1;else c.push({id,qty:q||1});writeCart(c);},
  setQty(id,q){let c=readCart();const l=c.find(x=>x.id===id);if(!l)return;l.qty=q;if(l.qty<=0)c=c.filter(x=>x.id!==id);writeCart(c);},
  clearCart(){writeCart([]);},
};
