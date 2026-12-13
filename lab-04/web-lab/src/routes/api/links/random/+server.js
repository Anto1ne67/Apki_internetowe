import { json } from '@sveltejs/kit';
import { randomLink } from '#lib/server/links.js';

export function GET() {
  const link = randomLink();
  if (!link) {
    return json({ error: 'Brak linków w bazie' }, { status: 404 });
  }
  return json(link);
}