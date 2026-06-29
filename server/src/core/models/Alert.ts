import { Schema, model } from "mongoose";
import { IAlert } from "../interfaces/alert.interface";

const AlertSchema = new Schema<IAlert>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required for registering alerts"],
    },
    status: {
      type: String,
      enum: ["active", "resolved", "dismissed"],
      default: "active",
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String },
    },
    threatLevel: {
      type: Number,
      default: 0, // 0 to 5 (derived from AI service calculations)
    },
    aiClassification: {
      type: String,
      default: "undetermined", // screaming, normal, high stress, etc.
    },
    audioUrl: {
      type: String,
    },
    responders: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Alert = model<IAlert>("Alert", AlertSchema);
export default Alert;
