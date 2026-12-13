import { Ajv } from 'ajv';

export const isLink = new Ajv().compile({
  type: 'object',
  required: ['title', 'url'],
  additionalProperties: false,
  properties: {
    title: { type: 'string', minLength: 3, maxLength: 80 },
    url: { type: 'string' }
  }
});

/** @param {any} data */
export function validateLink(data) {
  if (typeof data?.title === 'string') {
    data.title = data.title.trim();
  }

  if (!isLink(data)) {
    return 'Niepoprawne dane linku';
  }

  if (!data.url.startsWith('http://') && !data.url.startsWith('https://')) {
    return 'Adres URL musi zaczynać się od http:// lub https://';
  }

  try {
    new URL(data.url);
  } catch {
    return 'Niepoprawny adres URL';
  }

  return null;
}