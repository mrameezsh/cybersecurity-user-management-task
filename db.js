const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');

function openDb(filename) {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  const dbPath = path.join(dataDir, filename);
  return new sqlite3.Database(dbPath);
}

function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function get(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function initDb(db, mode) {
  await run(db, `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user'
    )
  `);

  const admin = await get(db, 'SELECT * FROM users WHERE username = ?', ['admin']);
  if (!admin) {
    if (mode === 'secure') {
      const hashedPassword = await bcrypt.hash('Admin@12345', 10);
      await run(
        db,
        'INSERT INTO users (username, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
        ['admin', 'System Admin', 'admin@example.com', hashedPassword, 'admin']
      );
    } else {
      await run(
        db,
        'INSERT INTO users (username, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
        ['admin', 'System Admin', 'admin@example.com', 'admin123', 'admin']
      );
    }
  }
}

module.exports = { openDb, run, get, all, initDb };
