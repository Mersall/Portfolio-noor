# Portfolio Project - Production Ready ✅

A modern, fully-featured portfolio website built with Next.js 14, Supabase, and Cloudinary.

## Tech Stack 

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Framer Motion
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **Media**: Cloudinary (Images), Supabase Storage (PDFs)
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel-ready

## Features 

### Public Portfolio
- ✅ Responsive design with dark theme
- ✅ Project showcase with gallery views
- ✅ Interactive project pages with 4 view modes
- ✅ About section with dynamic content
- ✅ Contact form with email integration
- ✅ Social media links
- ✅ PDF resume download
- ✅ View tracking for projects

### Admin Dashboard
- ✅ Secure authentication (Supabase Auth)
- ✅ Full CMS for projects (CRUD operations)
- ✅ Site settings management
- ✅ Dynamic content control (header, sidebar, contact page)
- ✅ Theme customization (colors)
- ✅ Message management system
- ✅ Image upload with progress tracking
- ✅ Drag-and-drop file uploads
- ✅ Dashboard with stats and activity

### Technical Features
- ✅ Server-side rendering (SSR)
- ✅ Optimized image delivery (Cloudinary)
- ✅ Type-safe database queries
- ✅ Row Level Security (RLS)
- ✅ Responsive images with transformations
- ✅ SEO optimized
- ✅ Error boundaries and loading states

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd portfolio-noor
   npm install
   ```

2. **Set up Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Run `supabase-schema.sql` in SQL Editor
   - Run `setup-supabase-storage.sql` for document storage
   - Create admin user in Authentication

3. **Configure Environment**
   ```bash
   cp .env.example .env.local
   ```
   Add your credentials:
   - Supabase URL and keys
   - Cloudinary credentials

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Deployment

### Deploy to Vercel (Recommended)
```bash
npx vercel --prod
```

See `QUICK_DEPLOY.md` for detailed deployment instructions.

## Project Structure

```
src/
├── app/              # Next.js app router pages
│   ├── (portfolio)/  # Public pages
│   ├── admin/        # Admin dashboard
│   └── api/          # API routes
├── components/       # Reusable components
├── lib/             # Utilities and configurations
│   ├── store/       # Data access layer
│   └── supabase/    # Database clients
└── styles/          # Global styles
```

## Environment Variables

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

## Default Credentials

- Admin email: `admin@example.com`
- Admin password: `securePassword123`

⚠️ **Important**: Change these immediately after first login!

## License

This project is private and proprietary.