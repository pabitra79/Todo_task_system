import { Request, Response } from "express";
import { Task } from "../models/task.model";

export class TaskController {
  static async createTask(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { title, description, priority, dueDate, category, labels } = req.body;

      const task = await Task.create({
        title,
        description,
        priority: priority || 'Medium',
        dueDate: new Date(dueDate),
        category,
        labels: labels || [],
        userId
      });

      res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: task
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to create task",
        error: error.message
      });
    }
  }

  static async getTasks(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { status, priority, category, dueDate } = req.query;

      const filter: any = { userId };
      
      if (status) filter.status = status;
      if (priority) filter.priority = priority;
      if (category) filter.category = category;

      // Date filtering
      if (dueDate === 'today') {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        filter.dueDate = { $gte: today, $lt: tomorrow };
      }

      const tasks = await Task.find(filter).sort({ order: 1, createdAt: -1 });

      res.json({
        success: true,
        message: "Tasks fetched successfully",
        data: tasks
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch tasks",
        error: error.message
      });
    }
  }

  static async updateTask(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const taskId = req.params.id;
      const updateData = req.body;

      if (updateData.dueDate) {
        updateData.dueDate = new Date(updateData.dueDate);
      }

      const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        updateData,
        { new: true }
      );

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found"
        });
      }

      res.json({
        success: true,
        message: "Task updated successfully",
        data: task
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to update task",
        error: error.message
      });
    }
  }

  static async deleteTask(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const taskId = req.params.id;

      const task = await Task.findOneAndDelete({ _id: taskId, userId });

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found"
        });
      }

      res.json({
        success: true,
        message: "Task deleted successfully"
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to delete task",
        error: error.message
      });
    }
  }

  static async markAsCompleted(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const taskId = req.params.id;

      const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        { status: 'Completed' },
        { new: true }
      );

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found"
        });
      }

      res.json({
        success: true,
        message: "Task marked as completed",
        data: task
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to update task",
        error: error.message
      });
    }
  }

  static async reorderTasks(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { taskId, newOrder } = req.body;

      const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        { order: newOrder },
        { new: true }
      );

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Task not found"
        });
      }

      res.json({
        success: true,
        message: "Task order updated",
        data: task
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to reorder task",
        error: error.message
      });
    }
  }
}