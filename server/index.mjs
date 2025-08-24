// imports
import express from 'express';
import session from 'express-session';

// init express
const app = new express();
const port = 3001;

// middlewares
app.use(express.json());
app.use(
  session({
    secret: 'thisIsASecret',
    resave: false,
    saveUninitialized: false,
  })
);

// very small in-memory user store
const users = [{ id: 1, username: 'admin', password: 'password' }];

// login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  req.session.user = { id: user.id, username: user.username };
  return res.json(req.session.user);
});

// logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({});
  });
});

// session information endpoint
app.get('/api/session', (req, res) => {
  if (req.session.user) {
    return res.json(req.session.user);
  }
  return res.status(401).json({ error: 'Not authenticated' });
});

// activate the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
