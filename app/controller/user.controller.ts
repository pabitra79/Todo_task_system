import { Request, Response } from "express";
import { User } from "../models/user.model";
import { uploadImageToCloudinary } from "../helper/cloudinary.helper";

export class UserController {
  static async getProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };

      res.json({
        success: true,
        message: "Profile fetched successfully",
        data: userResponse
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  static async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { name, email } = req.body;
      const profilePicture = req.file;

      const updateData: any = {};
      if (name) updateData.name = name;
      if (email) updateData.email = email;

      // Handle profile picture upload
      if (profilePicture) {
        const imageUrl = await uploadImageToCloudinary(profilePicture);
        updateData.profilePicture = imageUrl;
      }

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        updateData,
        { new: true }
      );

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      const userResponse = {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        profilePicture: updatedUser.profilePicture,
        isVerified: updatedUser.isVerified
      };

      res.json({
        success: true,
        message: "Profile updated successfully",
        data: userResponse
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }
}