import { Router } from "express";
import { submitContactForm, getAllContacts } from "../controllers/contact.controller.js";

const router = Router();

router.route("/").post(submitContactForm); // Public submits form
router.route("/").get(getAllContacts);     // Admin views forms

export default router;