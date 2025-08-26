# Quick Setup Guide

## 🚨 Current Error
The application is showing: `Could not find the table 'public.settings' in the schema cache`

This means the Supabase database tables haven't been created yet.

## 🔧 Quick Fix Steps

### 1. Open Supabase Dashboard
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project

### 2. Run Database Setup
1. Click on **SQL Editor** in the sidebar
2. Click **New query**
3. Copy ALL contents from `setup-supabase.sql`
4. Paste into the SQL editor
5. Click **Run** (or press Ctrl/Cmd + Enter)

### 3. Add Sample Data (Optional but Recommended)
1. In the same SQL Editor, click **New query**
2. Copy ALL contents from `seed-data.sql`
3. Paste into the SQL editor
4. Click **Run** (or press Ctrl/Cmd + Enter)

This will add:
- 5 professional portfolio projects with images
- 3 sample contact messages
- Updated site settings with professional content

### 4. Verify Setup
You should see:
- Success messages for table creation
- "Sample data inserted successfully!" message
- project_count: 5
- message_count: 3

### 4. Refresh the Application
1. Go back to http://localhost:9002
2. The error should be gone
3. You should see the default portfolio site

## 📝 What the Setup Does
- Creates 3 tables: `projects`, `messages`, `settings`
- Sets up Row Level Security policies
- Inserts default settings to prevent errors
- Enables UUID generation for message IDs

## 🔐 Next Steps
1. Create an admin user in Supabase Authentication
2. Log in at http://localhost:9002/login
3. Access admin panel at http://localhost:9002/admin

## ⚠️ Important Notes
- The SQL script uses `IF NOT EXISTS` so it's safe to run multiple times
- Default settings are inserted with `ON CONFLICT DO NOTHING` to avoid duplicates
- All tables have Row Level Security enabled for safety

## 🐛 Still Having Issues?
1. Check your `.env.local` has correct Supabase credentials
2. Ensure your Supabase project is active (not paused)
3. Try clearing your browser cache
4. Check the browser console for additional errors