import type { Publication } from '../data/publications';

const esc = (s: string) => s.replace(/&/g, '\\&');
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

export function toBibtex(p: Publication): string {
  const authors = p.authors
    .map((a) => {
      const parts = a.split(' ');
      const last = parts.pop();
      return `${last}, ${parts.join(' ')}`;
    })
    .join(' and ');
  const isJournal = p.type === 'Journal article';
  const fields: [string, string][] = [
    ['author', authors],
    ['title', `{${esc(p.title)}}`],
    [isJournal ? 'journal' : 'booktitle', esc(p.venue)],
    ['year', String(p.year)],
    ['month', MONTHS[p.month - 1]],
  ];
  if (p.publisher) fields.push(['publisher', esc(p.publisher)]);
  if (p.doi) fields.push(['doi', p.doi]);
  if (p.url) fields.push(['url', p.url]);
  const body = fields
    .map(([k, v]) => (k === 'month' ? `  ${k} = ${v}` : `  ${k} = {${v}}`))
    .join(',\n');
  return `@${isJournal ? 'article' : 'inproceedings'}{${p.id},\n${body}\n}`;
}
