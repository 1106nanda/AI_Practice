import { Request, Response } from 'express';
import prisma from '../prisma';

export const createLead = async (req: Request, res: Response) => {
  try {
    const { name, email, company, message } = req.body;
    const lead = await prisma.lead.create({
      data: { name, email, company, message }
    });
    res.status(201).json({ success: true, message: 'Lead created successfully', data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const getLeads = async (req: Request, res: Response) => {
  try {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
