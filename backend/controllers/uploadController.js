import { storeImage } from '../services/imageService.js';
import { badRequest } from '../utils/httpError.js';

const FOLDERS = ['listings', 'posts', 'shops', 'activities', 'groups', 'profile-pics'];

// @desc    Upload one photo ahead of saving a form; returns its URL.
//          Forms may also send base64 directly in their image fields.
// @route   POST /api/uploads  { image: base64 or data URI, folder }
// @access  Private
export const uploadImage = async (req, res) => {
  const { image, folder = 'posts' } = req.body;
  if (!image) {
    throw badRequest('Choose a photo to upload');
  }
  if (!FOLDERS.includes(folder)) {
    throw badRequest(`folder must be one of ${FOLDERS.join(', ')}`);
  }
  const url = await storeImage(image, folder, `${folder}_${req.user._id}`);
  res.status(201).json({ url });
};
