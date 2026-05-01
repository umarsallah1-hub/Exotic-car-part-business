# Velox Steer / Euro Performance Haus

Exotic car parts e-commerce platform with Cloudflare Pages and Workers integration.

## Project Structure

- **root/** - Main website source files (HTML, CSS, JavaScript)
- **src/** - Source code for modular development
- **cloudflare-worker/** - Cloudflare Worker backend (serverless functions)
- **google-cloud-function/** - Google Cloud Function alternative backend
- **deploy/** - Staging deployment files
- **velox-steer/** - Legacy version archive
- **velox-steer-REVAMPED/** - Latest development version
- **Euro-Performance-Haus-Cloudflare-FULL-SITE/** - Full site bundle for Cloudflare
- **docs/** - Documentation, guides, and project notes
- **images/** - Image assets

## Quick Start

### Development
```bash
cd cloudflare-worker
npm install
npm run dev
```

### Deployment

**To Cloudflare Pages:**
- Upload files from root directory to Cloudflare Pages
- Or use GitHub Actions automation (see CI/CD section)

**To Cloudflare Worker:**
```bash
cd cloudflare-worker
npm run deploy
```

## CI/CD

This project uses GitHub Actions for automated deployment:

- **Deploy to Cloudflare Pages** - Automatic on push to main branch
- **Deploy to Cloudflare Worker** - Automatic on changes to cloudflare-worker/

See `.github/workflows/` for detailed configuration.

## Key Files

- `index.html` - Homepage
- `shop.html` - Product catalog
- `contact.html` - Contact form
- `config.js` - Configuration (API keys, constants)
- `script.js` - Main JavaScript logic
- `styles.css` - Global styles
- `cloudflare-worker/src/index.js` - Worker entry point

## Documentation

See `docs/` folder for:
- Deployment instructions
- Setup guides
- Business documentation
- Supplier information

---

**Last Updated:** April 30, 2026
**Active Version:** velox-steer-REVAMPED
