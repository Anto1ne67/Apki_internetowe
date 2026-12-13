import { json } from '@sveltejs/kit';
import { getLink, updateLink, deleteLink } from '#lib/server/links.js';
import { validateLink } from '#lib/server/validate-link.js';

/** @param {string} rawId */
function parseId(rawId) {
  if (!/^\d+$/.test(rawId)) return null;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  return id;
}

export function GET({ params }) {
  const id = parseId(params.id);
  if (!id) {
    return json({ error: 'Niepoprawne ID' }, { status: 400 });
  }

  const link = getLink(id);
  if (!link) {
    return json({ error: 'Nie znaleziono linku' }, { status: 404 });
  }

  return json(link);
}

export async function PUT({ params, request }) {
  const id = parseId(params.id);
  if (!id) {
    return json({ error: 'Niepoprawne ID' }, { status: 400 });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Niepoprawny JSON' }, { status: 400 });
  }

  const error = validateLink(data);
  if (error) {
    return json({ error }, { status: 400 });
  }

  const link = updateLink(id, data.title, data.url);
  if (!link) {
    return json({ error: 'Nie znaleziono linku' }, { status: 404 });
  }

  return json(link);
}

export function DELETE({ params }) {
  const id = parseId(params.id);
  if (!id) {
    return json({ error: 'Niepoprawne ID' }, { status: 400 });
  }

  const deleted = deleteLink(id);
  if (!deleted) {
    return json({ error: 'Nie znaleziono linku' }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}