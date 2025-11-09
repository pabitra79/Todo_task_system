import { Request, Response } from "express";
import { Label } from "../models/label.model";

export class LabelController {
  static async createLabel(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { name, color } = req.body;

      const label = await Label.create({
        name,
        color: color || '#6c757d',
        userId
      });

      res.status(201).json({
        success: true,
        message: "Label created successfully",
        data: label
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to create label",
        error: error.message
      });
    }
  }

  static async getLabels(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const labels = await Label.find({ userId }).sort({ createdAt: -1 });

      res.json({
        success: true,
        message: "Labels fetched successfully",
        data: labels
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch labels",
        error: error.message
      });
    }
  }

  static async updateLabel(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const labelId = req.params.id;
      const updateData = req.body;

      const label = await Label.findOneAndUpdate(
        { _id: labelId, userId },
        updateData,
        { new: true }
      );

      if (!label) {
        return res.status(404).json({
          success: false,
          message: "Label not found"
        });
      }

      res.json({
        success: true,
        message: "Label updated successfully",
        data: label
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to update label",
        error: error.message
      });
    }
  }

  static async deleteLabel(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const labelId = req.params.id;

      const label = await Label.findOneAndDelete({ _id: labelId, userId });

      if (!label) {
        return res.status(404).json({
          success: false,
          message: "Label not found"
        });
      }

      res.json({
        success: true,
        message: "Label deleted successfully"
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to delete label",
        error: error.message
      });
    }
  }
}