# Deployment (GitHub Pages)

**Live since 6 Dec 2026:** https://widifadhil.github.io/pikirin-website/ (repo `widifadhil/pikirin-website`, public; Pages source = GitHub Actions; commits use the GitHub noreply email). Steps 1–3 below are done; every push to `main` redeploys. No custom domain yet (§4 kept for `pikirin.net`).

## 1. Create the repository
```powershell
cd "D:\Projects\Pikirin Website"
git init -b main
git add .
git commit -m "Pikirin website v1.0"
```
Create an empty repo on GitHub (any name; the examples use `pikirin-website`), then:
```powershell
git remote add origin https://github.com/<you>/pikirin-website.git
git push -u origin main
```
Before pushing, confirm `git status` shows no `.env`, `dist/`, `node_modules/` (all gitignored).

## 2. Turn on Pages
Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow `.github/workflows/deploy.yml` runs on every push to `main` (or manually from the Actions tab).

## 3. URL and base path
The workflow reads two optional **repository variables** (Settings → Secrets and variables → Actions → Variables):

| Variable | When to set | Example |
|---|---|---|
| `SITE_URL` | always for a custom domain | `https://pikirin.net` |
| `BASE_PATH` | only to override | `/` for a custom domain or `<user>.github.io` repo |

If unset, the workflow uses what GitHub Pages reports: `https://<user>.github.io` + `/<repo>`. All internal links go through `u()` in `src/lib/url.ts`, and `scripts/check-links.mjs` verifies them, so both setups work (tested with `/pikirin-website/`: 510 links, 0 broken).

The deploy build sets `PUBLIC_REVIEW_NOTES=false`, so owner-review boxes never reach the public site. Resolve them anyway before relying on the policy (see OAUTH-BRANDING.md).

## 4. Custom domain: `pikirin.net` (owner's choice, 6 Dec 2026)
Not bought yet. On 6 Dec 2026 the .net registry (Verisign RDAP) had no record for it; confirm at the registrar.
1. Buy `pikirin.net` at any registrar. Turn on auto-renew and registrar lock.
2. **Verify the domain on GitHub first** (account or org Settings → Pages → *Add a domain*, TXT record). This stops anyone else's repo from claiming it.
3. DNS at the registrar:
   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `<user>.github.io` |
   Check these against GitHub's "Managing a custom domain" docs on the day you set them.
4. Repo → Settings → Pages → Custom domain `pikirin.net`, then tick **Enforce HTTPS** once the certificate is issued. No `public/CNAME` file is needed: deployments through GitHub Actions ignore it.
5. Repository variables: `SITE_URL=https://pikirin.net`, `BASE_PATH=/`. Re-run the workflow so canonical URLs and the sitemap use the domain.

## 5. Domain ownership for Google
If Google asks you to verify the homepage domain:
- **Search Console (HTML tag):** add the `<meta name="google-site-verification" …>` tag to `src/layouts/Base.astro` `<head>`, or
- **HTML file:** drop the `googleXXXX.html` file into `public/` — it is served at the site root.
On a `github.io` project path you cannot verify the root domain; Google's OAuth branding generally needs a domain you own, so a custom domain is the safer route.

## 6. After each deploy
- Open `/`, `/publisher/`, `/privacy/`, `/terms/` on the live URL.
- `https://<site>/robots.txt` should list the right sitemap URL.
- When EP008 goes live (8 Dec 2026 17:00 WIB), set `status: published` in `src/content/episodes/ep008-manusia-menghilang.md` and push.
