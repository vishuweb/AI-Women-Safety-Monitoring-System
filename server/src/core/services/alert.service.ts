import { Alert } from "../models/Alert";
import { User } from "../models/User";
import { LocationLog } from "../models/LocationLog";
import { IAlert } from "../interfaces/alert.interface";

export class AlertService {
  /**
   * Trigger a new SOS safety alert
   */
  public static async triggerAlert(
    userId: string,
    lat: number,
    lng: number,
    address?: string
  ): Promise<IAlert> {
    // 1. Create the alert document
    const alert = new Alert({
      user: userId,
      status: "active",
      location: { lat, lng, address },
      threatLevel: 0, // Initial status (AI rating can evaluate asynchronously)
    });
    await alert.save();

    // 2. Mark user SOS status active
    await User.findByIdAndUpdate(userId, { isActiveSos: true });

    return alert;
  }

  /**
   * Resolve an active SOS alert
   */
  public static async resolveAlert(alertId: string): Promise<IAlert | null> {
    const alert = await Alert.findByIdAndUpdate(
      alertId,
      { status: "resolved" },
      { new: true }
    );

    if (alert) {
      // Deactivate SOS status on user profile
      await User.findByIdAndUpdate(alert.user, { isActiveSos: false });
    }

    return alert;
  }

  /**
   * Log user location telemetry
   */
  public static async logLocation(userId: string, lat: number, lng: number): Promise<void> {
    const log = new LocationLog({
      user: userId,
      location: { lat, lng },
    });
    await log.save();
  }

  /**
   * Retrieve location traces for emergency dispatch tracking
   */
  public static async getLocationLogs(userId: string): Promise<any[]> {
    return LocationLog.find({ user: userId }).sort({ timestamp: -1 }).limit(100);
  }
}
