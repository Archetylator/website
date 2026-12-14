# website

My personal site, built with Astro. Live at https://syngajewski.com.

## Development

Requires Node 22.

```sh
npm install
npm run dev      # http://localhost:4321
```

Or with Docker: `docker compose up`.

```sh
npm run build    # output in dist/
npm run preview  # serve the build
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).
