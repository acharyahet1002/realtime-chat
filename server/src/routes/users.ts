import { Router } from "express";
import { getUsers } from "../controllers/users";
import { authenticationMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/", authenticationMiddleware, getUsers);

export default router;
