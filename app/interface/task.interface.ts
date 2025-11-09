import { Document, ObjectId } from "mongoose";

export interface ITask extends Document {
  title: string;
  description?: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: Date;
  status: 'Pending' | 'Completed';
  category?: ObjectId;
  labels: ObjectId[];
  userId: ObjectId;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}