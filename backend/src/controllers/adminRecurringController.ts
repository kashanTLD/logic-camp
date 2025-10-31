import { Request, Response } from 'express';
import mongoose from 'mongoose';
import ProjectRecurring from '../models/ProjectRecurring';

interface AuthRequest extends Request {
  user?: any;
}

export const listRecurrings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';
    const project_id = req.query.project_id as string;
    const customer_id = req.query.customer_id as string;
    const date_from = req.query.date_from as string;
    const date_to = req.query.date_to as string;

    const filter: any = {};

    if (project_id) {
      try { filter.project_id = new mongoose.Types.ObjectId(project_id); } catch { filter.project_id = project_id; }
    }
    if (date_from || date_to) {
      filter.date = {};
      if (date_from) filter.date.$gte = new Date(date_from);
      if (date_to) filter.date.$lte = new Date(date_to);
    }

    const pipeline: any[] = [
      { $match: filter },
      // join project
      { $lookup: { from: 'projects', localField: 'project_id', foreignField: '_id', as: 'project' } },
      { $unwind: { path: '$project', preserveNullAndEmptyArrays: true } },
      // join customer
      { $lookup: { from: 'customers', localField: 'project.customer_id', foreignField: '_id', as: 'customer' } },
      { $unwind: { path: '$customer', preserveNullAndEmptyArrays: true } },
    ];

    // apply customer filter after join
    if (customer_id) {
      try {
        const cid = new mongoose.Types.ObjectId(customer_id);
        pipeline.push({ $match: { 'customer._id': cid } });
      } catch {
        pipeline.push({ $match: { 'customer._id': customer_id } });
      }
    }

    // search on message and project name
    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { message: { $regex: search, $options: 'i' } },
            { 'project.name': { $regex: search, $options: 'i' } }
          ]
        }
      });
    }

    // sort, paginate
    pipeline.push({ $sort: { date: -1, created_at: -1 } });
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: limit });

    const [items, totalAgg] = await Promise.all([
      (ProjectRecurring as any).aggregate(pipeline),
      (ProjectRecurring as any).aggregate([
        { $match: filter },
        { $lookup: { from: 'projects', localField: 'project_id', foreignField: '_id', as: 'project' } },
        { $unwind: { path: '$project', preserveNullAndEmptyArrays: true } },
        ...(customer_id ? [{ $match: { 'project.customer_id': ((): any => { try { return new mongoose.Types.ObjectId(customer_id); } catch { return customer_id; } })() } }] : []),
        ...(search ? [{ $match: { $or: [ { message: { $regex: search, $options: 'i' } }, { 'project.name': { $regex: search, $options: 'i' } } ] } }] : []),
        { $count: 'total' }
      ])
    ]);

    const total = (totalAgg && totalAgg[0] && totalAgg[0].total) || 0;

    const recurrings = items.map((it: any) => ({
      _id: it._id,
      project: it.project ? { _id: it.project._id, name: it.project.name } : null,
      customer: it.customer ? { _id: it.customer._id, name: it.customer.name, company_name: it.customer.company_name } : null,
      date: it.date,
      amount: it.amount,
      message: it.message,
      created_at: it.created_at,
    }));

    res.json({
      success: true,
      data: {
        recurrings,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export default { listRecurrings };
