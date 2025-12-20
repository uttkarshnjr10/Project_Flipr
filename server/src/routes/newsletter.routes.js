import { Router } from "express";
import { subscribeToNewsletter, getAllSubscribers } from "../controllers/newsletter.controller.js";

const router = Router();

router.route("/").post(subscribeToNewsletter);
router.route("/").get(getAllSubscribers);

export default router;