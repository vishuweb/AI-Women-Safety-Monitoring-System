import { Router } from "express";
import { AlertController } from "../controllers/alert.controller";
import { protect, authorize } from "../middlewares/auth.middleware";

const router = Router();

// Apply auth middleware to protect all safety alert routes
router.use(protect);

// /api/v1/alerts/trigger
router.post("/trigger", AlertController.trigger);

// /api/v1/alerts/resolve/:alertId
router.put("/resolve/:alertId", authorize("responder", "admin"), AlertController.resolve);

// /api/v1/alerts/telemetry
router.post("/telemetry", AlertController.logLocationTelemetry);

// /api/v1/alerts/history/:userId
router.get("/history/:userId", AlertController.trackingHistory);

export default router;
