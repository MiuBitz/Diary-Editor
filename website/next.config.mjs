const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const isProd = process.env.NODE_ENV === 'production';

let repo = '';
if (process.env.PAGES_REPO) {
  // Set by scripts/build-docs.mjs when exporting into ../docs for GitHub Pages.
  repo = process.env.PAGES_REPO;
} else if (isGithubActions && isProd && process.env.GITHUB_REPOSITORY) {
  repo = process.env.GITHUB_REPOSITORY.replace(/.*?\//, '');
}

// User or Organization GitHub Pages (e.g. username.github.io) are served at root domain '/'
if (repo.toLowerCase().endsWith('.github.io')) {
  repo = '';
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: repo ? `/${repo}` : undefined,
  assetPrefix: repo ? `/${repo}/` : undefined,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: repo ? `/${repo}` : '',
  },
};

export default nextConfig;
