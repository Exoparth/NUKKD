import ImageKit from '@imagekit/nodejs';

// Replace placeholders or add them to your backend .env file
const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'private_no6HIDMr/ZUliFGm8sT85hXC7o8=',
});

/**
 * Uploads a base64 string or file buffer to ImageKit
 * @param {string|Buffer} file - Base64 string or file buffer
 * @param {string} fileName - Destination file name
 * @param {string} folder - Folder under /nukkd (profile-pics, listings, posts, shops, activities, groups)
 * @returns {Promise<object>} ImageKit upload response
 */
export const uploadFile = async (file, fileName = 'image_' + Date.now(), folder = 'profile-pics') => {
  try {
    const result = await imagekit.files.upload({
      file, // can be a base64 string, url, or file buffer
      fileName,
      folder: `/nukkd/${folder}`,
    });
    return result;
  } catch (error) {
    console.error('ImageKit upload error:', error);
    throw error;
  }
};
