import { User } from "../models/user.model";
import { IUser } from "../interface/user.interface";

export class UserRepository {
  static async create(userData: Partial<IUser>): Promise<IUser> {
    return await User.create(userData);
  }

  static async findByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email });
  }

  static async findById(userId: string): Promise<IUser | null> {
    return await User.findById(userId);
  }

  static async update(userId: string, updateData: Partial<IUser>): Promise<IUser | null> {
    return await User.findByIdAndUpdate(userId, updateData, { new: true });
  }

  static async updateVerificationStatus(userId: string): Promise<IUser | null> {
    return await User.findByIdAndUpdate(
      userId, 
      { 
        isVerified: true,
        emailVerificationToken: undefined,
        emailVerificationExpires: undefined
      }, 
      { new: true }
    );
  }

  static async setVerificationToken(userId: string, token: string, expires: Date): Promise<IUser | null> {
    return await User.findByIdAndUpdate(
      userId,
      {
        emailVerificationToken: token,
        emailVerificationExpires: expires
      },
      { new: true }
    );
  }
}