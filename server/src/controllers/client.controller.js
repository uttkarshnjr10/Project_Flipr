import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Client } from "../models/client.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const createClient = asyncHandler(async (req, res) => {
    const { name, designation, description } = req.body;

    if (!name || !designation || !description) {
        throw new ApiError(400, "All fields (name, designation, description) are required");
    }

    const imageLocalPath = req.file?.path;
    
    if (!imageLocalPath) {
        throw new ApiError(400, "Client Image is required");
    }

    const image = await uploadOnCloudinary(imageLocalPath);

    if (!image) {
        throw new ApiError(500, "Failed to upload image");
    }

    const client = await Client.create({
        name,
        designation,
        description,
        image: image.url
    });

    return res
           .status(201)
           .json(new ApiResponse(201, client, "Client added successfully")
    );
});

const getAllClients = asyncHandler(async (req, res) => {
    const clients = await Client.find().sort({ createdAt: -1 });
    return res
           .status(200)
           .json(new ApiResponse(200, clients, "Clients fetched successfully")
    );
});

export { createClient, getAllClients };