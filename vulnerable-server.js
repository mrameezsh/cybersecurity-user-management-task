const express = require('express');
const session = require('express-session');
const { openDb, run, get, initDb } = require('./db');

const app = express();
const db = openDb('vulnerable.db');
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);
app.use(express.urlencoded({ extended: false }));
app.use(express.static(`${__dirname}/public`));

// Weak configuration: hardcoded secret, no secure cookie options, no Helmet.
app.use(session({
  secret: 'hardcoded-secret',
  resave: false,
  saveUninitialized: false
}));

app.get('/', (req, res) => {
  res.render('home', {
    mode: 'Vulnerable Mode',
    user: req.session.user,
    message: req.query.msg || ''
  });
});

app.get('/signup', (req, res) => {
  res.render('signup', { mode: 'Vulnerable Mode', message: '' });
});

app.post('/signup', async (req, res) => {
  try {
    const { username, name, email, password } = req.body;

    // Vulnerability: no validation/sanitization and plaintext password storage.
    await run(
      db,
      'INSERT INTO users (username, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [username, name, email, password, 'user']
    );

    res.redirect('/login?msg=Account created. Login now.');
  } catch (err) {
    res.status(400).render('signup', {
      mode: 'Vulnerable Mode',
      message: `Signup error: ${err.message}`
    });
  }
});

app.get('/login', (req, res) => {
  res.render('login', {
    mode: 'Vulnerable Mode',
    message: req.query.msg || ''
  });
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Vulnerability: SQL injection because user input is directly concatenated.
    const sql = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    console.log('VULNERABLE QUERY:', sql);

    const user = await get(db, sql);
    if (!user) {
      return res.status(401).render('login', {
        mode: 'Vulnerable Mode',
        message: 'Invalid credentials'
      });
    }

    req.session.user = { id: user.id, username: user.username, role: user.role };
    res.redirect('/profile');
  } catch (err) {
    res.status(500).render('login', {
      mode: 'Vulnerable Mode',
      message: `Login error: ${err.message}`
    });
  }
});

app.get('/profile', async (req, res) => {
  if (!req.session.user) return res.redirect('/login?msg=Please login first.');

  const user = await get(db, `SELECT * FROM users WHERE id = ${req.session.user.id}`);
  res.render('profile-vulnerable', { mode: 'Vulnerable Mode', user });
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

initDb(db, 'vulnerable').then(() => {
  app.listen(PORT, () => {
    console.log(`Vulnerable app running on http://localhost:${PORT}`);
    console.log('Default admin login: admin / admin123');
  });
});
