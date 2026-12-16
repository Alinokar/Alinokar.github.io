import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { withBase } from '../utils/format';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes', (n) => !n.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${site.name}: notes`,
    description: 'Research notes and technical write-ups.',
    site: context.site!,
    items: notes.map((n) => ({ title: n.data.title, description: n.data.description, pubDate: n.data.date, link: withBase(`/notes/${n.id}/`), categories: n.data.tags })),
  });
}
