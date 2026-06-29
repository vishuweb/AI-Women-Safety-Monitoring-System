import express, { Express, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import apiRoutes from "./core/routes";
import { errorHandler } from "./core/middlewares/error.middleware";
import { config } from "./config";

const app: Express = express();

// Standard Security Headers
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);

// Logging HTTP Requests
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "up",
    timestamp: new Date(),
    service: "safety-monitoring-server",
  });
});

// Load main API Version 1 routes
app.use("/api/v1", apiRoutes);

// Fallback Route for non-existent resources
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Requested endpoint resource not found",
  });
});

// Central Error Interceptor Middleware
app.use(errorHandler);

export default app;
