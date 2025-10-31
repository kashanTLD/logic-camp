import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Upsell from '../models/Upsell';

interface AuthRequest extends Request {
  user?: any;
}

export const listUpsells = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';
    const payment_status = req.query.payment_status as string;
    const project_id = req.query.project_id as string;
    const customer_id = req.query.customer_id as string;
    const date_from = req.query.date_from as string;
    const date_to = req.query.date_to as string;
    const paid_from = req.query.paid_from as string;
    const paid_to = req.query.paid_to as string;

    const filter: any = {};

    if (search) {
      filter.$or = [
        { comments: { $regex: search, $options: 'i' } },
      ];
    }
    if (payment_status) filter.payment_status = { $eq: payment_status };

    if (project_id) {
      try { filter.project_id = new mongoose.Types.ObjectId(project_id); } catch { filter.project_id = project_id; }
    }

    if (date_from || date_to) {
      filter.created_at = {};
      if (date_from) filter.created_at.$gte = new Date(date_from);
      if (date_to) filter.created_at.$lte = new Date(date_to);
    }

    if (paid_from || paid_to) {
      filter.payment_date = {};
      if (paid_from) filter.payment_date.$gte = new Date(paid_from);
      if (paid_to) filter.payment_date.$lte = new Date(paid_to);
    }

    // We'll filter by customer_id using aggregation due to relationship via project
    const matchStage: any = { $match: filter };

    const pipeline: any[] = [
      matchStage,
      { $sort: { created_at: -1 } },
      { $skip: skip },
      { $limit: limit },
      // populate project
      { $lookup: { from: 'projects', localField: 'project_id', foreignField: '_id', as: 'project' } },
      { $unwind: { path: '$project', preserveNullAndEmptyArrays: true } },
      // populate customer of project
      { $lookup: { from: 'customers', localField: 'project.customer_id', foreignField: '_id', as: 'customer' } },
      { $unwind: { path: '$customer', preserveNullAndEmptyArrays: true } },
      // populate project service and service
      { $lookup: { from: 'project_services', localField: 'service_id', foreignField: '_id', as: 'project_service' } },
      { $unwind: { path: '$project_service', preserveNullAndEmptyArrays: true } },
      { $lookup: { from: 'services', localField: 'project_service.service_id', foreignField: '_id', as: 'service' } },
      { $unwind: { path: '$service', preserveNullAndEmptyArrays: true } },
    ];

    // customer_id filter after join
    if (customer_id) {
      try {
        const cid = new mongoose.Types.ObjectId(customer_id);
        pipeline.splice(1, 0, { $match: { 'project.customer_id': cid } });
      } catch {
        pipeline.splice(1, 0, { $match: { 'project.customer_id': customer_id } });
      }
    }

    // Optional: extend search to project/service names
    if (search) {
      pipeline.splice(1, 0, {
        $match: {
          $or: [
            { comments: { $regex: search, $options: 'i' } },
            { 'project.name': { $regex: search, $options: 'i' } },
            { 'service.name': { $regex: search, $options: 'i' } },
          ]
        }
      });
    }

    const [items, totalAgg] = await Promise.all([
      (Upsell as any).aggregate(pipeline),
      (Upsell as any).aggregate([
        { $match: filter },
        // join to project to allow customer filtering in count
        { $lookup: { from: 'projects', localField: 'project_id', foreignField: '_id', as: 'project' } },
        { $unwind: { path: '$project', preserveNullAndEmptyArrays: true } },
        ...(customer_id ? [{ $match: { 'project.customer_id': ((): any => { try { return new mongoose.Types.ObjectId(customer_id); } catch { return customer_id; } })() } }] : []),
        ...(search ? [{ $lookup: { from: 'project_services', localField: 'service_id', foreignField: '_id', as: 'project_service' } },
          { $unwind: { path: '$project_service', preserveNullAndEmptyArrays: true } },
          { $lookup: { from: 'services', localField: 'project_service.service_id', foreignField: '_id', as: 'service' } },
          { $unwind: { path: '$service', preserveNullAndEmptyArrays: true } },
          { $match: { $or: [ { comments: { $regex: search, $options: 'i' } }, { 'project.name': { $regex: search, $options: 'i' } }, { 'service.name': { $regex: search, $options: 'i' } } ] } }
        ] : []),
        { $count: 'total' }
      ])
    ]);

    const total = (totalAgg && totalAgg[0] && totalAgg[0].total) || 0;

    // shape response
    const upsells = items.map((it: any) => ({
      _id: it._id,
      amount: it.amount,
      payment_status: it.payment_status,
      payment_date: it.payment_date,
      comments: it.comments,
      created_at: it.created_at,
      project: it.project ? { _id: it.project._id, name: it.project.name } : null,
      customer: it.customer ? { _id: it.customer._id, name: it.customer.name, company_name: it.customer.company_name } : null,
      service: it.service ? { _id: it.service._id, name: it.service.name } : null,
    }));

    res.json({
      success: true,
      data: {
        upsells,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export default { listUpsells };
