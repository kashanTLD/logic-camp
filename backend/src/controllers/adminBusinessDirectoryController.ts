import { Request, Response } from 'express';
import BusinessDirectory from '../models/BusinessDirectory';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request { user?: any }

const safeSort = (sort?: string) => {
  if (!sort) return { created_at: -1 } as any;
  const [field, dir] = sort.split(':');
  const allowed = new Set(['created_at','updated_at','business_name','status','industry','country']);
  if (!allowed.has(field)) return { created_at: -1 } as any;
  return { [field]: (dir === 'asc' ? 1 : -1) } as any;
};

export const listDirectories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';
    const status = req.query.status as string;
    const industry = req.query.industry as string;
    const country = req.query.country as string;
    const agentId = req.query.agent_id as string;
    const sort = safeSort(req.query.sort as string | undefined);

    const filter: any = {};
    if (search) {
      // use text index when search provided
      (filter as any).$text = { $search: search };
    }
    if (status) filter.status = status;
    if (industry) filter.industry = new RegExp(industry, 'i');
    if (country) filter.country = new RegExp(country, 'i');
    if (agentId) filter.agent_id = agentId;

    const [items, total] = await Promise.all([
      BusinessDirectory.find(filter)
        .skip(skip)
        .limit(limit)
        .sort(sort),
      BusinessDirectory.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit) || 1,
        },
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getDirectory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const item = await BusinessDirectory.findById(req.params.id);
    if (!item) {
      res.status(404).json({ success: false, message: 'Business directory entry not found' });
      return;
    }

    await (ActivityLog as any).createLog(req.user?._id, item._id, 'business_directories', 'view');

    res.json({ success: true, data: { item } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createDirectory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { business_name } = req.body;
    if (!business_name) {
      res.status(400).json({ success: false, message: 'business_name is required' });
      return;
    }

    const created = await BusinessDirectory.create({ ...req.body });

    await (ActivityLog as any).createLog(req.user?._id, created._id, 'business_directories', 'create', null, created.toJSON());

    res.status(201).json({ success: true, message: 'Business created', data: { item: created } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateDirectory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const old = await BusinessDirectory.findById(req.params.id);
    if (!old) {
      res.status(404).json({ success: false, message: 'Business not found' });
      return;
    }

    const updated = await BusinessDirectory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    await (ActivityLog as any).createLog(
      req.user?._id,
      updated!._id,
      'business_directories',
      'update',
      old.toJSON(),
      updated!.toJSON()
    );

    res.json({ success: true, message: 'Business updated', data: { item: updated } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteDirectory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const item = await BusinessDirectory.findById(req.params.id);
    if (!item) {
      res.status(404).json({ success: false, message: 'Business not found' });
      return;
    }

    await BusinessDirectory.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user?._id,
      item._id,
      'business_directories',
      'delete',
      item.toJSON(),
      null
    );

    res.json({ success: true, message: 'Business deleted' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
