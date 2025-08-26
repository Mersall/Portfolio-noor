# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important Rules

### Task Management Rule
For each prompt that involves implementing features or making changes:
1. Create todo tasks in TODO.md using the TodoWrite tool
2. Work on tasks one by one, marking them as "in_progress" when starting
3. Mark tasks as "completed" once done
4. Clear completed tasks from the todo list once all tasks are finished
5. Always track progress to give visibility to the user

## Project Overview

This is a Next.js 14 portfolio application called "Artfolio Interactive" for visual artists and product designers. It features:
- A public portfolio website with project showcase
- An admin dashboard for content management
- Supabase integration for authentication, database (PostgreSQL), and storage
- Built with TypeScript, React 18, and Tailwind CSS
- Uses shadcn/ui components with Radix UI primitives

## Development Commands

```bash
# Development (runs on port 9002)
npm run dev

# Build production
npm run build

# Run production server
npm start

# Linting
npm run lint

# Type checking
npm run typecheck
```

## Architecture

### Directory Structure
- `src/app/` - Next.js App Router pages and layouts
  - `(portfolio)/` - Public-facing portfolio pages
  - `admin/` - Admin dashboard pages for managing content
  - `login/` - Authentication page
- `src/components/` - Reusable UI components (shadcn/ui based)
- `src/lib/` - Core utilities and business logic
  - `supabase.ts` - Main Supabase client configuration
  - `supabase-browser.ts` - Browser-side Supabase client
  - `supabase-server.ts` - Server-side Supabase client
  - `store/` - Data access layer for database operations
- `src/hooks/` - Custom React hooks
- `src/middleware.ts` - Auth middleware for protecting admin routes

### Key Technologies
- **Frontend**: Next.js 14 with App Router, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: shadcn/ui (Radix UI based)
- **Backend**: Supabase (PostgreSQL, Storage, Authentication)
- **Forms**: React Hook Form with Zod validation
- **3D Graphics**: WebGL with gl-matrix for hero animations

### Backend Integration
- **Database**: Supabase PostgreSQL - projects, messages, settings tables
- **Authentication**: Supabase Auth for admin access
- **Image Storage**: Cloudinary for all images and files
- Row Level Security enabled on all database tables
- Environment variables:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
  - `CLOUDINARY_API_KEY`
  - `CLOUDINARY_API_SECRET`

### Database Schema
- **projects**: slug (PK), title, role, summary, description, cover_image_url, additional_image_urls[], tags[], year, featured
- **messages**: id (UUID), name, email, message, read, created_at
- **settings**: id (PK='site'), hero_headline, about_me_text, social URLs, theme colors

### Important Configuration
- TypeScript and ESLint errors are ignored during builds (see next.config.js)
- Images from placehold.co and images.unsplash.com are allowed
- Dark mode is enabled by default
- Custom fonts: Inter for body text, Space Grotesk for headlines

## Common Tasks

### Working with Projects
- Project CRUD operations: `src/lib/store/projects.client.ts` and `projects.server.ts`
- Project form component: `src/app/admin/projects/_components/project-form.tsx`
- Public project display: `src/app/(portfolio)/projects/[slug]/page.tsx`

### Managing Site Content
- Settings management: `src/lib/store/settings.ts`
- Admin settings page: `src/app/admin/settings/page.tsx`
- Contact form messages: `src/lib/store/messages.ts`

### Image Handling
- Cloudinary is used for all image uploads and transformations
- Multiple images per project are supported
- Automatic image optimization and format conversion
- Image transformations available (thumbnail, cover, full size)
- Cloudinary folders: portfolio/projects/, portfolio/settings/

### Authentication
- Supabase Auth with email/password
- Middleware protects admin routes
- Session-based authentication (no localStorage)

## Supabase Setup
1. Run `supabase-schema.sql` in Supabase SQL editor to create tables and policies
2. Configure environment variables in `.env.local`
3. Create admin user in Supabase Auth dashboard
4. Storage buckets are created automatically by the SQL script