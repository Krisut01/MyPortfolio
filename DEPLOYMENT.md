# Deploying to Vercel

This guide will help you deploy your portfolio to Vercel.

## Prerequisites

1. A GitHub account (free)
2. A Vercel account (free) - sign up at [vercel.com](https://vercel.com)

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   cd myportfo
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create a new repository on GitHub**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it (e.g., `portfolio` or `christian-quilaton-portfolio`)
   - Don't initialize with README
   - Click "Create repository"

3. **Push your code to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 2: Deploy to Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import your project**:
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure the project**:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (should auto-detect)
   - **Output Directory**: `.next` (should auto-detect)
   - **Install Command**: `npm install` (should auto-detect)

4. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site will be live at `https://your-project-name.vercel.app`

### Step 3: Custom Domain (Optional)

1. In your Vercel project dashboard, go to "Settings" → "Domains"
2. Add your custom domain (e.g., `christianquilaton.com`)
3. Follow the DNS configuration instructions

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
cd myportfo
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? Select your account
- Link to existing project? **No** (for first deployment)
- Project name? Enter a name or press Enter for default
- Directory? Press Enter for `./`
- Override settings? **No**

### Step 4: Production Deployment

For production deployment:

```bash
vercel --prod
```

## Important Notes

1. **Environment Variables**: If you add any environment variables later, add them in Vercel Dashboard → Settings → Environment Variables

2. **Automatic Deployments**: Once connected to GitHub, every push to `main` branch will automatically trigger a new deployment

3. **Build Settings**: Vercel auto-detects Next.js projects, so no special configuration is needed

4. **Image Optimization**: Next.js Image component will work automatically on Vercel

5. **Public Folder**: All files in the `public` folder are automatically served

## Troubleshooting

### Build Fails

1. Check the build logs in Vercel dashboard
2. Make sure all dependencies are in `package.json`
3. Run `npm run build` locally to test

### Images Not Loading

1. Ensure all images are in the `public` folder
2. Use paths starting with `/` (e.g., `/img/portfolio.png`)

### 404 Errors

1. Check that all routes are properly configured
2. Ensure `next.config.js` is correct

## Quick Commands Reference

```bash
# Build locally to test
npm run build

# Start production server locally
npm start

# Deploy to Vercel (first time)
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs
```

## Your Live URL

After deployment, your portfolio will be available at:
- **Default**: `https://your-project-name.vercel.app`
- **Custom Domain**: `https://yourdomain.com` (if configured)

---

**Need Help?** Check Vercel's documentation: [vercel.com/docs](https://vercel.com/docs)

