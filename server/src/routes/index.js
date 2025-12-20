import { Router } from "express";
import projectRouter from "./project.routes.js";
import clientRouter from "./client.routes.js";
import contactRouter from "./contact.routes.js";
import newsletterRouter from "./newsletter.routes.js";
import userRouter from "./user.routes.js";

const router = Router();

router.use("/projects", projectRouter);
router.use("/clients", clientRouter);
router.use("/contacts", contactRouter);
router.use("/newsletter", newsletterRouter);
router.use("/users", userRouter);

// Health Check Route 
router.get("/health", (req, res) => {
    res.status(200).json({ status: "OK", message: "Server is healthy", timestamp: new Date() });
});

export default router;