import { Router } from "express";
import { authenticationMiddleware } from "../middleware/auth.middleware";
import { editProfile, getProfile } from "../controllers/profile";

const router = Router();

router.get("/", authenticationMiddleware, getProfile);
router.patch("/", authenticationMiddleware, editProfile);

export default router;
