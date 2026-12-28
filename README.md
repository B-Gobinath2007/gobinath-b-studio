# Gobinath B portfolio

[Visit the portfolio ↗](https://gobinath-b-studio.vercel.app/) · [Résumé](https://gobinath-b-studio.vercel.app/resume.pdf)

A React and TypeScript portfolio for exploring my simulations, ML prototypes and web apps. Try the project filters, switch themes, or open the contact form to prepare an email draft.

[![Portfolio landing page](preview.png)](https://gobinath-b-studio.vercel.app/)

## Local development

From the repository root, open a terminal. With Node 24, run `npm ci` on a fresh checkout, then `npm run dev`. Open the printed local URL.

- content.ts holds identity, links, education, gallery, packages and availability. Confirm each project's scope and add personal contributions and demos where available.
- main.tsx renders the page and gallery. Contact.tsx prepares an email draft. Knot.tsx holds the lazy WebGL scene. style.css includes responsive themes.
- public/images/profile.webp and public/resume.pdf are public downloads. Review the existing résumé before publishing.
- npm run lint, npm run build (includes TypeScript), node check.mjs (requires Chrome), npm run preview.

## Vercel

Push this directory to your GitHub repository, excluding ignored files. In Vercel choose Add New → Project, import the repository, select Vite, use the repository root, build with npm run build and publish dist. Deploy, copy the assigned HTTPS origin into VITE_SITE_URL in Project Settings → Environment Variables for Production and redeploy. This generates a canonical URL, absolute preview image and sitemap. No routes or rewrites are needed. Check /resume.pdf, /images/profile.webp, /sitemap.xml and the contact draft on the deployed domain.

No secret or backend is required. Visitors must send drafts manually. For automatic delivery, add a server-side endpoint with input validation, rate limits and provider credentials stored only on the server. Keep draft fallback and show delivery status only after provider confirmation.
