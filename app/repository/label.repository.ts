import { Label } from "../models/label.model";
import { ILabel } from "../interface/label.interface";

export class LabelRepository {
  static async create(labelData: Partial<ILabel>): Promise<ILabel> {
    return await Label.create(labelData);
  }

  static async findById(labelId: string): Promise<ILabel | null> {
    return await Label.findById(labelId);
  }

  static async findByUserId(userId: string): Promise<ILabel[]> {
    return await Label.find({ userId }).sort({ createdAt: -1 });
  }

  static async update(labelId: string, updateData: Partial<ILabel>): Promise<ILabel | null> {
    return await Label.findByIdAndUpdate(labelId, updateData, { new: true });
  }

  static async delete(labelId: string): Promise<ILabel | null> {
    return await Label.findByIdAndDelete(labelId);
  }

  static async findByNameAndUserId(name: string, userId: string): Promise<ILabel | null> {
    return await Label.findOne({ name, userId });
  }
}