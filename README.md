# Monica Liu — Personal Website

Personal website for **Monica Liu** built with React, TypeScript, Vite, and Tailwind CSS, automatically deployed to GitHub Pages on every push to `main`.

## Live URL

- **Custom domain:** `https://monicaliu.dev`
- **GitHub Pages fallback:** `https://bustamonica.github.io` (redirects to `monicaliu.dev`)

## Updating Content

All profile copy, experience entries, metrics, projects, and benchmark data live in [`src/data/profile.ts`](src/data/profile.ts).

```bash
npm install
npm run dev      # local development server
npm run build    # type-check + production static build to dist/
```

## Connecting a Custom Domain (e.g. `monicaliu.dev`)

1. Register a domain such as **`monicaliu.dev`** (e.g. via Cloudflare Registrar, Porkbun, or Namecheap).
2. Add DNS records at your registrar pointing to GitHub Pages:
   - `A` records for `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `CNAME` record for `www` → `bustamonica.github.io`
3. In this repo's **Settings → Pages → Custom domain**, enter `monicaliu.dev`, save, and check **Enforce HTTPS**. (You can also commit a `public/CNAME` file containing `monicaliu.dev` so Vite includes it in every build.)
