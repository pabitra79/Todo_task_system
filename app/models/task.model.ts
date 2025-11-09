import { Schema, model } from "mongoose";
import { ITask } from "../interface/task.interface";

const taskSchema = new Schema<ITask>({
  title: { type: String, required: true },
  description: { type: String },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  category: { type: Schema.Types.ObjectId, ref: 'Category' },
  labels: [{ type: Schema.Types.ObjectId, ref: 'Label' }],
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  order: { type: Number, default: 0 }
}, {
  timestamps: true
});

export const Task = model<ITask>('Task', taskSchema);