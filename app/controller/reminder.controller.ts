import { Request, Response } from "express";
import { Reminder } from "../models/reminder.model";
import { Task } from "../models/task.model";

export class ReminderController {
  static async setReminder(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { taskId, reminderTime, repeat, type } = req.body;

      // Check if task exists and belongs to user
      const task = await Task.findOne({ _id: taskId, userId });
      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found"
        });
      }

      const reminder = await Reminder.create({
        taskId,
        reminderTime: new Date(reminderTime),
        repeat: repeat || 'none',
        type: type || 'notification',
        userId
      });

      res.status(201).json({
        success: true,
        message: "Reminder set successfully",
        data: reminder
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to set reminder",
        error: error.message
      });
    }
  }

  static async getReminders(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const reminders = await Reminder.find({ userId })
        .populate('taskId', 'title dueDate')
        .sort({ reminderTime: 1 });

      res.json({
        success: true,
        message: "Reminders fetched successfully",
        data: reminders
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch reminders",
        error: error.message
      });
    }
  }

  static async updateReminder(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const reminderId = req.params.id;
      const updateData = req.body;

      if (updateData.reminderTime) {
        updateData.reminderTime = new Date(updateData.reminderTime);
      }

      const reminder = await Reminder.findOneAndUpdate(
        { _id: reminderId, userId },
        updateData,
        { new: true }
      ).populate('taskId', 'title dueDate');

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: "Reminder not found"
        });
      }

      res.json({
        success: true,
        message: "Reminder updated successfully",
        data: reminder
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to update reminder",
        error: error.message
      });
    }
  }

  static async deleteReminder(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const reminderId = req.params.id;

      const reminder = await Reminder.findOneAndDelete({ _id: reminderId, userId });

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: "Reminder not found"
        });
      }

      res.json({
        success: true,
        message: "Reminder deleted successfully"
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to delete reminder",
        error: error.message
      });
    }
  }

  static async getTaskReminders(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const taskId = req.params.taskId;

      const reminders = await Reminder.find({ taskId, userId })
        .sort({ reminderTime: 1 });

      res.json({
        success: true,
        message: "Task reminders fetched successfully",
        data: reminders
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch task reminders",
        error: error.message
      });
    }
  }
}