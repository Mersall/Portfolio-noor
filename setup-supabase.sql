-- Run this file in your Supabase SQL editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  role TEXT NOT NULL,
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_image_url TEXT,
  additional_image_urls TEXT[],
  tags TEXT[],
  year INTEGER NOT NULL,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Settings table
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'site',
  hero_headline TEXT,
  about_me_text TEXT,
  linkedin_url TEXT,
  instagram_url TEXT,
  behance_url TEXT,
  email TEXT,
  about_me_image_url TEXT,
  resume_url TEXT,
  color_primary TEXT,
  color_background TEXT,
  color_accent TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Projects policies
CREATE POLICY "Public can view projects" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage projects" ON projects
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Messages policies
CREATE POLICY "Public can submit messages" ON messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view messages" ON messages
  FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update/delete messages" ON messages
  FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete messages" ON messages
  FOR DELETE USING (auth.uid() IS NOT NULL);

-- Settings policies
CREATE POLICY "Public can view settings" ON settings
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage settings" ON settings
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Insert default settings to prevent errors
INSERT INTO settings (
  id,
  hero_headline,
  about_me_text,
  linkedin_url,
  instagram_url,
  behance_url,
  email,
  color_primary,
  color_background,
  color_accent
) VALUES (
  'site',
  'Welcome to My Portfolio',
  'I am a creative professional passionate about design and innovation.',
  'https://linkedin.com',
  'https://instagram.com',
  'https://behance.net',
  'hello@example.com',
  '#000000',
  '#ffffff',
  '#0070f3'
) ON CONFLICT (id) DO NOTHING;

-- Storage buckets are not needed - using Cloudinary for image storage
-- All image URLs will be stored as text in the database tables