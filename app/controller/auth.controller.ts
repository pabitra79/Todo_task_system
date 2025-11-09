import { Request, Response } from "express";
import { User } from "../models/user.model";
import { hashPassword, comparePassword } from "../helper/password.helper";
import { generateToken } from "../helper/jwt.helper";
import { sendEmailVerification } from "../helper/email.helper";
import crypto from "crypto";

  export class AuthController {
    
  static async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User already exists with this email"
        });
      }

      const hashedPassword = await hashPassword(password);
      const verificationToken = crypto.randomBytes(32).toString('hex');
      const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        emailVerificationToken: verificationToken,
        emailVerificationExpires: verificationExpires
      });

      await sendEmailVerification({ email, name }, verificationToken);

      res.status(201).json({
        success: true,
        message: "Registration successful. Please check your email for verification."
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password"
        });
      }

      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password"
        });
      }

      if (!user.isVerified) {
        return res.status(401).json({
          success: false,
          message: "Please verify your email first"
        });
      }

      const token = generateToken({
        userId: user._id.toString(),
        email: user.email
      });

      const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        isVerified: user.isVerified
      };

      res.json({
        success: true,
        message: "Login successful",
        data: {
          user: userResponse,
          token
        }
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  static async verifyEmail(req: Request, res: Response) {
    try {
      const { token, email } = req.query;

      if (!token || !email) {
        return res.status(400).json({
          success: false,
          message: "Token and email are required"
        });
      }

      const user = await User.findOne({
        email,
        emailVerificationToken: token,
        emailVerificationExpires: { $gt: new Date() }
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid or expired verification token"
        });
      }

      user.isVerified = true;
      user.emailVerificationToken = undefined;
      user.emailVerificationExpires = undefined;
      await user.save();

      res.json({
        success: true,
        message: "Email verified successfully. You can now login."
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