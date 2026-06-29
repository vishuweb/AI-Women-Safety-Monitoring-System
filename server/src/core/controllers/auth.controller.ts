import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
  /**
   * Handle user signup
   */
  public static register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { name, email, password, role, emergencyContacts } = req.body;

      const user = await AuthService.registerUser({
        name,
        email,
        password,
        role,
        emergencyContacts,
      });

      const token = AuthService.generateToken(user.id, user.role);

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Handle user login
   */
  public static login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ success: false, message: "Email and password are required" });
        return;
      }

      const user = await AuthService.validateCredentials(email, password);

      if (!user) {
        res.status(401).json({ success: false, message: "Invalid credentials" });
        return;
      }

      const token = AuthService.generateToken(user.id, user.role);

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}
