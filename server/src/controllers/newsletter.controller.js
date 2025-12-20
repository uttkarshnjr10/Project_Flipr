import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Newsletter } from "../models/newsletter.model.js";

const subscribeToNewsletter = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        throw new ApiError(400, "Email is required");
    }

    // Check if already subscribed
    const existingSubscriber = await Newsletter.findOne({ email });
    if (existingSubscriber) {
        throw new ApiError(409, "Email already subscribed"); // 409 Conflict
    }

    const subscriber = await Newsletter.create({ email });

    return res
           .status(200)
           .json( new ApiResponse(200, subscriber, "Subscribed successfully")
    );
});

const getAllSubscribers = asyncHandler(async (req, res) => {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });

    return res
           .status(200)
           .json( new ApiResponse(200, subscribers, "Subscribers fetched successfully")
    );
});

export { subscribeToNewsletter, getAllSubscribers };