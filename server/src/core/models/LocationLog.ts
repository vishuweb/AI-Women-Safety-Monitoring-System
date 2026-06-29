import { Schema, model } from "mongoose";
import { ILocationLog } from "../interfaces/locationLog.interface";

const LocationLogSchema = new Schema<ILocationLog>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User reference is required for location logging"],
    index: true,
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Auto-delete records older than 7 days to manage database size
LocationLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 604800 });

export const LocationLog = model<ILocationLog>("LocationLog", LocationLogSchema);
export default LocationLog;
