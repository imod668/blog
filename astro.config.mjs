import { defineConfig } from 'astro/config';

// GitHub Actions provides GITHUB_REPOSITORY=owner/repository.
// Project Pages need /repository as base; owner.github.io sites do not.
const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const userOrOrgSite = owner && repository?.toLowerCase() === `${owner}.github.io`.toLowerCase();
const site = process.env.SITE_URL || (owner ? `https://${owner}.github.io` : undefined);
const base = process.env.BASE_PATH || (repository && !userOrOrgSite ? `/${repository}` : undefined);

export default defineConfig({
  ...(site ? { site } : {}),
  ...(base ? { base } : {}),
  output: 'static',
  build: { format: 'file' },
  trailingSlash: 'never',
});
