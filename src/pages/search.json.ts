import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { skills } from '../data/cv';
import { publications } from '../data/publications';
import { withBase } from '../utils/format';

type Entry = { t: string; u: string; k: string; d: string };

export async function GET() {
  const skillText = skills.flatMap((s) => [s.group, ...s.items]).join(' ');
  const pages: Entry[] = [
    ['Home', '/', 'About, overview and contact'],
    ['Research interests', '/research/', 'Robust optimization, data-driven optimization, forecasting'],
    ['Collaboration', '/research/#collaboration', 'Research collaboration'],
    ['Publications', '/publications/', 'Journal and conference papers, BibTeX, DOI'],
    ['Projects', '/projects/', 'Research and technical projects'],
    ['Optimization playground', '/playground/', 'Interactive newsvendor demo: nominal, robust and distributionally robust'],
    ['Notes', '/notes/', 'Research notes and technical write-ups'],
    ['CV', '/cv/', 'Curriculum vitae, printable'],
    ['Education', '/#education', 'Ferdowsi University of Mashhad, B.Sc. Industrial and Systems Engineering'],
    ['Experience', '/#experience', 'Teaching assistant, internship'],
    ['Skills', '/#skills', skillText],
    ['Honors & Awards', '/#awards', 'National olympiad, ranked 2nd'],
    ['Contact', '/#contact', `Email ${site.email}`],
  ].map(([t, u, d]) => ({ t, u: withBase(u), k: 'Page', d }));

  const pubs: Entry[] = publications.map((p) => ({ t: p.title, u: withBase(`/publications/#${p.id}`), k: 'Publication', d: `${p.authors.join(', ')}. ${p.venue}, ${p.year}` }));
  const projects: Entry[] = (await getCollection('projects')).map((e) => ({ t: e.data.title, u: withBase(`/projects/${e.id}/`), k: 'Project', d: `${e.data.summary} ${e.data.tech.join(' ')}` }));
  const notes: Entry[] = (await getCollection('notes', (n) => !n.data.draft)).map((e) => ({ t: e.data.title, u: withBase(`/notes/${e.id}/`), k: 'Note', d: `${e.data.description} ${e.data.tags.join(' ')}` }));

  return new Response(JSON.stringify([...pages, ...pubs, ...projects, ...notes]), { headers: { 'Content-Type': 'application/json' } });
}
