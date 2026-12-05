// Helpers for reading list filters from the query string.

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

// ?page=2&limit=20 -> { page, limit, skip }
export const pagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit, 10) || DEFAULT_LIMIT));
  return { page, limit, skip: (page - 1) * limit };
};

// Every list endpoint answers in this shape.
export const paged = (items, total, { page, limit }) => ({ items, total, page, hasMore: page * limit < total });

// Slices an array that had to be sorted in memory (e.g. by rating).
export const pageOf = (all, pageInfo) => paged(all.slice(pageInfo.skip, pageInfo.skip + pageInfo.limit), all.length, pageInfo);

// ?types=a,b or ?types=a&types=b -> ['a', 'b']
export const list = (value) =>
  (Array.isArray(value) ? value : String(value || '').split(','))
    .map((v) => String(v).trim())
    .filter(Boolean);

export const flag = (value) => value === true || value === 'true' || value === '1';

export const escapeRegex = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Case-insensitive "contains" across several fields, like the app's matchesQuery.
export const textMatch = (q, fields) => {
  const text = String(q || '').trim();
  if (!text) {
    return {};
  }
  const pattern = new RegExp(escapeRegex(text), 'i');
  return { $or: fields.map((field) => ({ [field]: pattern })) };
};

export const toNumber = (value) => (value === undefined || value === null || value === '' ? undefined : Number(value));
