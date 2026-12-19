/* AIO Cafeteria — Express + SQLite API and static host.
   One process, one file database. No paid services. */
require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const { db, getSettings, setSetting } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '200kb' }));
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

/* ---------- public data ---------- */
function publicItems() {
  return db.prepare('SELECT id,name,description,price,cat,img,active,tag FROM items WHERE active=1 ORDER BY sort,id').all()
    .map(r => ({ ...r, active: !!r.active }));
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
function weeklyRows() {
  return db.prepare('SELECT * FROM weekly ORDER BY idx').all()
    .map(r => ({ day: r.day, itemId: r.item_id, main: r.main, img: r.img, sides: JSON.parse(r.sides || '[]') }));
}
function pollData(voter) {
  const rows = db.prepare(`SELECT p.item_id, i.name, i.img, i.price,
      (SELECT COUNT(*) FROM votes v WHERE v.item_id = p.item_id) AS votes
    FROM poll_options p LEFT JOIN items i ON i.id = p.item_id ORDER BY p.sort`).all();
  const total = db.prepare('SELECT COUNT(*) c FROM votes').get().c;
  const mine = voter ? db.prepare('SELECT COUNT(*) c FROM votes WHERE voter=?').get(voter).c : 0;
  const suggestions = db.prepare('SELECT id,text,created_at AS ts FROM suggestions ORDER BY created_at DESC LIMIT 8').all();
  return { options: rows, total, voted: mine > 0, myVotes: mine, suggestions };
}

app.get('/api/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.get('/api/bootstrap', wrap((req, res) => {
  res.json({
    settings: getSettings(),
    categories: db.prepare('SELECT id,name,icon FROM categories ORDER BY sort').all(),
    items: publicItems(),
    weekly: weeklyRows(),
    today: todayRow(),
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
  const pickup = ['counter', 'office'].includes(b.pickup) ? b.pickup : 'counter';
  const payment = ['instapay', 'wallet', 'cash'].includes(b.payment) ? b.payment : 'cash';
  const notes = String(b.notes || '').slice(0, 500);
  if (!name || !emp) return fail(res, 400, 'name and employee number are required');
  if (!Array.isArray(b.items) || !b.items.length) return fail(res, 400, 'cart is empty');

  const getItem = db.prepare('SELECT * FROM items WHERE id=? AND active=1');
  const lines = [];
  for (const line of b.items) {
    const it = getItem.get(String(line.id));
    const qty = Math.max(1, Math.min(50, parseInt(line.qty, 10) || 1));
    if (!it) return fail(res, 400, 'item not available: ' + line.id);
    lines.push({ id: it.id, name: it.name, price: it.price, qty, img: it.img });
  }
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  const create = db.transaction(() => {
    const id = 'ord-' + crypto.randomUUID();
    const no = nextOrderNo();
    db.prepare('INSERT INTO orders(id,no,name,emp,pickup,payment,notes,total,status,stamp,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
      .run(id, no, name, emp, pickup, payment, notes, total, 'new', stampNow(), Date.now());
    const ins = db.prepare('INSERT INTO order_items(order_id,item_id,name,price,qty,img) VALUES(?,?,?,?,?,?)');
    lines.forEach(l => ins.run(id, l.id, l.name, l.price, l.qty, l.img));
    return { id, no };
  });
  const { id, no } = create();
  res.status(201).json({ id, no, total, items: lines, name, emp, pickup, payment, status: 'new', stamp: stampNow() });
}));

/* ---------- poll (public write) ---------- */
app.post('/api/poll/vote', wrap((req, res) => {
  const ids = Array.isArray(req.body && req.body.items) ? [...new Set(req.body.items.map(String))] : [];
  if (!ids.length) return fail(res, 400, 'choose at least one item');
  if (ids.length > 3) return fail(res, 400, 'three items maximum');
  const valid = db.prepare('SELECT item_id FROM poll_options WHERE item_id=?');
  for (const id of ids) if (!valid.get(id)) return fail(res, 400, 'item is not in the poll: ' + id);
  const already = db.prepare('SELECT COUNT(*) c FROM votes WHERE voter=?').get(req.voter).c;
  if (already) return fail(res, 409, 'this browser has already voted');
  const ins = db.prepare('INSERT OR IGNORE INTO votes(item_id,voter,created_at) VALUES(?,?,?)');
  const tx = db.transaction(() => ids.forEach(id => ins.run(id, req.voter, Date.now())));
  tx();
  res.json(pollData(req.voter));
}));

app.post('/api/poll/suggestions', wrap((req, res) => {
  const text = String((req.body && req.body.text) || '').trim().slice(0, 400);
  if (!text) return fail(res, 400, 'suggestion is empty');
  db.prepare('INSERT INTO suggestions(id,text,created_at) VALUES(?,?,?)').run('sg-' + crypto.randomUUID(), text, Date.now());
  res.status(201).json({ ok: true });
}));

app.post('/api/messages', wrap((req, res) => {
  const name = String((req.body && req.body.name) || '').trim().slice(0, 80);
  const phone = String((req.body && req.body.phone) || '').trim().slice(0, 40);
  const msg = String((req.body && req.body.msg) || '').trim().slice(0, 1000);
  if (!name || !msg) return fail(res, 400, 'name and message are required');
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
    items: getLines.all(o.id),
  }));
}

app.get('/api/admin/bootstrap', requireAdmin, wrap((req, res) => {
  const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
  const todayOrders = db.prepare('SELECT COUNT(*) c, COALESCE(SUM(total),0) s FROM orders WHERE created_at>=? AND status<>\'cancel\'').get(startOfDay.getTime());
  const top = db.prepare(`SELECT oi.name, SUM(oi.qty) qty, SUM(oi.qty*oi.price) revenue
      FROM order_items oi JOIN orders o ON o.id=oi.order_id WHERE o.status<>'cancel'
      GROUP BY oi.name ORDER BY qty DESC LIMIT 8`).all();
  res.json({
    settings: getSettings(),
    items: allItems(),
    categories: db.prepare('SELECT id,name,icon FROM categories ORDER BY sort').all(),
    weekly: weeklyRows(),
    today: todayRow(),
    orders: ordersWithItems(),
    poll: pollData(req.voter),
    messages: db.prepare('SELECT id,name,phone,msg,created_at AS ts FROM messages ORDER BY created_at DESC LIMIT 50').all(),
    suggestions: db.prepare('SELECT id,text,created_at AS ts FROM suggestions ORDER BY created_at DESC LIMIT 100').all(),
    stats: {
      orders: db.prepare('SELECT COUNT(*) c FROM orders').get().c,
      items: db.prepare('SELECT COUNT(*) c FROM items').get().c,
      activeItems: db.prepare('SELECT COUNT(*) c FROM items WHERE active=1').get().c,
      revenue: db.prepare("SELECT COALESCE(SUM(total),0) s FROM orders WHERE status<>'cancel'").get().s,
      todayCount: todayOrders.c, todayTotal: todayOrders.s,
      votes: db.prepare('SELECT COUNT(*) c FROM votes').get().c,
      messages: db.prepare('SELECT COUNT(*) c FROM messages').get().c,
    },
    top,
  });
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

app.delete('/api/admin/items/:id', requireAdmin, wrap((req, res) => {
  const r = db.prepare('DELETE FROM items WHERE id=?').run(req.params.id);
  if (!r.changes) return fail(res, 404, 'item not found');
  res.json({ ok: true });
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
  db.prepare('UPDATE weekly SET main=?,item_id=?,img=?,sides=? WHERE idx=?')
    .run(String(b.main || row.main).trim(), item ? item.id : row.item_id, (item && item.img) || row.img, JSON.stringify(sides), idx);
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
  const allowed = ['brandAr', 'brandEn', 'tagline', 'hours', 'breakfast', 'lunch', 'phone', 'email', 'address', 'instapay', 'wallet', 'siteUrl'];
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

app.get('/api/admin/export', requireAdmin, wrap((req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="aio-cafeteria-export.json"');
  res.json({
    settings: getSettings(),
    categories: db.prepare('SELECT * FROM categories ORDER BY sort').all(),
    items: allItems(),
    weekly: weeklyRows(),
    today: todayRow(),
    orders: ordersWithItems(),
    poll: pollData(req.voter),
    suggestions: db.prepare('SELECT * FROM suggestions ORDER BY created_at DESC').all(),
    messages: db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all(),
  });
}));

/* ---------- static frontend ---------- */
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'], maxAge: isProd ? '1h' : 0 }));
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (req.path.startsWith('/api/')) return fail(res, 404, 'not found');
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
