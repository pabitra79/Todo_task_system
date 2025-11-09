import { Router } from "express";
import { ReminderController } from "../controller/reminder.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const Reminderrouter = Router();

/**
 * @swagger
 * /api/reminders:
 *   post:
 *     summary: Set a reminder for a task
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskId
 *               - reminderTime
 *             properties:
 *               taskId:
 *                 type: string
 *               reminderTime:
 *                 type: string
 *                 format: date-time
 *               repeat:
 *                 type: string
 *                 enum: [none, daily, weekly, monthly]
 *               type:
 *                 type: string
 *                 enum: [notification, email]
 *     responses:
 *       201:
 *         description: Reminder set successfully
 */
Reminderrouter.post("/", authMiddleware, ReminderController.setReminder);

/**
 * @swagger
 * /api/reminders:
 *   get:
 *     summary: Get all reminders for user
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reminders fetched successfully
 */
Reminderrouter.get("/", authMiddleware, ReminderController.getReminders);

/**
 * @swagger
 * /api/reminders/task/{taskId}:
 *   get:
 *     summary: Get reminders for a specific task
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task reminders fetched successfully
 */
Reminderrouter.get("/task/:taskId", authMiddleware, ReminderController.getTaskReminders);

/**
 * @swagger
 * /api/reminders/{id}:
 *   put:
 *     summary: Update a reminder
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reminderTime:
 *                 type: string
 *                 format: date-time
 *               repeat:
 *                 type: string
 *                 enum: [none, daily, weekly, monthly]
 *               type:
 *                 type: string
 *                 enum: [notification, email]
 *     responses:
 *       200:
 *         description: Reminder updated successfully
 */
Reminderrouter.put("/:id", authMiddleware, ReminderController.updateReminder);

/**
 * @swagger
 * /api/reminders/{id}:
 *   delete:
 *     summary: Delete a reminder
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reminder deleted successfully
 */
Reminderrouter.delete("/:id", authMiddleware, ReminderController.deleteReminder);

export { Reminderrouter};