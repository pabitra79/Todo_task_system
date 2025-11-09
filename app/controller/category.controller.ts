import { Request, Response } from "express";
import { Category } from "../models/category.model";

export class CategoryController {
  static async createCategory(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { name, description, color } = req.body;

      const category = await Category.create({
        name,
        description,
        color: color || '#007bff',
        userId
      });

      res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to create category",
        error: error.message
      });
    }
  }

  static async getCategories(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const categories = await Category.find({ userId }).sort({ createdAt: -1 });

      res.json({
        success: true,
        message: "Categories fetched successfully",
        data: categories
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch categories",
        error: error.message
      });
    }
  }

  static async updateCategory(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const categoryId = req.params.id;
      const updateData = req.body;

      const category = await Category.findOneAndUpdate(
        { _id: categoryId, userId },
        updateData,
        { new: true }
      );

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found"
        });
      }

      res.json({
        success: true,
        message: "Category updated successfully",
        data: category
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to update category",
        error: error.message
      });
    }
  }

  static async deleteCategory(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const categoryId = req.params.id;

      const category = await Category.findOneAndDelete({ _id: categoryId, userId });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found"
        });
      }

      res.json({
        success: true,
        message: "Category deleted successfully"
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to delete category",
        error: error.message
      });
    }
  }
}