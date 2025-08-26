# Quick Deploy to Vercel

## Option 1: One-Command Deploy (Fastest)

```bash
npx vercel --prod
```

Follow the prompts:
1. Set up and deploy? **Y**
2. Which scope? Select your account
3. Link to existing project? **N** (for first time)
4. Project name? **portfolio** (or press enter for default)
5. Directory? **./** (press enter)
6. Override settings? **N**

## Option 2: Use Deploy Script

```bash
./deploy.sh
```

## Option 3: Deploy via GitHub

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial portfolio deployment"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Deploy!

## Environment Variables

Add these in Vercel Dashboard after deployment:

```
NEXT_PUBLIC_SUPABASE_URL=https://nuuisvzpcapfvrpbjvro.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[Your anon key from .env.local]
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=drudfkbcq
CLOUDINARY_API_KEY=858319342298946
CLOUDINARY_API_SECRET=Z8f39hiNGoOtqaIO4rj40ogY29c
```

## Post-Deploy

1. **Add Vercel URL to Supabase**:
   - Go to Supabase Dashboard → Settings → URL Configuration
   - Add `https://[your-project].vercel.app`

2. **Test your site**:
   - Visit the deployment URL
   - Test admin login
   - Upload an image
   - Check all features

## Troubleshooting

If deployment fails:
```bash
# Check build locally
npm run build

# Fix any TypeScript errors
npm run lint -- --fix

# Try again
npx vercel --prod
```