import rateLimit from "express-rate-limit";
import { ApiError } from "../utils/ApiError.js";

// Allow 100 requests per 15 minutes per IP
export const publicLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100,
    standardHeaders: true, 
    legacyHeaders: false,
    handler: (req, res, next) => {
        next(new ApiError(429, "Too many requests, please try again later"));
    }
});

// Allow only 15 requests per 15 minutes per IP
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15, 
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next) => {
        next(new ApiError(429, "Too many attempts, please try again after 15 minutes"));
    }
});