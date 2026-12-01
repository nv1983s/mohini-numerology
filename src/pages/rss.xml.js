import rss from '@astrojs/rss';
export async function GET(context) {
  const posts = Object.values(import.meta.glob('./blog/*.md', { eager: true }));
  return rss({
    title: 'Mohini Ahuja Numerology', description: 'Numerology articles from New Delhi',
    site: context.site,
    items: posts.map((p) => ({ title: p.frontmatter.title, description: p.frontmatter.description, pubDate: new Date(p.frontmatter.date), link: p.url })),
  });
}
