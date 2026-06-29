import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../../config";
import { AuthenticatedRequest } from "../interfaces/request.interface";

export const protect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  let token: string | undefined;

  // Retrieve token from Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Not authorized, token missing" });
    return;
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, config.jwtSecret) as {
      id: string;
      role: "user" | "guardian" | "responder" | "admin";
    };

    // Attach decoded user data to request context
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Not authorized, token invalid" });
  }
};

// Role based access middleware
export const authorize = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `User role (${req.user?.role || "guest"}) is not authorized to access this resource`,
      });
      return;
    }
    next();
  };
};
