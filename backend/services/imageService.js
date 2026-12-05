import { HttpError } from '../utils/httpError.js';
import { uploadFile } from './storageService.js';

// Base64 from the app's image picker, with or without a data: prefix.
const isInlineImage = (value) =>
  typeof value === 'string' && (value.startsWith('data:image/') || value.startsWith('/9j/') || value.length > 500);

// Returns a hosted URL for `value`: inline images are uploaded to ImageKit,
// URLs pass through unchanged, and empty values become null.
export const storeImage = async (value, folder, name) => {
  if (!value) {
    return null;
  }
  if (!isInlineImage(value)) {
    return value;
  }
  try {
    const result = await uploadFile(value, `${name}_${Date.now()}`, folder);
    return result.url;
  } catch (error) {
    throw new HttpError(502, 'Could not upload the photo. Please try again.');
  }
};

export const storeImages = (values = [], folder, name) =>
  Promise.all(values.filter(Boolean).map((value, index) => storeImage(value, folder, `${name}_${index}`)));
