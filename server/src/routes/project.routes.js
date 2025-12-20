import { Router } from "express";
import { 
    createProject, 
    getAllProjects,  
} from "../controllers/project.controller.js"; 

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// Public Routes
router.route("/").get(getAllProjects);

// Admin Routes 
router.route("/").post(verifyJWT, upload.single("image"), createProject);

export default router;