# Product Understanding & Content Creation

A deployable Next.js starter website for a premium independent knowledge brand.

## Included
- Next.js 14 App Router + TypeScript + Tailwind CSS
- Responsive Home, Products, Product Detail, Free Resources, About, Knowledge, Article, Contact and FAQ pages
- Product category filters and Knowledge Hub search
- Interactive five-step framework
- FAQ accordion
- Thai / English language toggle for core navigation and homepage copy
- SEO metadata, Open Graph defaults, robots.txt and sitemap
- Explicit pending states for payment, protected downloads, email capture and contact delivery

## Requirements
- Node.js 20 LTS recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Create a GitHub repository and upload this project.
2. Import the repository at https://vercel.com/new.
3. Deploy with the default Next.js settings.
4. Add `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings → Environment Variables.
5. Add your domain in Project Settings → Domains and follow the DNS instructions from your registrar.

## Domain name ideas
These are naming directions, not availability checks:
- productclarity.co
- understandtheproduct.com
- producttolanguage.com
- productinsightlab.com
- claritybeforecontent.com

Check availability and trademark conflicts before purchasing. The long-form brand name can remain the descriptor while a shorter domain is used.

## Before accepting real orders
This project intentionally does NOT pretend to process payments, send contact messages, collect marketing consent, or deliver protected downloads. Before launch as a paid store:
- Connect a payment provider and verify payment server-side using signed webhooks.
- Store orders and grant downloads only after verified payment.
- Use private object storage or expiring signed download URLs.
- Connect a contact endpoint and email delivery provider.
- Connect an email marketing provider; keep marketing consent optional and explicit.
- Publish accurate Privacy Policy, Terms, Refund Policy and business contact details.
- Replace illustrative product details and placeholder prices with verified information.

## Main content files
- `src/data/products.ts`
- `src/data/resources.ts`
- `src/data/articles.ts`
- `src/lib/site.ts`

## Notes
- Product 02 and 03 are marked Coming Soon.
- The first product price is intentionally shown as “Price to be announced”.
- Resource cards are previews only until real files and a secure delivery flow are configured.
