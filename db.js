/* Database: schema + first-run seed.
   better-sqlite3 (synchronous, single file). Set DB_PATH to point elsewhere. */
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const { CATS, SEED_ITEMS, SEED_WEEKLY, SEED } = require('./seed');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'cafeteria.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, icon TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS items (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '', price REAL NOT NULL DEFAULT 0,
  cat TEXT NOT NULL, img TEXT DEFAULT '', active INTEGER NOT NULL DEFAULT 1, tag TEXT DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS today (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  item_id TEXT, title TEXT, description TEXT, price REAL, img TEXT
);
/* the four free «طبق اليوم» slots: she writes what the cafeteria serves today */
CREATE TABLE IF NOT EXISTS today_slots (
  idx INTEGER PRIMARY KEY, title TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
  price REAL, img TEXT NOT NULL DEFAULT '', cat TEXT NOT NULL DEFAULT '', active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS weekly (
  idx INTEGER PRIMARY KEY, day TEXT NOT NULL, item_id TEXT, main TEXT NOT NULL, img TEXT, sides TEXT
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, no TEXT NOT NULL UNIQUE, name TEXT NOT NULL, emp TEXT NOT NULL,
  pickup TEXT NOT NULL, payment TEXT NOT NULL, notes TEXT DEFAULT '', total REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'new', stamp TEXT DEFAULT '', created_at INTEGER NOT NULL,
  table_no INTEGER
);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  item_id TEXT, name TEXT NOT NULL, price REAL NOT NULL, qty INTEGER NOT NULL, img TEXT
);
CREATE TABLE IF NOT EXISTS poll_options (
  item_id TEXT PRIMARY KEY, sort INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS votes (
  item_id TEXT NOT NULL, voter TEXT NOT NULL, created_at INTEGER NOT NULL,
  PRIMARY KEY (item_id, voter)
);
CREATE TABLE IF NOT EXISTS suggestions (
  id TEXT PRIMARY KEY, text TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT DEFAULT '', msg TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, pass_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS images (
  id TEXT PRIMARY KEY, mime TEXT NOT NULL, bytes BLOB NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  sid TEXT PRIMARY KEY, data TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_votes_item ON votes(item_id);
`);

/* ---------- migrations ---------- */
{
  const cols = db.prepare('PRAGMA table_info(categories)').all().map(c => c.name);
  if (!cols.includes('active')) db.exec('ALTER TABLE categories ADD COLUMN active INTEGER NOT NULL DEFAULT 1');
}
{
  /* table booking for the daily orders */
  const cols = db.prepare('PRAGMA table_info(orders)').all().map(c => c.name);
  if (!cols.includes('table_no')) db.exec('ALTER TABLE orders ADD COLUMN table_no INTEGER');
}
{
  /* order type: eaten in the cafeteria (with a table) or a takeaway collection (no table) */
  const cols = db.prepare('PRAGMA table_info(orders)').all().map(c => c.name);
  if (!cols.includes('place')) db.exec("ALTER TABLE orders ADD COLUMN place TEXT NOT NULL DEFAULT 'cafeteria'");
}
{
  const cols = db.prepare('PRAGMA table_info(today_slots)').all().map(c => c.name);
  if (!cols.includes('cat')) db.exec("ALTER TABLE today_slots ADD COLUMN cat TEXT NOT NULL DEFAULT ''");
  if (!cols.includes('active')) db.exec('ALTER TABLE today_slots ADD COLUMN active INTEGER NOT NULL DEFAULT 1');
}
{
  /* four empty «طبق اليوم» slots, filled from the admin panel */
  const insSlot = db.prepare('INSERT OR IGNORE INTO today_slots(idx,title,description,price,img) VALUES(?,?,?,?,?)');
  for (let i = 1; i <= 4; i++) insSlot.run(i, '', '', null, '');
}
{
  /* the old category-based slot switches are no longer used */
  const has = db.prepare("SELECT COUNT(*) c FROM settings WHERE key='todaySlots'").get().c;
  if (!has) db.prepare("INSERT INTO settings(key,value) VALUES('todaySlots',?)")
    .run('{"main":true,"sandwiches":true,"desserts":true,"drinks":true}');
}

/* ---------- helpers ---------- */
const setSetting = (k, v) => db.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(k, String(v));
const getSettings = () => Object.fromEntries(db.prepare('SELECT key,value FROM settings').all().map(r => [r.key, r.value]));

/* ---------- first run ---------- */
function seed() {
  const hasItems = db.prepare('SELECT COUNT(*) c FROM items').get().c > 0;
  if (!hasItems) {
    const insItem = db.prepare('INSERT INTO items(id,name,description,price,cat,img,active,tag,sort) VALUES(?,?,?,?,?,?,?,?,?)');
    SEED_ITEMS.forEach((it, i) => insItem.run(it.id, it.name, it.desc || '', it.price, it.cat, it.img || '', it.active === false ? 0 : 1, it.tag || '', i));
    const insCat = db.prepare('INSERT INTO categories(id,name,icon,sort) VALUES(?,?,?,?)');
    CATS.forEach((c, i) => insCat.run(c.id, c.name, c.icon, i));
    const insWeek = db.prepare('INSERT INTO weekly(idx,day,item_id,main,img,sides) VALUES(?,?,?,?,?,?)');
    SEED_WEEKLY.forEach((d, i) => insWeek.run(i, d.day, d.itemId, d.main, d.img, JSON.stringify(d.sides || [])));
    const t = SEED.today;
    db.prepare('INSERT INTO today(id,item_id,title,description,price,img) VALUES(1,?,?,?,?,?)')
      .run(t.itemId, t.title, t.desc, t.price, t.img);
    const insOpt = db.prepare('INSERT INTO poll_options(item_id,sort) VALUES(?,?)');
    SEED.poll.options.forEach((id, i) => insOpt.run(id, i));
    for (const [k, v] of Object.entries(SEED.settings)) setSetting(k, v);
  }

  const hasAdmin = db.prepare('SELECT COUNT(*) c FROM admins').get().c > 0;
  if (!hasAdmin) {
    const user = process.env.ADMIN_USER || 'admin';
    /* no default password: set ADMIN_PASS, or a random one is made and printed once */
    const generated = !process.env.ADMIN_PASS;
    const pass = process.env.ADMIN_PASS || require('crypto').randomBytes(12).toString('base64url');
    db.prepare('INSERT INTO admins(username,pass_hash) VALUES(?,?)').run(user, bcrypt.hashSync(pass, 10));
    console.log('[db] admin created:', user);
    if (generated) console.log('[db] no ADMIN_PASS was set — a random password was generated and printed once below. Save it now:', pass);
  }
}
seed();

/* ADMIN_PASS, when set, is the source of truth for the admin password:
   every boot makes sure the stored hash matches it, so a redeploy can never
   leave the panel on a password nobody knows. */
if (process.env.ADMIN_PASS) {
  const user = process.env.ADMIN_USER || 'admin';
  const pass = process.env.ADMIN_PASS;
  const row = db.prepare('SELECT * FROM admins WHERE username=?').get(user);
  if (!row) {
    db.prepare('INSERT INTO admins(username,pass_hash) VALUES(?,?)').run(user, bcrypt.hashSync(pass, 10));
    console.log('[db] admin created from ADMIN_PASS:', user);
  } else if (!bcrypt.compareSync(pass, row.pass_hash)) {
    db.prepare('UPDATE admins SET pass_hash=? WHERE id=?').run(bcrypt.hashSync(pass, 10), row.id);
    console.log('[db] admin password synced from ADMIN_PASS:', user);
  }
}

module.exports = { db, getSettings, setSetting, DB_PATH };
