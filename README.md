# cv-web

A personal CV / portfolio site. Static frontend with a single serverless function that
fetches my public GitHub repositories.

## Stack

- Plain HTML / CSS / JavaScript (no framework, no build step)
- One Vercel serverless function (`api/server.js`)
- Deployed on Vercel

## Project structure

```
.
├── index.html          # page shell
├── styles.css          # styling
├── components/         # client-side views, rendered into #content
│   ├── nav.js          # navigation + routing between sections
│   ├── home.js         # home view
│   ├── about.js        # about view
│   ├── card.js         # projects view: fetches repos + search bar
│   └── repos.json      # fallback projects when the API returns few repos
├── api/
│   └── server.js       # serverless function at /api/server (GitHub proxy)
└── vercel.json         # tells Vercel: static site + /api functions, no build
```

## How it works

- The site is a single page. `nav.js` swaps views into `#content` (Home / About / Projects).
- The **Projects** view calls `/api/server`, which proxies
  `https://api.github.com/users/stefan-37/repos`. Forks are filtered out, and a
  search box filters the loaded repos in the browser (no extra API calls).
- The repos are fetched **once** and cached, so searching is instant.
