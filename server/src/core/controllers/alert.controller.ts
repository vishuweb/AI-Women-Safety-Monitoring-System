import { Response, NextFunction } from "express";
import { AlertService } from "../services/alert.service";
import { AuthenticatedRequest } from "../interfaces/request.interface";

export class AlertController {
  /**
   * Trigger a new active SOS alert
   */
  public static trigger = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { lat, lng, address } = req.body;

      if (!userId) {
        res.status(401).json({ success: false, message: "User not authenticated" });
        return;
      }

      if (lat === undefined || lng === undefined) {
        res.status(400).json({ success: false, message: "Latitude and Longitude are required" });
        return;
      }

      const alert = await AlertService.triggerAlert(userId, lat, lng, address);

      res.status(201).json({
        success: true,
        message: "SOS Emergency Alert activated",
        alert,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Resolve an active alert
   */
  public static resolve = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const alertId = req.params.alertId as string;

      const alert = await AlertService.resolveAlert(alertId);

      if (!alert) {
        res.status(404).json({ success: false, message: "Alert not found" });
        return;
      }

      res.status(200).json({
        success: true,
        message: "SOS Alert marked resolved",
        alert,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Log user location telemetry update
   */
  public static logLocationTelemetry = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { lat, lng } = req.body;

      if (!userId) {
        res.status(401).json({ success: false, message: "User not authenticated" });
        return;
      }

      if (lat === undefined || lng === undefined) {
        res.status(400).json({ success: false, message: "Latitude and Longitude are required" });
        return;
      }

      await AlertService.logLocation(userId, lat, lng);

      res.status(200).json({
        success: true,
        message: "Location telemetry logged successfully",
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get location logs for safety tracking history
   */
  public static trackingHistory = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userId = req.params.userId as string;

      const logs = await AlertService.getLocationLogs(userId);

      res.status(200).json({
        success: true,
        logs,
      });
    } catch (error) {
      next(error);
    }
  };
}
