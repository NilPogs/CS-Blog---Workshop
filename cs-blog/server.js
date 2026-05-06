require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = 3000;

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({
  secret: 'cs-blog-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

app.set('view engine', 'ejs');

// Auth middleware
const requireAuth = (req, res, next) => {
  if (req.session.adminId) {
    next();
  } else {
    res.redirect('/admin/login');
  }
};

// PUBLIC ROUTES

// Homepage - Display all posts
app.get('/', async (req, res) => {
  try {
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.render('index', { posts: posts || [] });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.render('index', { posts: [] });
  }
});

// Single post view
app.get('/post/:id', async (req, res) => {
  try {
    const { data: post, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;

    res.render('post', { post });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.redirect('/');
  }
});

// ADMIN ROUTES

// Admin login page
app.get('/admin/login', (req, res) => {
  if (req.session.adminId) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin-login', { error: null });
});

// Admin login handler
app.post('/admin/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const { data: admin, error } = await supabase
      .from('admins')
      .select('*')
      .eq('username', username)
      .single();

    if (error || !admin) {
      return res.render('admin-login', { error: 'Invalid credentials' });
    }

    const isValid = await bcrypt.compare(password, admin.password);

    if (isValid) {
      req.session.adminId = admin.id;
      req.session.username = admin.username;
      res.redirect('/admin/dashboard');
    } else {
      res.render('admin-login', { error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.render('admin-login', { error: 'Login failed' });
  }
});

// Admin dashboard
app.get('/admin/dashboard', requireAuth, async (req, res) => {
  try {
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.render('admin-dashboard', { 
      posts: posts || [], 
      username: req.session.username 
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.render('admin-dashboard', { posts: [], username: req.session.username });
  }
});

// Create new post
app.post('/admin/post', requireAuth, async (req, res) => {
  const { title, content, image_url } = req.body;

  try {
    const { error } = await supabase
      .from('posts')
      .insert([{ title, content, image_url }]);

    if (error) throw error;

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error creating post:', error);
    res.redirect('/admin/dashboard');
  }
});

// Update post
app.post('/admin/post/:id/update', requireAuth, async (req, res) => {
  const { title, content, image_url } = req.body;

  try {
    const { error } = await supabase
      .from('posts')
      .update({ title, content, image_url })
      .eq('id', req.params.id);

    if (error) throw error;

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error updating post:', error);
    res.redirect('/admin/dashboard');
  }
});

// Delete post
app.post('/admin/post/:id/delete', requireAuth, async (req, res) => {
  try {
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error deleting post:', error);
    res.redirect('/admin/dashboard');
  }
});

// Logout
app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CS Blog server running on http://localhost:${PORT}`);
});
