# Project Cleanup Audit

## Files to Remove (31 files)

### 1. Test/Development Files (3)
- `src/app/admin/test-cloudinary/` - Test page for Cloudinary
- `tsconfig.tsbuildinfo` - TypeScript build cache
- `lucide-react` - Stray icon file

### 2. Unused UI Components (10)
- `src/components/ui/accordion.tsx`
- `src/components/ui/calendar.tsx`
- `src/components/ui/carousel.tsx`
- `src/components/ui/chart.tsx`
- `src/components/ui/checkbox.tsx`
- `src/components/ui/collapsible.tsx`
- `src/components/ui/menubar.tsx`
- `src/components/ui/popover.tsx`
- `src/components/ui/radio-group.tsx`
- `src/components/ui/slider.tsx`

### 3. Redundant SQL Files (6)
- `seed-data.sql` - Duplicate content
- `seed-data-cloudinary.sql` - Duplicate with Cloudinary URLs
- `create-admin-user.sql` - Included in complete setup
- `add-site-title.sql` - Already applied migration
- `add-view-counter.sql` - Already applied migration
- `add-dynamic-content-fields.sql` - Already applied migration

### 4. Excessive Documentation (13)
- `CLOUDINARY_NOTE.md`
- `CLOUDINARY_TESTING.md`
- `CLOUDINARY_UPLOAD_FIX.md`
- `COMPLETE_SETUP.md`
- `DATABASE_SETUP_STATUS.md`
- `LOGO_CUSTOMIZATION.md`
- `MIGRATION_SUMMARY.md`
- `REMAINING_STEPS.md`
- `SUPABASE_PDF_SOLUTION.md`
- `SUPABASE_SETUP.md`
- `SupaCredentails.md`
- `VERCEL_DEPLOYMENT_GUIDE.md`
- `nextsupabasemigration.md`

### 5. Development Scripts (1)
- `deploy.sh` - Basic deployment script

## Files to Keep

### Essential Documentation
- `README.md` - Project overview
- `TODO.md` - Now cleaned up with production info
- `CLAUDE.md` - Development guidelines
- `QUICK_SETUP.md` - Setup instructions
- `QUICK_DEPLOY.md` - Deployment guide

### Essential SQL Files
- `supabase-schema.sql` - Main database schema
- `setup-supabase-storage.sql` - Storage bucket setup
- `complete-setup.sql` - All-in-one setup script
- `just-add-data.sql` - Sample data for testing
- `reset-and-setup.sql` - Database reset utility

### Configuration Files
- All Next.js, TypeScript, and package files
- `vercel.json` - Deployment configuration
- `.env.example` - Environment template

## Cleanup Impact

- **Files removed**: 31
- **Estimated size reduction**: ~200KB
- **Repository clarity**: Much improved
- **Production readiness**: ✅

## How to Clean Up

Run the cleanup script:
```bash
./cleanup-project.sh
```

Or manually remove files listed above.

## After Cleanup

1. Review changes: `git status`
2. Commit cleanup: `git add -A && git commit -m "Clean up for production"`
3. Push to GitHub: `git push origin main`
4. Deploy to Vercel: `npx vercel --prod`