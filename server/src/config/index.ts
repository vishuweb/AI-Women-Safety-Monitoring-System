import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, "../../.env") });

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/safety_db",
  jwtSecret: process.env.JWT_SECRET || "fallbacksecretkeyforwomensafety123!",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  aiServiceUrl: process.env.AI_SERVICE_URL || "http://localhost:8000",
};
