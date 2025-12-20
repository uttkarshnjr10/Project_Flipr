import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Contact } from "../models/contact.model.js";

const submitContactForm = asyncHandler(async (req, res) => {
    const { fullName, email, mobileNumber, city } = req.body;

    if ([fullName, email, mobileNumber, city].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "All fields are required");
    }

    const contact = await Contact.create({
        fullName,
        email,
        mobileNumber,
        city
    });

    return res.status(201).json(
        new ApiResponse(201, contact, "Contact form submitted successfully")
    );
});

const getAllContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json(
        new ApiResponse(200, contacts, "Contact submissions fetched successfully")
    );
});

export { submitContactForm, getAllContacts };