import jwt from "jsonwebtoken";
import { config } from "../../config";
import { User } from "../models/User";
import { IUser } from "../interfaces/user.interface";

export class AuthService {
  /**
   * Register a new user in the database
   */
  public static async registerUser(userData: Partial<IUser>): Promise<IUser> {
    // Scaffold implementation
    const user = new User(userData);
    await user.save();
    return user;
  }

  /**
   * Validate user credentials
   */
  public static async validateCredentials(
    email: string,
    password: string
  ): Promise<IUser | null> {
    // Find user and explicitly select password field
    const user = await User.findOne({ email }).select("+password");
    if (!user || !user.password) {
      return null;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return null;
    }

    return user;
  }

  /**
   * Generate a JWT token for the user session
   */
  public static generateToken(userId: string, role: string): string {
    return jwt.sign({ id: userId, role }, config.jwtSecret, {
      expiresIn: "7d", // Session expires in 7 days
    });
  }
}
