import { Router } from "express";
import { 
    createClient, 
    getAllClients 
} from "../controllers/client.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.route("/").get(getAllClients);
router.route("/").post(upload.single("image"), createClient);

export default router;