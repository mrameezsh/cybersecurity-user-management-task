require('dotenv').config();
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const winston = require('winston');
const { openDb, run, get, initDb } = require('./db');

const app = express();
const db = openDb('secure.db');
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-session-secret-change-me';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'security.log' })
  ]
});

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);

// Security middleware.
app.use(helmet());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(`${__dirname}/public`));
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  }
}));

function authRequired(req, res, next) {
  if (!req.session.token) return res.redirect('/login?msg=Please login first.');

  try {
    req.auth = jwt.verify(req.session.token, JWT_SECRET);
    return next();
  } catch (err) {
    logger.warn({ event: 'invalid_token', reason: err.message });
    req.session.destroy(() => res.redirect('/login?msg=Session expired. Login again.'));
  }
}

app.get('/', (req, res) => {
  res.render('home', {
    mode: 'Secure Mode',
    user: req.session.user,
    message: req.query.msg || ''
  });
});

app.get('/signup', (req, res) => {
  res.render('signup', { mode: 'Secure Mode', message: '' });
});

app.post('/signup', async (req, res) => {
  try {
    const username = validator.trim(req.body.username || '');
    const name = validator.escape(validator.trim(req.body.name || ''));
    const email = validator.normalizeEmail(validator.trim(req.body.email || '')) || '';
    const password = req.body.password || '';

    if (!validator.isAlphanumeric(username) || !validator.isLength(username, { min: 3, max: 30 })) {
      return res.status(400).render('signup', {
        mode: 'Secure Mode',
        message: 'Username must be alphanumeric and 3 to 30 characters long.'
      });
    }

    if (!validator.isLength(name, { min: 2, max: 60 })) {
      return res.status(400).render('signup', {
        mode: 'Secure Mode',
        message: 'Name must be 2 to 60 characters long.'
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).render('signup', {
        mode: 'Secure Mode',
        message: 'Invalid email address.'
      });
    }

    if (!validator.isLength(password, { min: 8, max: 72 })) {
      return res.status(400).render('signup', {
        mode: 'Secure Mode',
        message: 'Password must be 8 to 72 characters long.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await run(
      db,
      'INSERT INTO users (username, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [username, name, email, hashedPassword, 'user']
    );

    logger.info({ event: 'signup_success', username });
    res.redirect('/login?msg=Account created securely. Login now.');
  } catch (err) {
    logger.warn({ event: 'signup_failed', reason: err.message });
    res.status(400).render('signup', {
      mode: 'Secure Mode',
      message: `Signup error: ${err.message}`
    });
  }
});

app.get('/login', (req, res) => {
  res.render('login', {
    mode: 'Secure Mode',
    message: req.query.msg || ''
  });
});

app.post('/login', async (req, res) => {
  try {
    const username = validator.trim(req.body.username || '');
    const password = req.body.password || '';

    const user = await get(db, 'SELECT * FROM users WHERE username = ?', [username]);
    const passwordOk = user ? await bcrypt.compare(password, user.password) : false;

    if (!passwordOk) {
      logger.warn({ event: 'login_failed', username });
      return res.status(401).render('login', {
        mode: 'Secure Mode',
        message: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    req.session.user = { id: user.id, username: user.username, role: user.role };
    req.session.token = token;

    logger.info({ event: 'login_success', username: user.username });
    res.redirect('/profile');
  } catch (err) {
    logger.error({ event: 'login_error', reason: err.message });
    res.status(500).render('login', {
      mode: 'Secure Mode',
      message: 'Login failed due to a server error.'
    });
  }
});

app.get('/profile', authRequired, async (req, res) => {
  const user = await get(db, 'SELECT id, username, name, email, role FROM users WHERE id = ?', [req.auth.id]);
  res.render('profile-secure', { mode: 'Secure Mode', user });
});

app.get('/logout', (req, res) => {
  const username = req.session.user ? req.session.user.username : 'unknown';
  req.session.destroy(() => {
    logger.info({ event: 'logout', username });
    res.redirect('/');
  });
});

initDb(db, 'secure').then(() => {
  app.listen(PORT, () => {
    logger.info({ event: 'app_started', url: `http://localhost:${PORT}` });
    console.log(`Secure app running on http://localhost:${PORT}`);
    console.log('Default admin login: admin / Admin@12345');
  });
});
