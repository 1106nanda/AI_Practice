import { Router } from 'express';
import { createLead, getLeads } from '../controllers/lead.controller';
import { validate } from '../middlewares/validate.middleware';
import { createLeadSchema } from '../validations';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /leads:
 *   post:
 *     summary: Create a new lead
 *     tags: [Leads]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               company:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Lead created
 */
router.post('/', validate(createLeadSchema), createLead);

/**
 * @swagger
 * /leads:
 *   get:
 *     summary: Get all leads (Admin only)
 *     tags: [Leads]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of leads
 */
router.get('/', authenticate, requireAdmin, getLeads);

export default router;
