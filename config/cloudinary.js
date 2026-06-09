const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
require('dotenv').config();

// 1. Log into Cloudinary using your hidden .env keys
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// 2. Set up the storage engine
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'Prosperous10_Properties', // This will create a specific folder inside your Cloudinary account
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'] // Only allow safe image files
    }
});

// 3. Create the upload tool
const upload = multer({ storage: storage });

module.exports = upload;