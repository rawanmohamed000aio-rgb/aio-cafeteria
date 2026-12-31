/* AIO Cafeteria — Express + SQLite API and static host.
   One process, one file database. No paid services. */
require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const { db, getSettings, setSetting, DB_PATH } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
/* image uploads arrive as a base64 data URL, so that one route gets a bigger body limit */
const jsonSmall = express.json({ limit: '200kb' });
const jsonBig = express.json({ limit: '6mb' });
const jsonHuge = express.json({ limit: '60mb' }); /* a full backup, photos included */
app.use((req, res, next) => {
  if (req.path === '/api/admin/import') return jsonHuge(req, res, next);
  if (req.path === '/api/admin/upload') return jsonBig(req, res, next);
  return jsonSmall(req, res, next);
});
app.use(express.urlencoded({ extended: false }));

/* ---------- sessions stored in SQLite ---------- */
class SqliteStore extends session.Store {
  constructor() { super(); this.getS = db.prepare('SELECT data,expires FROM sessions WHERE sid=?'); }
  get(sid, cb) {
    try {
      const row = this.getS.get(sid);
      if (!row || row.expires < Date.now()) return cb(null, null);
      cb(null, JSON.parse(row.data));
    } catch (e) { cb(e); }
  }
  set(sid, data, cb) {
    try {
      const exp = data.cookie && data.cookie.expires ? new Date(data.cookie.expires).getTime() : Date.now() + 864e5;
      db.prepare('INSERT INTO sessions(sid,data,expires) VALUES(?,?,?) ON CONFLICT(sid) DO UPDATE SET data=excluded.data,expires=excluded.expires')
        .run(sid, JSON.stringify(data), exp);
      cb(null);
    } catch (e) { cb(e); }
  }
  destroy(sid, cb) { try { db.prepare('DELETE FROM sessions WHERE sid=?').run(sid); cb(null); } catch (e) { cb(e); } }
  touch(sid, data, cb) { this.set(sid, data, cb); }
}

app.use(session({
  store: new SqliteStore(),
  name: 'aio.sid',
  secret: process.env.SESSION_SECRET || 'change-this-secret-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: 1000 * 60 * 60 * 12 },
}));

/* anonymous voter id, so a browser can vote once */
app.use((req, res, next) => {
  let v = req.cookies ? req.cookies.aio_voter : null;
  if (!v) {
    const raw = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('aio_voter='));
    v = raw ? decodeURIComponent(raw.split('=')[1]) : null;
  }
  if (!v || !/^[a-f0-9-]{10,64}$/i.test(v)) {
    v = crypto.randomUUID();
    res.cookie('aio_voter', v, { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 365 });
  }
  req.voter = v;
  next();
});

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const fail = (res, code, error) => res.status(code).json({ error });

/* ---------- the cafeteria day (Africa/Cairo) ----------
   Ordering for the day stops at 08:30 in the morning. Table bookings belong to
   one day: a table taken today is free again tomorrow. */
const TZ = 'Africa/Cairo';
const CUTOFF = process.env.ORDER_CUTOFF || '08:30';
/* manual switch, for a late service day or for testing: ORDERS_OPEN=1 keeps
   ordering open past the cutoff; set it to 0 or remove it to go back to the
   normal hours. The cutoff shown on the pages stays as configured. */
const FORCE_OPEN = process.env.ORDERS_OPEN === '1';
const DAY_FMT = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const HM_FMT = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false });
const cairoDay = (ms) => DAY_FMT.format(new Date(ms == null ? Date.now() : ms));
const cairoHM = (ms) => HM_FMT.format(new Date(ms == null ? Date.now() : ms));
const orderOpen = (ms) => FORCE_OPEN || cairoHM(ms) < CUTOFF;
const TABLES = 50;
const SEATS = 4;

function todayTableMap(day) {
  const rows = db.prepare("SELECT no,name,emp,table_no,created_at,status FROM orders WHERE table_no IS NOT NULL AND status<>'cancel'").all();
  const map = new Map();
  for (const r of rows) {
    if (cairoDay(r.created_at) !== day) continue;
    map.set(Number(r.table_no), { no: r.no, name: r.name, emp: r.emp, status: r.status });
  }
  return map;
}
function tablesData() {
  const day = cairoDay();
  const booked = todayTableMap(day);
  const tables = [];
  for (let n = 1; n <= TABLES; n++) {
    const o = booked.get(n);
    tables.push({ no: n, seats: SEATS, booked: !!o, order: o ? { no: o.no, name: o.name, status: o.status } : null });
  }
  return { tables, day, cutoff: CUTOFF, open: orderOpen(), now: cairoHM(), booked: booked.size, total: TABLES };
}

