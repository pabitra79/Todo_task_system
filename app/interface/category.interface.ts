import { Document, ObjectId } from "mongoose";

export interface ICategory extends Document {
  name: string;
  description?: string;
  color: string;
  userId: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}