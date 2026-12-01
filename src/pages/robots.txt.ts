export const GET = ({ site }: any) =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site.href.endsWith('/') ? site.href : site.href + '/')}\n`);
