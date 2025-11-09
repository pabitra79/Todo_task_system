import { Router } from "express";
import { ReportController } from "../controller/report.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const Reportrouter = Router();

/**
 * @swagger
 * /api/reports/summary:
 *   get:
 *     summary: Get task summary for a period
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month]
 *     responses:
 *       200:
 *         description: Task summary fetched successfully
 */
Reportrouter.get("/summary", authMiddleware, ReportController.getTaskSummary);

/**
 * @swagger
 * /api/reports/statistics:
 *   get:
 *     summary: Get detailed task statistics
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task statistics fetched successfully
 */
Reportrouter.get("/statistics", authMiddleware, ReportController.getTaskStatistics);

/**
 * @swagger
 * /api/reports/send-summary:
 *   post:
 *     summary: Generate and send email summary
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [daily, weekly]
 *     responses:
 *       200:
 *         description: Email summary sent successfully
 */
Reportrouter.post("/send-summary", authMiddleware, ReportController.sendEmailSummary);

export {Reportrouter} ;