import { Schema, model } from "mongoose";
import { ICategory } from "../interface/category.interface";

const categorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  description: { type: String },
  color: { type: String, default: '#007bff' },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true
});

export const Category = model<ICategory>('Category', categorySchema);