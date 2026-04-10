# GitHub Pages Deployment Guide

## Setup Complete ✅

Your BhusGol project is now configured for automatic deployment to GitHub Pages.

### Files Created:
- ✅ `vite.config.ts` - Configured with GitHub Pages base path: `/BhusGol/`
- ✅ `package.json` - All dependencies included
- ✅ `.github/workflows/deploy.yml` - Auto-deployment workflow
- ✅ `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`

## How It Works

### Local Development
```bash
npm install
npm run dev
```
Visit: http://localhost:3000/

### Build for Production
```bash
npm run build
```
Creates optimized build in `/dist/` folder

### Automatic GitHub Pages Deployment

**Every push to `main` branch automatically:**
1. ✅ Installs dependencies
2. ✅ Builds the project (`npm run build`)
3. ✅ Deploys to GitHub Pages
4. ✅ Available at: `https://username.github.io/BhusGol/`

### GitHub Pages Repository Settings

**One-time setup required:**
1. Go to your repository → **Settings**
2. Navigate to **Pages** (left sidebar)
3. Under "Build and deployment":
   - Source: Select **"GitHub Actions"**
   - (The workflow will handle everything)
4. Save

## Test-Driven Development Workflow

```
┌─────────────────────────────────────┐
│ 1. Create/Update Game Feature       │
├─────────────────────────────────────┤
│ 2. Test locally: npm run dev        │
├─────────────────────────────────────┤
│ 3. Build & verify: npm run build    │
├─────────────────────────────────────┤
│ 4. Commit & push to main            │
├─────────────────────────────────────┤
│ 5. GitHub Actions auto-builds       │
├─────────────────────────────────────┤
│ 6. Live @ github.io/BhusGol         │
│    (test on any device!)            │
└─────────────────────────────────────┘
```

## Deployment Status

Check deploy status: Repository → **Actions** tab
- Green ✅ = Successfully deployed
- Red ❌ = Build failed (check logs)

## SVG Assets Path

All SVG files in `/public/svgs/` are automatically included when deployed.
- They're served at: `/BhusGol/svgs/[filename].svg`
- `states.json` already uses correct paths

## Environment

- Source deployed from: **main** branch
- Deployment URL pattern: `https://[owner].github.io/BhusGol/`
- Branch deletions won't affect live site
- Force push OK (doesn't break deployment)

---

**Ready for Phase 1b: Game Logic! 🚀**
