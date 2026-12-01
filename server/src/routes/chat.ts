import { Router } from "express";
import { authenticationMiddleware } from "../middleware/auth.middleware";
import { getChats, getMessages } from "../controllers/chat";

const router = Router();

router.get("/", authenticationMiddleware, getChats);
router.get("/:chatId", authenticationMiddleware, getMessages);

export default router;
