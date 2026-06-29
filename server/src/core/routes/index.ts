import { Router } from "express";
import authRoutes from "./auth.routes";
import alertRoutes from "./alert.routes";

const router = Router();

// Sub-route registrations
router.use("/auth", authRoutes);
router.use("/alerts", alertRoutes);

export default router;
