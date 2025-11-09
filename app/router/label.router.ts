import { Router } from "express";
import { LabelController } from "../controller/label.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const labelrouter = Router();

/**
 * @swagger
 * /api/labels:
 *   post:
 *     summary: Create a new label
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               color:
 *                 type: string
 *     responses:
 *       201:
 *         description: Label created successfully
 */
labelrouter.post("/", authMiddleware, LabelController.createLabel);

/**
 * @swagger
 * /api/labels:
 *   get:
 *     summary: Get all labels for user
 *     tags: [Labels]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Labels fetched successfully
 */
labelrouter.get("/", authMiddleware, LabelController.getLabels);

/**
 * @swagger
 * /api/labels/{id}:
 *   put:
 *     summary: Update a label
 *     tags: [Labels]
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
 *               name:
 *                 type: string
 *               color:
 *                 type: string
 *     responses:
 *       200:
 *         description: Label updated successfully
 */
labelrouter.put("/:id", authMiddleware, LabelController.updateLabel);

/**
 * @swagger
 * /api/labels/{id}:
 *   delete:
 *     summary: Delete a label
 *     tags: [Labels]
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
 *         description: Label deleted successfully
 */
labelrouter.delete("/:id", authMiddleware, LabelController.deleteLabel);

export {labelrouter};