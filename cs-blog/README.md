# 🎮 Counter-Strike Blog - Admin Panel

A modern, gaming-themed blog platform for Counter-Strike news and content with a secure admin panel.

## 🚀 Features

- **Public Blog**: Beautiful homepage displaying all posts with gaming aesthetics
- **Individual Post Pages**: Detailed view for each blog post
- **Admin Dashboard**: Secure login and full CRUD operations
- **Modern Design**: Gaming-themed UI with Tailwind CSS
- **Database**: Supabase (PostgreSQL) backend

## 📋 Prerequisites

- Node.js (v18+)
- npm or yarn
- Supabase account (free tier available)

## 🗄️ Supabase Setup

### Step 1: Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign up or log in
3. Click **"New Project"**
4. Fill in:
   - Project Name: `cs-blog` (or your choice)
   - Database Password: (Save this securely)
   - Region: (Choose closest to you)
5. Click **"Create new project"** (takes ~2 minutes)

### Step 2: Create Database Schema

1. In your Supabase dashboard, go to **"SQL Editor"** (left sidebar)
2. Click **"New Query"**
3. Copy and paste this SQL:

```sql
-- Create posts table
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON posts
    FOR SELECT
    TO public
    USING (true);

-- Create policy to allow all operations for authenticated users
CREATE POLICY "Allow all operations for service role" ON posts
    FOR ALL
    TO service_role
    USING (true);
```

4. Click **"Run"** button
5. You should see "Success. No rows returned"

### Step 3: Get Your Credentials

1. In Supabase dashboard, go to **"Settings"** (gear icon) → **"API"**
2. Copy these values:
   - **Project URL** (starts with `https://`)
   - **anon public** key (under "Project API keys")

### Step 4: Configure Environment Variables

1. In the project directory, copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file with your credentials:
   ```env
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_KEY=your-anon-public-key-here
   SESSION_SECRET=change-this-to-random-string
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   PORT=3000
   ```

3. **Important**: Change the `SESSION_SECRET` to a random string
4. **Important**: Change `ADMIN_PASSWORD` to a secure password

## 🛠️ Installation & Running

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
node server.js
```

You should see:
```
✅ Server running on http://localhost:3000
```

## 🎯 Usage

### Public Pages

- **Homepage**: `http://localhost:3000/`
- **Individual Post**: `http://localhost:3000/post/:id`

### Admin Panel

1. **Login**: Go to `http://localhost:3000/admin/login`
2. Use credentials from your `.env` file:
   - Username: `admin` (default)
   - Password: `admin123` (default - change this!)
3. **Dashboard**: Create, edit, and delete posts

## 📁 Project Structure

```
cs-blog/
├── server.js           # Main Express application
├── .env               # Environment configuration (create from .env.example)
├── .env.example       # Example environment file
├── package.json       # Node.js dependencies
├── views/
│   ├── index.ejs      # Homepage template
│   ├── post.ejs       # Single post template
│   ├── admin-login.ejs      # Admin login page
│   └── admin-dashboard.ejs  # Admin dashboard
└── README.md          # This file
```

## 🔒 Security Notes

1. **Change Default Credentials**: Always change the default admin username and password
2. **Session Secret**: Use a strong, random string for SESSION_SECRET
3. **Environment Variables**: Never commit `.env` to version control
4. **Supabase Keys**: The anon key is safe for public use, but keep your service_role key private

## 🐛 Troubleshooting

### "Cannot find module 'express'"
Run: `npm install`

### "Connection to Supabase failed"
- Check your SUPABASE_URL and SUPABASE_KEY in `.env`
- Ensure your Supabase project is active
- Verify the database table was created successfully

### "Invalid credentials" on admin login
- Check ADMIN_USERNAME and ADMIN_PASSWORD in `.env`
- Restart the server after changing `.env`

## 🎨 Customization

### Change Theme Colors
Edit the gradient colors in the EJS templates:
- `views/index.ejs`
- `views/post.ejs`
- `views/admin-login.ejs`
- `views/admin-dashboard.ejs`

### Add More Fields
1. Update the SQL schema in Supabase
2. Modify forms in `admin-dashboard.ejs`
3. Update routes in `server.js`

## 📝 License

MIT License - Feel free to use for any project!

## 🙋 Support

For issues with:
- **Supabase**: Check [Supabase Documentation](https://supabase.com/docs)
- **Node.js/Express**: Check [Express Documentation](https://expressjs.com/)

---

**Made with ❤️ for the CS community**
