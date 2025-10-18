
# ZariyahTech - Light Theme React Site (Vite)

This is a minimal, deploy-ready React site (Vite) for **ZariyahTech** with a light theme and the requested logo/branding.
No active contact form is included (static placeholder only).

## How to run locally

1. Install dependencies
   ```bash
   npm install
   ```
2. Start dev server
   ```bash
   npm run dev
   ```
3. Build for production
   ```bash
   npm run build
   ```
4. Preview production build
   ```bash
   npm run preview
   ```

## Deploying

Recommended platforms: **Vercel** or **Netlify**.
- Connect your Git repo (GitHub/GitLab/Bitbucket) to Vercel/Netlify and deploy the project root.
- Set build command: `npm run build` and publish directory: `dist`.

## Pointing GoDaddy domain to Vercel/Netlify

**Vercel**
1. In Vercel dashboard, add your domain under Project Settings -> Domains.
2. Vercel provides DNS records (usually CNAME or A records). In GoDaddy DNS settings, update the records to the values Vercel gives.
3. Wait for propagation (a few minutes to a couple hours).

**Netlify**
1. In Site settings -> Domain management -> Add custom domain.
2. Netlify will provide DNS instructions. Update records in GoDaddy accordingly.

If you'd like, I can provide exact DNS steps for GoDaddy once you choose the host (Vercel or Netlify).

# zariyahtech-site
