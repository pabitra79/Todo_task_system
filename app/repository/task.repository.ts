import { Task } from "../models/task.model";
import { ITask } from "../interface/task.interface";

export class TaskRepository {
  static async create(taskData: Partial<ITask>): Promise<ITask> {
    return await Task.create(taskData);
  }

  static async findById(taskId: string): Promise<ITask | null> {
    return await Task.findById(taskId);
  }

  static async findByUserId(userId: string): Promise<ITask[]> {
    return await Task.find({ userId }).sort({ order: 1, createdAt: -1 });
  }

  static async update(taskId: string, updateData: Partial<ITask>): Promise<ITask | null> {
    return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
  }

  static async delete(taskId: string): Promise<ITask | null> {
    return await Task.findByIdAndDelete(taskId);
  }

  static async updateOrder(taskId: string, order: number): Promise<ITask | null> {
    return await Task.findByIdAndUpdate(taskId, { order }, { new: true });
  }

  static async markAsCompleted(taskId: string): Promise<ITask | null> {
    return await Task.findByIdAndUpdate(
      taskId, 
      { status: 'Completed' }, 
      { new: true }
    );
  }

  static async getTasksWithFilters(userId: string, filters: any): Promise<ITask[]> {
    const matchStage: any = { userId };

    if (filters.status) matchStage.status = filters.status;
    if (filters.category) matchStage.category = filters.category;
    if (filters.priority) matchStage.priority = filters.priority;

    if (filters.dueDate === 'today') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      matchStage.dueDate = { $gte: today, $lt: tomorrow };
    }

    if (filters.dueDate === 'this-week') {
      const today = new Date();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      startOfWeek.setHours(0, 0, 0, 0);
      
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 7);
      
      matchStage.dueDate = { $gte: startOfWeek, $lt: endOfWeek };
    }

    return await Task.aggregate([
      { $match: matchStage },
      { $sort: { order: 1, createdAt: -1 } }
    ]);
  }
}