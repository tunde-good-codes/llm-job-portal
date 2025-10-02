const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadToCloudinary = async (filePath) => {
  try {
    console.log("Uploading to Cloudinary:", filePath);
    
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "products", // Optional: organize images in folders
      resource_type: "image"
    });
    
    console.log("Cloudinary upload successful:", result.secure_url);
    
    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  } catch (error) {
    console.error("Failed to upload to Cloudinary:", error);
    // Better error message
    throw new Error(`Failed to upload to Cloudinary: ${error.message}`);
  }
};

module.exports = {
  uploadToCloudinary,
};