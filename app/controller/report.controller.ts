import { Request, Response } from "express";
import { Task } from "../models/task.model";

export class ReportController {
  static async getTaskSummary(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { period = 'today' } = req.query; // today, week, month

      const now = new Date();
      let startDate, endDate;

      switch (period) {
        case 'today':
          startDate = new Date(now);
          startDate.setHours(0, 0, 0, 0);
          endDate = new Date(now);
          endDate.setHours(23, 59, 59, 999);
          break;
        case 'week':
          startDate = new Date(now);
          startDate.setDate(now.getDate() - now.getDay());
          startDate.setHours(0, 0, 0, 0);
          endDate = new Date(startDate);
          endDate.setDate(startDate.getDate() + 7);
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
          endDate.setHours(23, 59, 59, 999);
          break;
        default:
          startDate = new Date(now);
          startDate.setHours(0, 0, 0, 0);
          endDate = new Date(now);
          endDate.setHours(23, 59, 59, 999);
      }

      // Get tasks for the period
      const tasks = await Task.find({
        userId,
        dueDate: { $gte: startDate, $lte: endDate }
      });

      // Calculate summary
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(task => task.status === 'Completed').length;
      const pendingTasks = tasks.filter(task => task.status === 'Pending').length;
      
      // Overdue tasks (pending tasks with due date before now)
      const overdueTasks = tasks.filter(task => 
        task.status === 'Pending' && task.dueDate < now
      ).length;

      // Tasks by priority
      const tasksByPriority = {
        high: tasks.filter(task => task.priority === 'High').length,
        medium: tasks.filter(task => task.priority === 'Medium').length,
        low: tasks.filter(task => task.priority === 'Low').length
      };

      res.json({
        success: true,
        message: "Task summary fetched successfully",
        data: {
          period,
          dateRange: { startDate, endDate },
          summary: {
            totalTasks,
            completedTasks,
            pendingTasks,
            overdueTasks,
            completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0
          },
          byPriority: tasksByPriority
        }
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch task summary",
        error: error.message
      });
    }
  }

  static async getTaskStatistics(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      // Get all user tasks
      const tasks = await Task.find({ userId });

      // Calculate statistics
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(task => task.status === 'Completed').length;
      
      // Average completion time (for completed tasks)
      const completedTasksWithTime = tasks.filter(task => 
        task.status === 'Completed' && task.createdAt && task.updatedAt
      );
      
      const totalCompletionTime = completedTasksWithTime.reduce((sum, task) => {
        const completionTime = task.updatedAt.getTime() - task.createdAt.getTime();
        return sum + completionTime;
      }, 0);
      
      const averageCompletionTime = completedTasksWithTime.length > 0 
        ? totalCompletionTime / completedTasksWithTime.length 
        : 0;

      // Tasks by priority
      const tasksByPriority = {
        high: tasks.filter(task => task.priority === 'High').length,
        medium: tasks.filter(task => task.priority === 'Medium').length,
        low: tasks.filter(task => task.priority === 'Low').length
      };

      // Weekly completion trend (last 4 weeks)
      const fourWeeksAgo = new Date();
      fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);

      const recentTasks = await Task.find({
        userId,
        createdAt: { $gte: fourWeeksAgo }
      });

      const weeklyTrend = [];
      for (let i = 3; i >= 0; i--) {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - (i + 1) * 7);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 7);

        const weekTasks = recentTasks.filter(task => 
          task.createdAt >= weekStart && task.createdAt < weekEnd
        );
        
        const weekCompleted = weekTasks.filter(task => task.status === 'Completed').length;

        weeklyTrend.push({
          week: `Week ${4 - i}`,
          totalTasks: weekTasks.length,
          completedTasks: weekCompleted,
          completionRate: weekTasks.length > 0 ? (weekCompleted / weekTasks.length) * 100 : 0
        });
      }

      res.json({
        success: true,
        message: "Task statistics fetched successfully",
        data: {
          overview: {
            totalTasks,
            completedTasks,
            pendingTasks: totalTasks - completedTasks,
            completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
            averageCompletionTime: Math.round(averageCompletionTime / (1000 * 60 * 60 * 24)) // in days
          },
          byPriority: tasksByPriority,
          weeklyTrend
        }
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch task statistics",
        error: error.message
      });
    }
  }

  static async sendEmailSummary(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { type = 'daily' } = req.body; // daily, weekly

      // For now, just return the summary data
      // In production, you would with your email service
      const summary = type === 'daily' 
        ? await ReportController.generateDailySummary(userId)
        : await ReportController.generateWeeklySummary(userId);

      res.json({
        success: true,
        message: `${type} summary generated successfully`,
        data: summary
      });

    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to generate email summary",
        error: error.message
      });
    }
  }

  private static async generateDailySummary(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasks = await Task.find({
      userId,
      dueDate: { $gte: today, $lt: tomorrow }
    });

    return {
      date: today.toDateString(),
      totalTasks: tasks.length,
      completed: tasks.filter(t => t.status === 'Completed').length,
      pending: tasks.filter(t => t.status === 'Pending').length,
      overdue: tasks.filter(t => t.status === 'Pending' && t.dueDate < new Date()).length
    };
  }

  private static async generateWeeklySummary(userId: string) {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);

    const tasks = await Task.find({
      userId,
      dueDate: { $gte: startOfWeek, $lt: endOfWeek }
    });

    return {
      week: `Week of ${startOfWeek.toDateString()}`,
      totalTasks: tasks.length,
      completed: tasks.filter(t => t.status === 'Completed').length,
      pending: tasks.filter(t => t.status === 'Pending').length,
      completionRate: tasks.length > 0 ? (tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100 : 0
    };
  }
}