import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project';
import ProjectRecurring from '../models/ProjectRecurring';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getProjectRecurrings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id).select('_id');
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
    const skip = (page - 1) * limit;

    const filter: any = { project_id: id };
    const from = req.query.from ? new Date(req.query.from as string) : undefined;
    const to = req.query.to ? new Date(req.query.to as string) : undefined;
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = from;
      if (to) filter.date.$lte = to;
    }

    const [items, total] = await Promise.all([
      ProjectRecurring.find(filter).sort({ date: -1, created_at: -1 }).skip(skip).limit(limit),
      ProjectRecurring.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: {
        recurrings: items,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createProjectRecurring = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { date, amount, message } = req.body || {};

    const project = await Project.findById(id).select('_id');
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    if (!date || amount == null) {
      res.status(400).json({ success: false, message: 'date and amount are required' });
      return;
    }

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      res.status(400).json({ success: false, message: 'Invalid date' });
      return;
    }

    const rec = new ProjectRecurring({ project_id: id, date: parsedDate, amount, message });
    await rec.save();

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'projects',
      'create',
      null,
      rec.toJSON()
    );

    res.status(201).json({ success: true, message: 'Recurring created', data: { recurring: rec } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProjectRecurring = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id, recurringId } = req.params as any;
    const { date, amount, message } = req.body || {};

    const rec = await ProjectRecurring.findById(recurringId);
    if (!rec || String((rec as any).project_id) !== String(id)) {
      res.status(404).json({ success: false, message: 'Recurring not found' });
      return;
    }

    const before = rec.toJSON();

    if (date !== undefined) {
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) {
        res.status(400).json({ success: false, message: 'Invalid date' });
        return;
      }
      (rec as any).date = parsedDate;
    }
    if (amount !== undefined) (rec as any).amount = amount;
    if (message !== undefined) (rec as any).message = message;

    await rec.save();

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'projects',
      'update',
      before,
      rec.toJSON()
    );

    res.json({ success: true, message: 'Recurring updated', data: { recurring: rec } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProjectRecurring = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id, recurringId } = req.params as any;
    const rec = await ProjectRecurring.findById(recurringId);
    if (!rec || String((rec as any).project_id) !== String(id)) {
      res.status(404).json({ success: false, message: 'Recurring not found' });
      return;
    }

    const before = rec.toJSON();
    await ProjectRecurring.deleteOne({ _id: rec._id });

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'projects',
      'delete',
      before,
      null
    );

    res.json({ success: true, message: 'Recurring deleted' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
