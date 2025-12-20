import cloudinary from "../config/cloudinary.js"; 
import fs from "fs";

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",

            transformation: [
                { width: 450, height: 350, crop: "fill", gravity: "center" }, 
                { quality: "auto" }, 
                { fetch_format: "auto" } // Converts to WebP automatically 
            ]
        });

        fs.unlinkSync(localFilePath);
        return response;
    } catch (error) {
       // console.error("CLOUDINARY UPLOAD ERROR:", error); 
        fs.unlinkSync(localFilePath); 
        return null;
    }
}

export { uploadOnCloudinary };