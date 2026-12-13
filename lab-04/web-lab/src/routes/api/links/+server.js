import { json } from '@sveltejs/kit';
import { listLinks, addLink } from '#lib/server/links.js';
import { isLink } from '#lib/server/validate-link.js';

export function GET() {
  return json(listLinks());
}

export async function POST({ request }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Niepoprawny JSON' }, { status: 400 });
  }

  if (typeof data?.title === 'string') {
    data.title = data.title.trim();
  }

  if (!isLink(data)) {
    return json({ error: 'Niepoprawne dane linku' }, { status: 400 });
  }

  if (!data.url.startsWith('http://') && !data.url.startsWith('https://')) {
    return json({ error: 'Adres URL musi zaczynać się od http:// lub https://' }, { status: 400 });
  }

  try {
    new URL(data.url);
  } catch {
    return json({ error: 'Niepoprawny adres URL' }, { status: 400 });
  }

  const link = addLink(data.title, data.url);
  return json(link, { status: 201 });
}


