import { Document, ObjectId } from "mongoose";

export interface IReminder extends Document {
  taskId: ObjectId;
  reminderTime: Date;
  repeat: 'none' | 'daily' | 'weekly' | 'monthly';
  type: 'notification' | 'email';
  userId: ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}