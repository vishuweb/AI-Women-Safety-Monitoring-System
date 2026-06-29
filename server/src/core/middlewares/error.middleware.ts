import { Request, Response, NextFunction } from "express";

export interface CustomError extends Error {
  statusCode?: number;
  code?: number;
  errors?: Record<string, string>;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose duplicate key error
  if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate value entered for a unique field";
  }

  // Mongoose validation error
  if (err.name === "ValidationError" && err.errors) {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val: any) => val.message)
      .join(", ");
  }

  // JWT configuration errors
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Unauthorized token, verification failed";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Unauthorized token, token has expired";
  }

  console.error(`[Error Middleware] ${req.method} ${req.url} - Status: ${statusCode} - Error: ${message}`);
  
  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};