/* ---------- public data ---------- */
function publicItems() {
  return db.prepare(`SELECT id,name,description,price,cat,img,active,tag FROM items
      WHERE active=1 AND cat IN (SELECT id FROM categories WHERE active=1) ORDER BY sort,id`).all()
    .map(r => ({ ...r, active: !!r.active }));
}
function publicCategories() {
  return db.prepare('SELECT id,name,icon FROM categories WHERE active=1 ORDER BY sort').all();
}
function allCategories() {
  return db.prepare('SELECT id,name,icon,active FROM categories ORDER BY sort').all()
    .map(c => ({ ...c, active: !!c.active }));
}
function allItems() {
  return db.prepare('SELECT id,name,description,price,cat,img,active,tag FROM items ORDER BY sort,id').all()
    .map(r => ({ ...r, active: !!r.active }));
}
function todayRow() {
  const t = db.prepare('SELECT * FROM today WHERE id=1').get() || {};
  const it = t.item_id ? db.prepare('SELECT * FROM items WHERE id=?').get(t.item_id) : null;
  return {
    itemId: t.item_id || (it && it.id) || '',
    title: t.title || (it && it.name) || '',
    desc: t.description || (it && it.description) || '',
    price: t.price != null ? t.price : (it ? it.price : 0),
    img: t.img || (it && it.img) || '',
  };
}
function todaySlots() {
  return db.prepare('SELECT idx,title,description,price,img,cat,active FROM today_slots ORDER BY idx').all()
    .map(r => ({
      idx: Number(r.idx),
      title: r.title || '',
      desc: r.description || '',
      price: r.price == null ? null : Number(r.price),
      img: r.img || '',
      cat: r.cat || '',
      active: !!r.active,
    }));
}
function weeklyRows() {
  return db.prepare('SELECT * FROM weekly ORDER BY idx').all()
    .map(r => ({ day: r.day, itemId: r.item_id, main: r.main, img: r.img, sides: JSON.parse(r.sides || '[]') }));
}
function pollData(voter) {
  /* only options whose dish still exists: an orphaned option has no name to show */
  const rows = db.prepare(`SELECT p.item_id, i.name, i.img, i.price,
      (SELECT COUNT(*) FROM votes v WHERE v.item_id = p.item_id) AS votes
    FROM poll_options p JOIN items i ON i.id = p.item_id ORDER BY p.sort`).all();
  const total = db.prepare('SELECT COUNT(*) c FROM votes').get().c;
  const mine = voter ? db.prepare('SELECT COUNT(*) c FROM votes WHERE voter=?').get(voter).c : 0;
  const suggestions = db.prepare('SELECT id,text,created_at AS ts FROM suggestions ORDER BY created_at DESC LIMIT 8').all();
  return { options: rows, total, voted: mine > 0, myVotes: mine, suggestions };
}

app.get('/api/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.get('/api/bootstrap', wrap((req, res) => {
  res.json({
    settings: getSettings(),
    categories: publicCategories(),
    items: publicItems(),
    weekly: weeklyRows(),
    today: todayRow(),
    todaySlots: todaySlots(),
    tables: tablesData(),
    poll: pollData(req.voter),
    serverTime: Date.now(),
  });
}));

/* ---------- auth ---------- */
const requireAdmin = (req, res, next) => {
  if (req.session && req.session.adminId) return next();
  return fail(res, 401, 'unauthorized');
};

app.get('/api/auth/me', (req, res) => {
  res.json({ admin: !!(req.session && req.session.adminId), username: (req.session && req.session.adminUser) || null });
});

app.post('/api/auth/login', wrap((req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return fail(res, 400, 'missing credentials');
  const row = db.prepare('SELECT * FROM admins WHERE username=?').get(String(username).trim());
  if (!row || !bcrypt.compareSync(String(password), row.pass_hash)) return fail(res, 401, 'wrong username or password');
  req.session.adminId = row.id;
  req.session.adminUser = row.username;
  res.json({ ok: true, username: row.username });
}));

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

/* sign every admin session out everywhere (a password change, a lost device) */
app.post('/api/admin/logout-all', requireAdmin, wrap((req, res) => {
  const cleared = db.prepare('DELETE FROM sessions').run().changes;
  req.session.destroy(() => res.json({ ok: true, cleared }));
}));

