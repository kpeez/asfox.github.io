// Search index, built with the site. One entry per thing a visitor might look for:
// k = kind (group heading), t = title, s = subtitle shown under it, x = extra words to match, u = site path.
import { getCollection } from 'astro:content';
import { getNews, getPeople, getPresentations, getPublications, getResources, getThemes } from '../lib/data';

export async function GET() {
  const { current, alumni } = await getPeople();
  const items = [
    ...[...current, ...alumni].map((p) => ({
      k: 'People',
      t: p.data.name,
      s: p.data.status === 'current' ? p.data.role : `Alumni · ${p.data.degree ?? p.data.role}`,
      x: p.data.citation_names.join(' '),
      u: `/people/${p.id}/`,
    })),
    ...(await getThemes()).map((t) => ({ k: 'Research', t: t.data.title, s: t.data.short, x: '', u: `/research/#${t.id}` })),
    ...(await getCollection('pages')).map((p) => ({ k: 'Pages', t: p.data.title, s: p.data.description, x: '', u: `/${p.id}/` })),
    ...(await getNews()).map((n) => ({ k: 'News', t: n.data.title, s: n.data.summary, x: '', u: `/news/${n.id}/` })),
    ...(await getResources()).map((r) => ({ k: 'Resources', t: r.data.title, s: r.data.summary, x: r.data.kind, u: `/resources/${r.id}/` })),
    ...(await getPublications()).map((p) => ({
      k: 'Publications',
      t: p.data.title,
      s: `${p.data.authors.slice(0, 3).join(', ')}${p.data.authors.length > 3 ? ' et al.' : ''} · ${p.data.venue} · ${p.data.year}`,
      x: p.data.authors.join(' '),
      u: `/publications/#${p.id}`,
    })),
    ...(await getPresentations()).map((p) => ({
      k: 'Presentations',
      t: p.data.title,
      s: `${p.data.meeting} · ${p.data.year}`,
      x: p.data.authors.join(' '),
      u: `/presentations/#${p.id}`,
    })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
