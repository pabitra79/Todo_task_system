import { Document, ObjectId } from "mongoose";

export interface IUser extends Document {
  _id:number,
  name: string;
  email: string;
  password: string;
  profilePicture?: string;
  isVerified: boolean;
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}