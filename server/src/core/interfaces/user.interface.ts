import { Document } from "mongoose";

export interface IEmergencyContact {
  name: string;
  phone: string;
  relation?: string;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: "user" | "guardian" | "responder" | "admin";
  emergencyContacts: IEmergencyContact[];
  isActiveSos: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(enteredPassword: string): Promise<boolean>;
}
