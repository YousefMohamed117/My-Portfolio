# Nuxt 3 Minimal Starter

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

## Netlify Deployment

This project is configured for Netlify with:

- Build command: `npm run build`
- Publish directory: `.output/public`

When deployed on Netlify, the app uses `/` as its base URL automatically. For local GitHub Pages-style builds, set `NUXT_APP_BASE_URL=/portfolio/` before running the build.

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
