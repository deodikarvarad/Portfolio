# Varad Prasad Deodikar — Portfolio

Personal portfolio built with **React 19, Vite 6 and Tailwind CSS 3**. Dark theme by default with a light-theme toggle, a working contact form (Web3Forms, free) and no custom backend.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:5173
```

Other scripts: `npm run build` (production build to `dist/`), `npm run preview` (serve the build), `npm run lint`.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Yes, for the contact form | Web3Forms access key. Without it the form shows an error and points visitors to the email address. |
| `VITE_SITE_URL` | Recommended | Public site URL without a trailing slash, e.g. `https://varaddeodikar.vercel.app`. Used for the canonical and Open Graph URLs. |

`.env` and `.env.local` are git-ignored; only `.env.example` is committed.

## Contact form setup (Web3Forms)

1. Go to <https://web3forms.com> and enter **deodikarvarad@gmail.com** under "Create your Access Key". No account or payment is needed.
2. Web3Forms emails the access key to that address. Every form submission is delivered there.
3. Put the key in `.env.local` as `VITE_WEB3FORMS_ACCESS_KEY=...` and restart `npm run dev`.
4. Send a test message from the site and check your inbox (and the spam folder the first time).

How it works: [`src/lib/web3forms.js`](src/lib/web3forms.js) posts to the Web3Forms API. The success message appears only after the API returns `success: true`. A hidden `botcheck` honeypot field filters basic spam bots.

About the key: Web3Forms keys are meant to be used in the browser. A key can only send mail to its owner's inbox, so it isn't a secret like a password. It is still kept in an environment variable so you can rotate it without changing code.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, go to **Add New → Project** and import the repository. The framework preset is detected as **Vite** (build `npm run build`, output `dist`).
3. Under **Settings → Environment Variables**, add `VITE_WEB3FORMS_ACCESS_KEY` and `VITE_SITE_URL` for Production (and Preview if wanted).
4. Deploy. Changing an env var requires a redeploy, because Vite inlines the values at build time.

`vercel.json` rewrites unknown paths to the app, which renders the custom 404 page, and sets long-term caching for hashed assets.

## Editing content

All copy lives in [`src/data/portfolioData.js`](src/data/portfolioData.js) and [`src/constants/site.js`](src/constants/site.js).

- **Project links:** fill in `links.github` / `links.live` and the buttons appear automatically.
- **Project screenshots:** add an image under `src/assets/`, import it in `portfolioData.js` and set `image`. It replaces the illustrated preview.
- **Resume:** replace `public/Varad_Deodikar_Resume.pdf`, keeping the same file name.

## Structure

```
src/
  components/   Button, Container, SectionHeading, Reveal, CodeWindow, ProjectPreview,
                ContactForm, SocialLinks, ThemeToggle, ScrollToTop, Icons
  sections/     Hero, About, Skills, Experience, Projects, Education, Contact
  layouts/      Navbar, Footer
  pages/        PortfolioPage, NotFound (404)
  hooks/        useDarkMode, useActiveSection
  lib/          web3forms.js
  data/         portfolioData.js
  constants/    site.js
```
