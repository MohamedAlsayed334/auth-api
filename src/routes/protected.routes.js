import { Router } from "express";
import {
  getProfile,
  getDashboard,
} from "../controllers/protected.controller.js";
import authenticate from "../middleware/authenticate.js";

const router = Router();

router.use(authenticate);
router.get("/profile", getProfile);
router.get("/dashboard", getDashboard);

export default router;
