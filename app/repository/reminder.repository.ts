import { Reminder } from "../models/reminder.model";
import { IReminder } from "../interface/reminder.interface";

export class ReminderRepository {
  static async create(reminderData: Partial<IReminder>): Promise<IReminder> {
    return await Reminder.create(reminderData);
  }

  static async findById(reminderId: string): Promise<IReminder | null> {
    return await Reminder.findById(reminderId);
  }

  static async findByTaskId(taskId: string): Promise<IReminder | null> {
    return await Reminder.findOne({ taskId });
  }

  static async findByUserId(userId: string): Promise<IReminder[]> {
    return await Reminder.find({ userId }).sort({ reminderTime: 1 });
  }

  static async update(reminderId: string, updateData: Partial<IReminder>): Promise<IReminder | null> {
    return await Reminder.findByIdAndUpdate(reminderId, updateData, { new: true });
  }

  static async delete(reminderId: string): Promise<IReminder | null> {
    return await Reminder.findByIdAndDelete(reminderId);
  }

  static async getDueReminders(): Promise<IReminder[]> {
    const now = new Date();
    return await Reminder.find({ 
      reminderTime: { $lte: now }, 
      isActive: true 
    });
  }
}