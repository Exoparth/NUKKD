// Shapes documents the way the app's models expect (app/src/data/models.js):
// `id` instead of `_id`, ids as strings and dates as epoch milliseconds.

const convert = (value) => {
  if (value instanceof Date) {
    return value.getTime();
  }
  if (value && value._bsontype === 'ObjectId') {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(convert);
  }
  if (value && typeof value === 'object' && value.constructor === Object) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, convert(v)]));
  }
  return value;
};

export const toClient = (schema, { hidden = [] } = {}) => {
  const transform = (doc, ret) => {
    const out = { id: String(ret._id) };
    Object.entries(ret).forEach(([key, value]) => {
      if (key !== '_id' && key !== '__v' && !hidden.includes(key)) {
        out[key] = convert(value);
      }
    });
    return out;
  };
  schema.set('toJSON', { transform });
  schema.set('toObject', { transform });
};
