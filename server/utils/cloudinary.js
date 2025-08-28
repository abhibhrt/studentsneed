import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const cloudinaryHandler = async (command, filePath, folder) => {
  try {
    if (command === "add") {
      const result = await cloudinary.uploader.upload(filePath, {
        folder,
        resource_type: "auto",
      });
      return { url: result.secure_url, public_id: result.public_id };
    }

    if (command === "delete") {
      const result = await cloudinary.uploader.destroy(filePath, {
        resource_type: "auto",
      });
      return result;
    }

    throw new Error("Invalid command");
  } catch (error) {
    throw error;
  }
};