import { Schema, model } from "mongoose";
import { IReminder } from "../interface/reminder.interface";

const reminderSchema = new Schema<IReminder>({
  taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
  reminderTime: { type: Date, required: true },
  repeat: { type: String, enum: ['none', 'daily', 'weekly', 'monthly'], default: 'none' },
  type: { type: String, enum: ['notification', 'email'], default: 'notification' },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export const Reminder = model<IReminder>('Reminder', reminderSchema);