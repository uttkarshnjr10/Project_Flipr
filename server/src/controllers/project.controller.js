import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Project } from "../models/project.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const createProject = asyncHandler(async (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        throw new ApiError(400, "Name and Description are required");
    }

    // Handle Image
    // req.file comes from Multer middleware
    const imageLocalPath = req.file?.path; 

    if (!imageLocalPath) {
        throw new ApiError(400, "Project Image is required");
    }

    // Upload to Cloudinary
    const image = await uploadOnCloudinary(imageLocalPath);

    if (!image) {
        throw new ApiError(500, "Failed to upload image to Cloudinary");
    }

    // Create DB Entry
    const project = await Project.create({
        name,
        description,
        image: image.url // Store the secure URL
    });

    // Send Response
    return res
           .status(201)
           .json(new ApiResponse(201, project, "Project created successfully")
    );
});


const getAllProjects = asyncHandler(async (req, res) => {
    const projects = await Project.find().sort({ createdAt: -1 }); 

    return res
           .status(200)
           .json( new ApiResponse(200, projects, "Projects fetched successfully")
    );
});

export { createProject, getAllProjects };