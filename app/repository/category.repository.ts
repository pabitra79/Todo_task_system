import { Category } from "../models/category.model";
import { ICategory } from "../interface/category.interface";

export class CategoryRepository {
  static async create(categoryData: Partial<ICategory>): Promise<ICategory> {
    return await Category.create(categoryData);
  }

  static async findById(categoryId: string): Promise<ICategory | null> {
    return await Category.findById(categoryId);
  }

  static async findByUserId(userId: string): Promise<ICategory[]> {
    return await Category.find({ userId }).sort({ createdAt: -1 });
  }

  static async update(categoryId: string, updateData: Partial<ICategory>): Promise<ICategory | null> {
    return await Category.findByIdAndUpdate(categoryId, updateData, { new: true });
  }

  static async delete(categoryId: string): Promise<ICategory | null> {
    return await Category.findByIdAndDelete(categoryId);
  }

  static async findByNameAndUserId(name: string, userId: string): Promise<ICategory | null> {
    return await Category.findOne({ name, userId });
  }
}