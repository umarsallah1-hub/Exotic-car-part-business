# GitHub Actions CI/CD Setup Guide

## Overview

This project uses GitHub Actions for automated deployment to:
- **Cloudflare Pages** - Main website (index.html and assets)
- **Cloudflare Worker** - Backend API server

## Prerequisites

Before you can use CI/CD, you need:

1. **GitHub Repository** - Push code to GitHub (already done)
2. **Cloudflare Account** - Free tier is sufficient
3. **API Credentials** - Token and Account ID from Cloudflare

## Step 1: Get Cloudflare Credentials

### Get your Account ID:
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Account** (top-right menu)
3. Copy your **Account ID** from the right sidebar

### Create an API Token:
1. Go to **My Profile** → **API Tokens**
2. Click **Create Token**
3. Use "Edit Cloudflare Workers" template or create custom with:
   - **Permissions:**
     - `Cloudflare Pages` - Deploy
     - `Workers` - Admin (Deploy)
   - **Resources:** All Zones (or specific zone if preferred)
4. Copy the token

## Step 2: Add Secrets to GitHub Repository

1. Go to your GitHub repository
2. **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add these secrets:

| Secret Name | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Your Cloudflare API token from Step 1 |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare Account ID from Step 1 |
| `WORKER_URL` | Your Worker URL (e.g., `https://euro-performance-haus-assistant.workers.dev`) |

## Step 3: Configure Cloudflare Worker Secrets

The Worker needs API keys for Anthropic (Claude) and Stripe. Set these up locally first:

```bash
cd cloudflare-worker

# Set Anthropic API Key
npx wrangler secret put ANTHROPIC_API_KEY
# Paste your key from https://console.anthropic.com/account/keys

# Set Stripe Secret Key
npx wrangler secret put STRIPE_SECRET_KEY
# Paste your key from https://dashboard.stripe.com/apikeys

# Deploy manually once to verify
npm run deploy
```

These secrets are stored in Cloudflare and will be used automatically during CI/CD deployments.

## Step 4: Deploy!

### automatic Deployments:
- **Push to `main` branch** → Automatic deployment to both Pages and Worker
- **Changes to HTML/CSS/JS** → Pages deployment triggered
- **Changes to `cloudflare-worker/` folder** → Worker deployment triggered

### Manual Deployment:
Go to **GitHub** → **Actions** tab → Select workflow → **Run workflow**

## Workflows Explained

### 1. **deploy-pages.yml** - Cloudflare Pages
- Triggered on push to main or manual trigger
- Watches: HTML, CSS, JS, and images
- Deploys website to `https://YOUR-PROJECT-NAME.pages.dev`

### 2. **deploy-worker.yml** - Cloudflare Worker
- Triggered when `cloudflare-worker/` changes
- Installs dependencies and runs `wrangler deploy`
- Updates Worker at `https://euro-performance-haus-assistant.workers.dev`

### 3. **quality.yml** - Code Quality Checks
- Runs on every push and PR
- Checks JavaScript syntax
- Validates configuration files
- Helps catch errors before deployment

## Troubleshooting

### ❓ Workflow shows "failed"
1. Click on failed workflow in **Actions** tab
2. Expand job steps to see error messages
3. Check if secrets are set correctly

### ❓ "Authentication failed" error
- Verify `CLOUDFLARE_API_TOKEN` is correct and hasn't expired
- Verify `CLOUDFLARE_ACCOUNT_ID` is correct

### ❓ Worker deployment fails
- Check if `ANTHROPIC_API_KEY` and `STRIPE_SECRET_KEY` are set:
  ```bash
  cd cloudflare-worker
  npx wrangler secret list
  ```
- If missing, run `npx wrangler secret put ANTHROPIC_API_KEY` again

### ❓ Pages deployment fails
- Ensure files exist in root directory
- Check for syntax errors in HTML/CSS/JS

## API Keys Needed

### Anthropic (Claude AI)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. **API Keys** section
3. Create key for Worker
4. Set via: `npx wrangler secret put ANTHROPIC_API_KEY`

### Stripe (Payments)
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Copy **Secret Key** (starts with `sk_`)
3. Set via: `npx wrangler secret put STRIPE_SECRET_KEY`

### Cloudflare (Deployment)
Already configured in Step 2 above.

## Monitoring Deployments

1. Go to **GitHub** → **Actions**
2. Click on workflow run to see details
3. Each job shows:
   - Status (success/failed)
   - Time taken
   - Detailed logs

## Next Steps

- [ ] Test a manual workflow run from Actions tab
- [ ] Make a small code change and push to verify automatic deployment
- [ ] Monitor **Pages** and **Worker** URLs to confirm they're live
- [ ] Set up branch protection rules:
  - Require status checks to pass before merging PRs
  - Require reviews before deployment

---

**Questions?** Check `.github/workflows/` for workflow files or contact your repo admin.
