# PlateSight Website

AR and 3D website platform for restaurants and local businesses, built with Next.js, Tailwind CSS, and TypeScript.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run local development:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## SEO Environment Variables

Add these variables in your deployment environment:

```bash
NEXT_PUBLIC_SITE_URL=https://platesight.in
GOOGLE_SITE_VERIFICATION=your_google_verification_token
BING_SITE_VERIFICATION=your_bing_verification_token
```

Optional IndexNow variables:

```bash
INDEXNOW_KEY=your_indexnow_key
INDEXNOW_HOST=platesight.in
INDEXNOW_ENDPOINT=https://api.indexnow.org/indexnow
INDEXNOW_KEY_LOCATION=https://platesight.in/your_indexnow_key.txt
```

## Useful Commands

- Build production bundle:

```bash
npm run build
```

- Submit URLs to IndexNow:

```bash
npm run indexnow -- https://platesight.in/guides
```

## Post-Deploy Indexing Workflow

1. Deploy with `NEXT_PUBLIC_SITE_URL` and verification variables configured.
2. Open `https://platesight.in/robots.txt` and `https://platesight.in/sitemap.xml` to verify output.
3. Submit sitemap in:
   - Google Search Console
   - Bing Webmaster Tools
4. Optionally ping changed URLs through IndexNow.

## Project Highlights

- App Router architecture with static route generation
- Route-level metadata and JSON-LD
- Guide hub and detail pages (`/guides`)
- LLM-readable documentation files (`/llms.txt`, `/llms-full.txt`)