/* ---------- orders (public create) ---------- */
function nextOrderNo() {
  const rows = db.prepare("SELECT no FROM orders WHERE no LIKE 'AIO-%'").all();
  let max = 0;
  for (const r of rows) {
    const n = parseInt(String(r.no).replace('AIO-', ''), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return 'AIO-' + String(max + 1).padStart(4, '0');
}
function stampNow() {
  const d = new Date();
  const date = d.toLocaleDateString('ar-EG', { day: '2-digit', month: 'long', timeZone: 'Africa/Cairo' });
  const time = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' });
  return date + ' - ' + time;
}

app.post('/api/orders', wrap((req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  const emp = String(b.emp || '').trim();
  const pickup = 'counter'; /* orders are collected at the cafeteria */
  const payment = 'cash'; /* cash is the only way to pay */
  const notes = String(b.notes || '').slice(0, 500);
  /* where the food is eaten: الأكل في الكافتيريا على طاولة، أو تيك أواي بدون طاولة */
  const place = b.place === 'takeaway' || b.place === 'office' ? 'takeaway' : 'cafeteria';
  const tableNo = place === 'takeaway' ? null : parseInt(b.table, 10);
  if (!name || !emp) return fail(res, 400, 'الاسم ورقم الموظف مطلوبان');
  if (place === 'cafeteria' && (!Number.isInteger(tableNo) || tableNo < 1 || tableNo > TABLES)) return fail(res, 400, 'يرجى اختيار رقم الطاولة من ١ إلى ' + TABLES);
  if (!Array.isArray(b.items) || !b.items.length) return fail(res, 400, 'سلة الطلب فارغة');
  if (!orderOpen()) return fail(res, 403, 'انتهى وقت الحجز لهذا اليوم — الحجز والدفع نقداً حتى الساعة ' + CUTOFF + ' صباحاً');
  const day = cairoDay();
  if (place === 'cafeteria' && todayTableMap(day).has(tableNo)) return fail(res, 409, 'الطاولة رقم ' + tableNo + ' محجوزة اليوم — يرجى اختيار طاولة أخرى');

  const getItem = db.prepare('SELECT * FROM items WHERE id=? AND active=1');
  const getSlot = db.prepare('SELECT idx,title,price,img,active FROM today_slots WHERE idx=?');
  const lines = [];
  for (const line of b.items) {
    const raw = String(line && line.id != null ? line.id : '');
    const qty = Math.max(1, Math.min(50, parseInt(line && line.qty, 10) || 1));
    const slotMatch = /^slot-([1-4])$/.exec(raw);
    if (slotMatch) {
      /* one of the four «طبق اليوم» slots she wrote herself */
      const s = getSlot.get(Number(slotMatch[1]));
      if (!s || !s.active || !String(s.title || '').trim()) return fail(res, 400, 'هذه الخانة غير متاحة الآن');
      lines.push({ id: raw, name: s.title, price: Number(s.price) || 0, qty, img: s.img || '' });
      continue;
    }
    const it = getItem.get(raw);
    if (!it) return fail(res, 400, 'item not available: ' + raw);
    lines.push({ id: it.id, name: it.name, price: it.price, qty, img: it.img });
  }
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  const create = db.transaction(() => {
    const id = 'ord-' + crypto.randomUUID();
    const no = nextOrderNo();
    const stamp = stampNow();
    db.prepare('INSERT INTO orders(id,no,name,emp,pickup,payment,notes,total,status,stamp,created_at,table_no,place) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .run(id, no, name, emp, pickup, payment, notes, total, 'new', stamp, Date.now(), tableNo, place);
    const ins = db.prepare('INSERT INTO order_items(order_id,item_id,name,price,qty,img) VALUES(?,?,?,?,?,?)');
    lines.forEach(l => ins.run(id, l.id, l.name, l.price, l.qty, l.img));
    return { id, no, stamp };
  });
  const { id, no, stamp } = create();
  res.status(201).json({ id, no, total, items: lines, name, emp, pickup, payment, tableNo, place, status: 'new', stamp });
}));

/* ---------- tables (public read) ---------- */
app.get('/api/tables', wrap((req, res) => res.json(tablesData())));

/* ---------- poll (public write) ---------- */
app.post('/api/poll/vote', wrap((req, res) => {
  const ids = Array.isArray(req.body && req.body.items) ? [...new Set(req.body.items.map(String))] : [];
  if (!ids.length) return fail(res, 400, 'يرجى اختيار صنف واحد على الأقل');
  if (ids.length > 3) return fail(res, 400, 'الحد الأقصى ٣ أصناف');
  const valid = db.prepare('SELECT item_id FROM poll_options WHERE item_id=?');
  for (const id of ids) if (!valid.get(id)) return fail(res, 400, 'item is not in the poll: ' + id);
  const already = db.prepare('SELECT COUNT(*) c FROM votes WHERE voter=?').get(req.voter).c;
  if (already) return fail(res, 409, 'تم تسجيل تصويت هذا المتصفح بالفعل');
  const ins = db.prepare('INSERT OR IGNORE INTO votes(item_id,voter,created_at) VALUES(?,?,?)');
  const tx = db.transaction(() => ids.forEach(id => ins.run(id, req.voter, Date.now())));
  tx();
  res.json(pollData(req.voter));
}));

app.post('/api/poll/suggestions', wrap((req, res) => {
  const text = String((req.body && req.body.text) || '').trim().slice(0, 400);
  if (!text) return fail(res, 400, 'الاقتراح فارغ');
  db.prepare('INSERT INTO suggestions(id,text,created_at) VALUES(?,?,?)').run('sg-' + crypto.randomUUID(), text, Date.now());
  res.status(201).json({ ok: true });
}));

app.post('/api/messages', wrap((req, res) => {
  const name = String((req.body && req.body.name) || '').trim().slice(0, 80);
  const phone = String((req.body && req.body.phone) || '').trim().slice(0, 40);
  const msg = String((req.body && req.body.msg) || '').trim().slice(0, 1000);
  if (!name || !msg) return fail(res, 400, 'الاسم والرسالة مطلوبان');
  db.prepare('INSERT INTO messages(id,name,phone,msg,created_at) VALUES(?,?,?,?,?)')
    .run('ms-' + crypto.randomUUID(), name, phone, msg, Date.now());
  res.status(201).json({ ok: true });
}));

/* ---------- admin ---------- */
function ordersWithItems(where, params) {
  const rows = db.prepare(`SELECT * FROM orders ${where || ''} ORDER BY created_at DESC`).all(...(params || []));
  const getLines = db.prepare('SELECT item_id AS id,name,price,qty,img FROM order_items WHERE order_id=?');
  return rows.map(o => ({
    id: o.id, no: o.no, name: o.name, emp: o.emp, pickup: o.pickup, payment: o.payment,
    notes: o.notes, total: o.total, status: o.status, stamp: o.stamp, ts: o.created_at,
    tableNo: o.table_no == null ? null : Number(o.table_no),
    place: o.place === 'takeaway' ? 'takeaway' : 'cafeteria',
    items: getLines.all(o.id),
  }));
}

function dishTotals(list) {
  const m = new Map();
  for (const o of list) {
    if (o.status === 'cancel') continue;
    for (const l of o.items || []) {
      const cur = m.get(l.name) || { name: l.name, qty: 0, revenue: 0 };
      cur.qty += Number(l.qty) || 0;
      cur.revenue += (Number(l.price) || 0) * (Number(l.qty) || 0);
      m.set(l.name, cur);
    }
  }
  return [...m.values()].sort((a, b) => b.qty - a.qty);
}

app.get('/api/admin/bootstrap', requireAdmin, wrap((req, res) => {
  const orders = ordersWithItems();
  const day = cairoDay();
  const todays = orders.filter(o => o.status !== 'cancel' && cairoDay(o.ts) === day);
  const top = dishTotals(orders).slice(0, 8);
  res.json({
    settings: getSettings(),
    items: allItems(),
    categories: allCategories(),
    weekly: weeklyRows(),
    today: todayRow(),
    todaySlots: todaySlots(),
    tables: tablesData(),
    orders,
    poll: pollData(req.voter),
    messages: db.prepare('SELECT id,name,phone,msg,created_at AS ts FROM messages ORDER BY created_at DESC LIMIT 50').all(),
    suggestions: db.prepare('SELECT id,text,created_at AS ts FROM suggestions ORDER BY created_at DESC LIMIT 100').all(),
    stats: {
      orders: db.prepare('SELECT COUNT(*) c FROM orders').get().c,
      items: db.prepare('SELECT COUNT(*) c FROM items').get().c,
      activeItems: db.prepare('SELECT COUNT(*) c FROM items WHERE active=1').get().c,
      revenue: db.prepare("SELECT COALESCE(SUM(total),0) s FROM orders WHERE status<>'cancel'").get().s,
      todayCount: todays.length,
      todayTotal: todays.reduce((sum, o) => sum + (Number(o.total) || 0), 0),
      votes: db.prepare('SELECT COUNT(*) c FROM votes').get().c,
      messages: db.prepare('SELECT COUNT(*) c FROM messages').get().c,
    },
    top,
    dishTotals: dishTotals(orders),
    todayDishTotals: dishTotals(todays),
    day,
  });
}));

/* the four «طبق اليوم» slots: free text she fills from the admin panel */
const SLOT_IDS = [1, 2, 3, 4];
app.put('/api/admin/today-slots', requireAdmin, wrap((req, res) => {
  const list = Array.isArray(req.body && req.body.slots) ? req.body.slots : [];
  const getCur = db.prepare('SELECT * FROM today_slots WHERE idx=?');
  const hasCat = db.prepare('SELECT id FROM categories WHERE id=?');
  const up = db.prepare('UPDATE today_slots SET title=?,description=?,price=?,img=?,cat=?,active=? WHERE idx=?');
  const tx = db.transaction(() => {
    for (const s of list) {
      const idx = parseInt(s && s.idx, 10);
      if (!SLOT_IDS.includes(idx)) continue;
      const cur = getCur.get(idx) || {};
      const title = s.title == null ? String(cur.title || '') : String(s.title).trim().slice(0, 120);
      const desc = s.desc == null ? String(cur.description || '') : String(s.desc).trim().slice(0, 400);
      let price = cur.price == null ? null : Number(cur.price);
      if (s.price !== undefined) {
        const rawPrice = s.price;
        price = (rawPrice == null || rawPrice === '') ? null : Math.max(0, Number(rawPrice) || 0);
      }
      const img = s.img == null ? String(cur.img || '') : String(s.img).trim().slice(0, 300);
      let cat = s.cat == null ? String(cur.cat || '') : String(s.cat).trim();
      if (cat && !hasCat.get(cat)) cat = '';
      const active = s.active == null ? (cur.active == null ? 1 : Number(cur.active)) : (s.active ? 1 : 0);
      up.run(title, desc, price, img, cat, active, idx);
    }
  });
  tx();
  res.json(todaySlots());
}));

app.post('/api/admin/items', requireAdmin, wrap((req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  if (!name) return fail(res, 400, 'name is required');
  const cat = db.prepare('SELECT id FROM categories WHERE id=?').get(String(b.cat || '')) ? b.cat : 'meals';
  const id = 'it-' + crypto.randomUUID().slice(0, 8);
  const sort = db.prepare('SELECT COALESCE(MAX(sort),0)+1 s FROM items').get().s;
  db.prepare('INSERT INTO items(id,name,description,price,cat,img,active,tag,sort) VALUES(?,?,?,?,?,?,?,?,?)')
    .run(id, name, String(b.desc || ''), Number(b.price) || 0, cat, String(b.img || ''), b.active === false ? 0 : 1, String(b.tag || ''), sort);
  res.status(201).json(allItems().find(i => i.id === id));
}));

app.put('/api/admin/items/:id', requireAdmin, wrap((req, res) => {
  const cur = db.prepare('SELECT * FROM items WHERE id=?').get(req.params.id);
  if (!cur) return fail(res, 404, 'item not found');
  const b = req.body || {};
  db.prepare('UPDATE items SET name=?,description=?,price=?,cat=?,img=?,active=?,tag=? WHERE id=?').run(
    b.name != null ? String(b.name).trim() : cur.name,
    b.desc != null ? String(b.desc) : cur.description,
    b.price != null ? Number(b.price) : cur.price,
    b.cat != null ? String(b.cat) : cur.cat,
    b.img != null ? String(b.img) : cur.img,
    b.active != null ? (b.active ? 1 : 0) : cur.active,
    b.tag != null ? String(b.tag) : cur.tag,
    req.params.id,
  );
  res.json(allItems().find(i => i.id === req.params.id));
}));

app.put('/api/admin/categories/:id', requireAdmin, wrap((req, res) => {
  const cur = db.prepare('SELECT * FROM categories WHERE id=?').get(req.params.id);
  if (!cur) return fail(res, 404, 'category not found');
  const b = req.body || {};
  db.prepare('UPDATE categories SET name=?, active=? WHERE id=?').run(
    b.name != null ? String(b.name).trim() : cur.name,
    b.active != null ? (b.active ? 1 : 0) : cur.active,
    req.params.id,
  );
  res.json(allCategories().find(c => c.id === req.params.id));
}));

app.delete('/api/admin/items/:id', requireAdmin, wrap((req, res) => {
  const r = db.prepare('DELETE FROM items WHERE id=?').run(req.params.id);
  if (!r.changes) return fail(res, 404, 'item not found');
  res.json({ ok: true });
}));

/* ---------- dish photos (stored in the database, served from /api/img/:id) ---------- */
app.post('/api/admin/upload', requireAdmin, wrap((req, res) => {
  const dataUrl = String((req.body && req.body.dataUrl) || '');
  const m = /^data:(image\/(?:png|jpe?g|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUrl);
  if (!m) return fail(res, 400, 'صيغة الصورة غير مدعومة');
  const bytes = Buffer.from(m[2].replace(/\s/g, ''), 'base64');
  if (!bytes.length) return fail(res, 400, 'الصورة فارغة');
  if (bytes.length > 4 * 1024 * 1024) return fail(res, 400, 'حجم الصورة أكبر من المسموح (٤ ميجابايت)');
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO images(id,mime,bytes,created_at) VALUES(?,?,?,?)').run(id, m[1].toLowerCase(), bytes, Date.now());
  res.status(201).json({ img: '/api/img/' + id, bytes: bytes.length });
}));

app.get('/api/img/:id', wrap((req, res) => {
  const row = db.prepare('SELECT mime,bytes FROM images WHERE id=?').get(String(req.params.id));
  if (!row) return fail(res, 404, 'image not found');
  res.setHeader('Content-Type', row.mime);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(row.bytes);
}));

app.put('/api/admin/today', requireAdmin, wrap((req, res) => {
  const b = req.body || {};
  const item = db.prepare('SELECT * FROM items WHERE id=?').get(String(b.itemId || ''));
  if (!item) return fail(res, 400, 'choose an existing item');
  db.prepare('UPDATE today SET item_id=?,title=?,description=?,price=?,img=? WHERE id=1')
    .run(item.id, String(b.title || item.name), String(b.desc || item.description || ''),
      b.price != null ? Number(b.price) : item.price, String(b.img || item.img || ''));
  res.json(todayRow());
}));

app.put('/api/admin/weekly/:idx', requireAdmin, wrap((req, res) => {
  const idx = parseInt(req.params.idx, 10);
  const row = db.prepare('SELECT * FROM weekly WHERE idx=?').get(idx);
  if (!row) return fail(res, 404, 'day not found');
  const b = req.body || {};
  const item = b.itemId ? db.prepare('SELECT * FROM items WHERE id=?').get(String(b.itemId)) : null;
  const sides = Array.isArray(b.sides) ? b.sides.map(String).slice(0, 8) : JSON.parse(row.sides || '[]');
  const dayImg = b.img ? String(b.img) : ((item && item.img) || row.img);
  db.prepare('UPDATE weekly SET main=?,item_id=?,img=?,sides=? WHERE idx=?')
    .run(String(b.main || row.main).trim(), item ? item.id : row.item_id, dayImg, JSON.stringify(sides), idx);
  res.json(weeklyRows());
}));

app.put('/api/admin/orders/:id/status', requireAdmin, wrap((req, res) => {
  const st = String((req.body && req.body.status) || '');
  if (!['new', 'prep', 'ready', 'done', 'cancel'].includes(st)) return fail(res, 400, 'unknown status');
  const r = db.prepare('UPDATE orders SET status=? WHERE id=?').run(st, req.params.id);
  if (!r.changes) return fail(res, 404, 'order not found');
  res.json({ ok: true, status: st });
}));

app.delete('/api/admin/orders/:id', requireAdmin, wrap((req, res) => {
  const r = db.prepare('DELETE FROM orders WHERE id=?').run(req.params.id);
  if (!r.changes) return fail(res, 404, 'order not found');
  res.json({ ok: true });
}));

app.put('/api/admin/settings', requireAdmin, wrap((req, res) => {
  const allowed = ['brandAr', 'brandEn', 'tagline', 'hours', 'breakfast', 'lunch', 'phone', 'email', 'address', 'heroImg', 'siteUrl'];
  const b = req.body || {};
  for (const k of allowed) if (b[k] != null) setSetting(k, String(b[k]).slice(0, 300));
  res.json(getSettings());
}));

app.post('/api/admin/password', requireAdmin, wrap((req, res) => {
  const { current, next } = req.body || {};
  const row = db.prepare('SELECT * FROM admins WHERE id=?').get(req.session.adminId);
  if (!row || !bcrypt.compareSync(String(current || ''), row.pass_hash)) return fail(res, 401, 'current password is wrong');
  if (!next || String(next).length < 6) return fail(res, 400, 'new password must be at least 6 characters');
  db.prepare('UPDATE admins SET pass_hash=? WHERE id=?').run(bcrypt.hashSync(String(next), 10), row.id);
  res.json({ ok: true });
}));

/* ---------- restore a backup made by /api/admin/export ----------
   A redeploy starts a fresh container, so this is how the JSON backup is put back. */
app.post('/api/admin/import', requireAdmin, wrap((req, res) => {
  const b = req.body || {};
  const skipSetting = new Set(['instapay', 'wallet', 'adminPass', 'adminUser']);
  const counts = { settings: 0, items: 0, orders: 0, suggestions: 0, messages: 0 };
  const tx = db.transaction(() => {
    if (b.settings && typeof b.settings === 'object') {
      for (const [k, v] of Object.entries(b.settings)) {
        if (skipSetting.has(k)) continue;
        setSetting(k, v); counts.settings++;
      }
    }
    if (Array.isArray(b.categories)) {
      const ins = db.prepare('INSERT INTO categories(id,name,icon,sort,active) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,icon=excluded.icon,sort=excluded.sort,active=excluded.active');
      b.categories.forEach((c, i) => ins.run(String(c.id), String(c.name), String(c.icon || 'tray'), Number.isFinite(c.sort) ? c.sort : i, c.active === false || c.active === 0 ? 0 : 1));
    }
    if (Array.isArray(b.items)) {
      const ins = db.prepare(`INSERT INTO items(id,name,description,price,cat,img,active,tag,sort) VALUES(?,?,?,?,?,?,?,?,?)
        ON CONFLICT(id) DO UPDATE SET name=excluded.name,description=excluded.description,price=excluded.price,
        cat=excluded.cat,img=excluded.img,active=excluded.active,tag=excluded.tag`);
      b.items.forEach((it, i) => {
        ins.run(String(it.id), String(it.name), String(it.description || ''), Number(it.price) || 0,
          String(it.cat || 'meals'), String(it.img || ''), it.active === false ? 0 : 1, String(it.tag || ''),
          Number.isFinite(it.sort) ? it.sort : i);
        counts.items++;
      });
      /* a restore should match the backup exactly: drop items that are no longer in it */
      const keep = b.items.map(it => String(it.id));
      if (keep.length) {
        db.prepare(`DELETE FROM items WHERE id NOT IN (${keep.map(() => '?').join(',')})`).run(...keep);
      }
    }
    if (b.today && b.today.itemId) {
      db.prepare('UPDATE today SET item_id=?,title=?,description=?,price=?,img=? WHERE id=1')
        .run(String(b.today.itemId), String(b.today.title || ''), String(b.today.desc || ''),
          Number(b.today.price) || 0, String(b.today.img || ''));
    }
    if (Array.isArray(b.todaySlots)) {
      const upSlot = db.prepare('UPDATE today_slots SET title=?,description=?,price=?,img=?,cat=?,active=? WHERE idx=?');
      for (const s of b.todaySlots) {
        const idx = parseInt(s && s.idx, 10);
        if (!SLOT_IDS.includes(idx)) continue;
        upSlot.run(String(s.title || ''), String(s.desc || ''),
          s.price == null ? null : Number(s.price) || 0, String(s.img || ''),
          String(s.cat || ''), s.active === false || s.active === 0 ? 0 : 1, idx);
      }
    }
    if (Array.isArray(b.weekly)) {
      const up = db.prepare('UPDATE weekly SET main=?,item_id=?,img=?,sides=? WHERE idx=?');
      b.weekly.forEach((d, i) => up.run(String(d.main || ''), d.itemId ? String(d.itemId) : null,
        String(d.img || ''), JSON.stringify(Array.isArray(d.sides) ? d.sides : []), i));
    }
    if (b.poll && Array.isArray(b.poll.options)) {
      const ins = db.prepare('INSERT OR IGNORE INTO poll_options(item_id,sort) VALUES(?,?)');
      b.poll.options.forEach((o, i) => ins.run(String(o.item_id || o.itemId), i));
    }
    if (Array.isArray(b.orders)) {
      const insO = db.prepare('INSERT OR IGNORE INTO orders(id,no,name,emp,pickup,payment,notes,total,status,stamp,created_at,table_no,place) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)');
      const insL = db.prepare('INSERT INTO order_items(order_id,item_id,name,price,qty,img) VALUES(?,?,?,?,?,?)');
      for (const o of b.orders) {
        const r = insO.run(String(o.id), String(o.no), String(o.name), String(o.emp), 'counter', 'cash',
          String(o.notes || ''), Number(o.total) || 0, String(o.status || 'new'), String(o.stamp || ''), Number(o.ts) || Date.now(),
          Number.isInteger(o.tableNo) ? o.tableNo : (Number.isFinite(Number(o.table_no)) && o.table_no != null ? Number(o.table_no) : null),
          o.place === 'takeaway' || o.place === 'office' ? 'takeaway' : 'cafeteria');
        if (r.changes) {
          (o.items || []).forEach(l => insL.run(String(o.id), String(l.id || ''), String(l.name || ''),
            Number(l.price) || 0, Number(l.qty) || 1, String(l.img || '')));
          counts.orders++;
        }
      }
    }
    if (Array.isArray(b.suggestions)) {
      const ins = db.prepare('INSERT OR IGNORE INTO suggestions(id,text,created_at) VALUES(?,?,?)');
      b.suggestions.forEach(s2 => { ins.run(String(s2.id), String(s2.text), Number(s2.ts) || Date.now()); counts.suggestions++; });
    }
    if (Array.isArray(b.messages)) {
      const ins = db.prepare('INSERT OR IGNORE INTO messages(id,name,phone,msg,created_at) VALUES(?,?,?,?,?)');
      b.messages.forEach(m => { ins.run(String(m.id), String(m.name), String(m.phone || ''), String(m.msg), Number(m.ts) || Date.now()); counts.messages++; });
    }
    /* uploaded dish photos live in the database, so the backup carries them too */
    if (Array.isArray(b.images)) {
      const ins = db.prepare('INSERT OR IGNORE INTO images(id,mime,bytes,created_at) VALUES(?,?,?,?)');
      counts.images = 0;
      b.images.forEach(im => {
        if (!im || !im.id || !im.data) return;
        const buf = Buffer.from(String(im.data), 'base64');
        if (!buf.length) return;
        const r = ins.run(String(im.id), String(im.mime || 'image/jpeg'), buf, Number(im.created_at) || Date.now());
        if (r.changes) counts.images++;
      });
    }
  });
  tx();
  res.json({ ok: true, counts });
}));

/* ---------- daily report: one Cairo day at a time (admin) ---------- */
function dayReport(day) {
  const all = ordersWithItems();
  const list = all.filter(o => cairoDay(o.ts) === day);
  const live = list.filter(o => o.status !== 'cancel');
  const items = dishTotals(live);
  const total = live.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const qty = items.reduce((s, i) => s + i.qty, 0);
  const statuses = {};
  for (const o of list) statuses[o.status] = (statuses[o.status] || 0) + 1;
  const takeawayCount = live.filter(o => o.place === 'takeaway').length;
  const cafeteriaCount = live.length - takeawayCount;
  const st = getSettings();
  return {
    day,
    orders: list.map(o => ({
      id: o.id, no: o.no, name: o.name, emp: o.emp, tableNo: o.tableNo, place: o.place, ts: o.ts,
      stamp: o.stamp, status: o.status, total: Number(o.total) || 0, payment: o.payment,
      items: (o.items || []).map(l => ({ name: l.name, qty: Number(l.qty) || 0, price: Number(l.price) || 0 })),
    })),
    ordersCount: live.length,
    canceledCount: list.length - live.length,
    cafeteriaCount,
    takeawayCount,
    total,
    qty,
    distinct: items.length,
    avg: live.length ? total / live.length : 0,
    statuses,
    items,
    brand: st.brandAr || '',
    generatedAt: Date.now(),
  };
}
app.get('/api/admin/reports/daily', requireAdmin, wrap((req, res) => {
  const q = String((req.query && req.query.date) || '');
  const day = /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : cairoDay();
  res.json(dayReport(day));
}));

app.get('/api/admin/export', requireAdmin, wrap((req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="aio-cafeteria-export.json"');
  res.json({
    exportedAt: new Date().toISOString(),
    settings: getSettings(),
    categories: db.prepare('SELECT * FROM categories ORDER BY sort').all(),
    items: allItems(),
    weekly: weeklyRows(),
    today: todayRow(),
    todaySlots: todaySlots(),
    orders: ordersWithItems(),
    poll: pollData(req.voter),
    suggestions: db.prepare('SELECT * FROM suggestions ORDER BY created_at DESC').all(),
    messages: db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all(),
    images: db.prepare('SELECT id,mime,bytes,created_at FROM images ORDER BY created_at').all()
      .map(r => ({ id: r.id, mime: r.mime, created_at: r.created_at, data: Buffer.from(r.bytes).toString('base64') })),
  });
}));

/* ---------- automatic database backups ----------
   One copy a day on the persistent volume, made with SQLite's own online backup
   API so a half-written page can never end up in the copy. The newest 14 are
   kept and the older ones are deleted, so the folder cannot grow without end. */
const fs = require('fs');
const BACKUP_DIR = process.env.BACKUP_DIR || path.join(path.dirname(DB_PATH), 'backups');
const BACKUP_KEEP = 14;
const BACKUP_NAME = /^cafeteria-\d{4}-\d{2}-\d{2}-\d{4}\.db$/;

function listBackups() {
  try { fs.mkdirSync(BACKUP_DIR, { recursive: true }); } catch (e) { return []; }
  let names = [];
  try { names = fs.readdirSync(BACKUP_DIR); } catch (e) { return []; }
  return names.filter(n => BACKUP_NAME.test(n)).map(n => {
    let st = null;
    try { st = fs.statSync(path.join(BACKUP_DIR, n)); } catch (e) {}
    return { name: n, size: st ? st.size : 0, ts: st ? st.mtimeMs : 0 };
  }).sort((a, b) => b.ts - a.ts);
}

function pruneBackups() {
  const list = listBackups();
  for (const b of list.slice(BACKUP_KEEP)) {
    try { fs.unlinkSync(path.join(BACKUP_DIR, b.name)); } catch (e) {}
  }
  return list.slice(0, BACKUP_KEEP).length;
}

async function makeBackup() {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const name = 'cafeteria-' + cairoDay() + '-' + cairoHM().replace(':', '') + '.db';
  await db.backup(path.join(BACKUP_DIR, name));
  pruneBackups();
  return name;
}

let backupBusy = false;
async function dailyBackupTick() {
  if (backupBusy) return;
  const today = cairoDay();
  if (listBackups().some(b => b.name.indexOf('cafeteria-' + today + '-') === 0)) return;
  backupBusy = true;
  try { console.log('[backup] created', await makeBackup()); }
  catch (e) { console.error('[backup] failed:', e.message); }
  finally { backupBusy = false; }
}
setTimeout(dailyBackupTick, 20000);
setInterval(dailyBackupTick, 30 * 60 * 1000);

/* admin: the backups on the volume */
app.get('/api/admin/backups', requireAdmin, wrap((req, res) => {
  res.json({ dir: BACKUP_DIR, keep: BACKUP_KEEP, backups: listBackups() });
}));
app.post('/api/admin/backups', requireAdmin, wrap(async (req, res) => {
  res.status(201).json({ ok: true, name: await makeBackup() });
}));

/* a one-time link for pulling a fresh copy out of the server; it exists only
   while BACKUP_DOWNLOAD_TOKEN is set in the environment. */
app.get('/api/db-copy/:token', wrap(async (req, res) => {
  const want = process.env.BACKUP_DOWNLOAD_TOKEN;
  if (!want || String(req.params.token) !== want) return fail(res, 404, 'not found');
  const name = await makeBackup();
  const file = path.join(BACKUP_DIR, name);
  res.setHeader('Content-Type', 'application/x-sqlite3');
  res.setHeader('Content-Disposition', 'attachment; filename="' + name + '"');
  fs.createReadStream(file).pipe(res);
}));

/* ---------- static frontend ---------- */
app.use(express.static(path.join(__dirname, 'public'), {
  extensions: ['html'],
  setHeaders(res, filePath) {
    /* code must never be served stale after a deploy; images and fonts can cache */
    if (/\.(?:html|js)$/i.test(filePath)) res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    else res.setHeader('Cache-Control', 'public, max-age=604800');
  },
}));
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (req.path.startsWith('/api/')) return fail(res, 404, 'not found');
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/* ---------- errors ---------- */
app.use((err, req, res, next) => {
  console.error('[error]', err.message);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'server error' });
});

const server = app.listen(PORT, () => {
  console.log(`AIO Cafeteria running on http://localhost:${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
module.exports = { app, server };
