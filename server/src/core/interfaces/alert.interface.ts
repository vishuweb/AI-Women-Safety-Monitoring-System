import { Document, Schema } from "mongoose";

export interface IAlert extends Document {
  user: Schema.Types.ObjectId;
  status: "active" | "resolved" | "dismissed";
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  threatLevel: number;
  aiClassification?: string;
  audioUrl?: string;
  responders: Schema.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}
