# Christ Apostolic Church, First in the Americas: interim website

A single-page website for **cacfirstintheamericas.org** that stands in while
the full new website is built. The old WordPress site was compromised by
malware and taken offline. This project is a clean rebuild and shares no code
with it.

- **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · ESLint
- **Output:** fully static. There is no database, no PHP, no CMS, no forms and
  no third-party scripts.
- **Hosting:** Vercel (or any host that runs Next.js). It has no dependency on
  WordPress, MySQL or IONOS.

## What is on the page

| Section | Content source (original WordPress database) |
| --- | --- |
| Announcement bar, notice card, footer | “Our new website is coming soon.” |
| Hero | Church exterior photo, name, motto (John 10:16) |
| About | Home page and About Us page history text |
| Worship | Home page service times; Good Morning Jesus prayer line |
| Locations | FITA DCC Headquarters, Mountain of Blessing, Mountain of Joy and District Churches pages |
| Give | Give page: Cash App and giving by mail |
| Contact | Contact page; Facebook link from the site-wide footer |

All text lives in **`src/content/church.ts`**. Each block notes the original
page it came from. To change a service time, phone number or address, edit
that file only.

## Local development

Requires Node.js 20.9 or newer.

```bash
npm ci            # install exact locked dependencies
npm run dev       # http://localhost:3000
npm run lint      # ESLint
npm run build     # production build (must pass before deploying)
npm start         # serve the production build locally
```

## Project layout

```
src/
  app/
    layout.tsx            fonts, SEO metadata, viewport
    page.tsx              the one-page site + schema.org JSON-LD
    not-found.tsx         friendly 404 for old WordPress URLs
    robots.ts, sitemap.ts
    icon.png, apple-icon.png, opengraph-image.jpg
    globals.css           brand tokens (colours from the original theme)
  components/             one file per page section
  content/church.ts       all verified church information
  assets/                 validated, re-encoded logo and photos
next.config.ts            security headers + redirects for old WordPress URLs
```

## Brand

Colours come from the original theme settings: tan `#c59e7f`, burgundy
`#5c0015`, cream `#fffdf1` and black. Body text is Lato, the original theme's
typeface. Headings use Cormorant Garamond. The logo is the church's own
“One Fold, One Shepherd” seal and “First in the Americas” wordmark.

## Deploying

### 1. Put the code on GitHub

```bash
cd cacfa-website
git remote add origin git@github.com:<your-org>/cacfa-website.git
git push -u origin main
```

Create the repository on GitHub first, and make it **private** if you prefer.
Only this folder belongs in the repository. **Never** add the old WordPress
download, database backups or server logs. `.gitignore` blocks common
WordPress and database file types as a safety net.

### 2. Import into Vercel

1. Sign in at <https://vercel.com> and choose **Add New… → Project**.
2. Import the GitHub repository. Vercel detects Next.js automatically. Keep
   the defaults: build command `next build`, output handled by Vercel.
3. No environment variables are needed.
4. Click **Deploy**. Check the `*.vercel.app` preview URL.

### 3. Point the domain at Vercel

1. In the Vercel project, go to **Settings → Domains**. Add
   `cacfirstintheamericas.org` and `www.cacfirstintheamericas.org`, and set
   one to redirect to the other.
2. At the domain registrar (currently IONOS), change the DNS records to the
   values Vercel shows. This is usually an `A` record for the apex domain and
   a `CNAME` for `www`.
3. Remove any old DNS records that still point at the WordPress hosting.
4. Vercel issues the HTTPS certificate automatically once DNS propagates.

**Email:** if church email (`@cacfirstintheamericas.org`) is hosted at IONOS,
**do not change the MX, SPF, DKIM or DMARC records.** Only change the
website (`A`/`CNAME`) records, or email will stop working.

### 4. After launch

- In Google Search Console, submit `https://cacfirstintheamericas.org/sitemap.xml`
  and request removal of any spam URLs the malware created.
- Old links such as `/about-us`, `/give` and `/contact` temporarily redirect to
  the matching section (see `next.config.ts`).

## Security notes

- The site is static. It has no login, admin panel, database or user input.
- Strict headers are set for every response: CSP, `X-Frame-Options: DENY`,
  `nosniff`, Referrer-Policy, Permissions-Policy and HSTS.
- Images were extracted from the old site only after malware scanning and
  checks against a pre-infection backup. Each was then decoded and re-encoded,
  so no original file bytes are shipped.
- Dependencies are limited to `next`, `react` and `react-dom` from npm, plus
  official dev tooling. Run `npm audit` before each deploy.
