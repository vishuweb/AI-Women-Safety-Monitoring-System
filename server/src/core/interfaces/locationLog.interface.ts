import { Document, Schema } from "mongoose";

export interface ILocationLog extends Document {
  user: Schema.Types.ObjectId;
  location: {
    lat: number;
    lng: number;
  };
  timestamp: Date;
}
