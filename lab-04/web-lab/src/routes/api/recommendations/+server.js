import { json } from '@sveltejs/kit';
import { CATALOG_TOKEN } from '$app/env/private';

export async function GET() {
  let response;
  try {
    response = await fetch('http://127.0.0.1:5174/api/recommendations', {
      headers: { Authorization: `Bearer ${CATALOG_TOKEN}` },
      signal: AbortSignal.timeout(2000)
    });
  } catch {
    return json({ error: 'Usługa polecanych linków jest chwilowo niedostępna' }, { status: 503 });
  }

  if (!response.ok) {
    return json({ error: 'Błąd usługi polecanych linków' }, { status: 502 });
  }

  const links = await response.json();
  return json(links);
}