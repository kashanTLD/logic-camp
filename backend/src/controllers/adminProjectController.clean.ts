import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project';
import Service from '../models/Service';
import ProjectService from '../models/ProjectService';
import User from '../models/User';
import Task from '../models/Task';
import ActivityLog from '../models/ActivityLog';
import Upsell from '../models/Upsell';
import ProjectRecurring from '../models/ProjectRecurring';

interface AuthRequest extends Request {
  user?: any;
}

export const getProjects = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const search = req.query.search as string;
    const status = req.query.status as string;
    const priority = req.query.priority as string;
    const managerId = req.query.manager_id as string;
    const salesId = req.query.sales_id as string;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (priority) filter.priority = status ? { $eq: priority } : priority;
    if (status) filter.status = { $eq: status };
    if (managerId) try { filter.manager_id = new mongoose.Types.ObjectId(managerId); } catch { filter.manager_id = managerId; }
    if (salesId) try { filter.sales_id = new mongoose.Types.ObjectId(salesId); } catch { filter.sales_id = salesId; }
    if (req.query.customer_id) {
      const cid = req.query.customer_id as string;
      try { filter.customer_id = new mongoose.Types.ObjectId(cid); } catch { filter.customer_id = cid; }
    }

    const projects = await Project.find(filter)
      .populate('customer_id', 'name company_name email')
      .populate('manager_id', 'name email role')
      .populate('support_id', 'name email role')
      .populate('sales_id', 'name email role')
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const projectsWithServices = await Promise.all(
      projects.map(async (project) => {
        const mappings = await (ProjectService as any).findByProject(project._id);
        const services = mappings.map((mapping: any) => mapping.service_id.name);
        return { ...project.toJSON(), services };
      })
    );

    const total = await Project.countDocuments(filter);

    res.json({
      success: true,
      data: {
        projects: projectsWithServices,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PATCH /admin/projects/:id/upsells/:upsellId
export const updateUpsell = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id, upsellId } = req.params as any;
    const { amount, comments, payment_status, payment_date } = req.body || {};

    const upsell = await Upsell.findById(upsellId);
    if (!upsell || String((upsell as any).project_id) !== String(id)) {
      res.status(404).json({ success: false, message: 'Upsell not found' });
      return;
    }

    if (amount != null) (upsell as any).amount = amount;
    if (comments !== undefined) (upsell as any).comments = comments;
    if (payment_status !== undefined) {
      (upsell as any).payment_status = payment_status;
      if (String(payment_status).toLowerCase() === 'paid') {
        (upsell as any).payment_date = payment_date ? new Date(payment_date) : new Date();
      } else {
        (upsell as any).payment_date = null;
      }
    }

    await upsell.save();

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'upsells',
      'update',
      null,
      upsell.toJSON()
    );

    const populated = await Upsell.findById(upsell._id)
      .populate({ path: 'service_id', populate: { path: 'service_id', select: 'name description' } });

    res.json({ success: true, message: 'Upsell updated', data: { upsell: populated } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /admin/projects/:id/upsells/:upsellId
export const deleteUpsell = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id, upsellId } = req.params as any;
    const upsell = await Upsell.findById(upsellId);
    if (!upsell || String((upsell as any).project_id) !== String(id)) {
      res.status(404).json({ success: false, message: 'Upsell not found' });
      return;
    }

    await Upsell.deleteOne({ _id: upsell._id });

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'upsells',
      'delete',
      upsell.toJSON(),
      null
    );

    res.json({ success: true, message: 'Upsell deleted' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProjectById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('customer_id')
      .populate('manager_id', 'name email role')
      .populate('support_id', 'name email role')
      .populate('sales_id', 'name email role');

    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    const mappings = await (ProjectService as any).findByProject(project._id);
    const services = mappings.map((mapping: any) => mapping.service_id.name);

    const tasks = await Task.find({ project_id: project._id })
      .populate('tech_employee_id', 'name email role')
      .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } });

    const progress = await (project as any).calculateProgress?.();

    // Compute total_amount dynamically on read using direct aggregations
    const [upsellAgg] = await Upsell.aggregate([
      { $match: { project_id: (project as any)._id, payment_status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const [recurringAgg] = await ProjectRecurring.aggregate([
      { $match: { project_id: (project as any)._id } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const sale = (project as any).sale_price || 0;
    const paidUpsellTotal = (upsellAgg && upsellAgg.total) || 0;
    const recurringTotal = (recurringAgg && recurringAgg.total) || 0;
    const computed_total_amount = sale + paidUpsellTotal + recurringTotal;

    await (ActivityLog as any).createLog(
      req.user?._id,
      project._id,
      'projects',
      'view'
    );

    res.json({
      success: true,
      data: {
        project: { ...project.toJSON(), services, total_amount: computed_total_amount },
        tasks,
        progress
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      customer_id,
      manager_id,
      support_id,
      sales_id,
      name,
      description,
      status,
      quicklinks,
      services,
      sale_price,
      monthly_recurring_amount,
      monthly_recurring_date,
      end_date,
      priority
    } = req.body;

    const project = new Project({
      customer_id,
      manager_id,
      support_id,
      sales_id,
      name,
      description,
      quicklinks,
      sale_price,
      monthly_recurring_amount,
      monthly_recurring_date,
      end_date,
      priority
    });

    if (status) project.status = status;

    await project.save();

    if (services && Array.isArray(services)) {
      for (const serviceName of services) {
        const trimmedName = (serviceName || '').trim();
        let service = await (Service as any).findByName(trimmedName);
        if (!service) {
          service = new Service({ name: trimmedName, description: `${trimmedName} service`, is_active: true });
          await service.save();
        }
        const mapping = new ProjectService({ project_id: project._id, service_id: service._id });
        await mapping.save();
      }
    }

    await (ActivityLog as any).createLog(
      req.user?._id,
      project._id,
      'projects',
      'create',
      null,
      project.toJSON()
    );

    const populatedProject = await Project.findById(project._id)
      .populate('customer_id', 'name company_name')
      .populate('manager_id', 'name email')
      .populate('support_id', 'name email')
      .populate('sales_id', 'name email');

    res.status(201).json({ success: true, message: 'Project created successfully', data: { project: populatedProject } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldProject = await Project.findById(req.params.id);
    if (!oldProject) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    // Do not allow clients to set total_amount directly; compute on read instead
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'total_amount')) {
      delete (req.body as any).total_amount;
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('customer_id', 'name company_name')
      .populate('manager_id', 'name email')
      .populate('support_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user?._id,
      project!._id,
      'projects',
      'update',
      oldProject.toJSON(),
      project!.toJSON()
    );

    res.json({ success: true, message: 'Project updated successfully', data: { project } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    await Project.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user?._id,
      project._id,
      'projects',
      'delete',
      project.toJSON(),
      null
    );

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProjectStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const stats = await (Project as any).getProjectStats();
    const recurringRevenue = await (Project as any).getRecurringRevenue();
    const overdueProjects = await (Project as any).findOverdueProjects();

    res.json({
      success: true,
      data: {
        stats,
        recurring_revenue: recurringRevenue[0] || { total_mrr: 0, count: 0 },
        overdue_count: overdueProjects.length
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProjectTeam = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    const teamMemberIds = await (project as any).getProjectTeam?.();
    const teamMembers = await User.find({ _id: { $in: teamMemberIds || [] } }).select('name email role department');

    res.json({ success: true, data: { team_members: teamMembers } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProjectUpsells = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id).select('_id');
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    const upsells = await Upsell.find({ project_id: id })
      .populate({ path: 'service_id', populate: { path: 'service_id', select: 'name description' } })
      .sort({ created_at: -1 });

    res.json({ success: true, data: { upsells } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getProjectServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id).select('_id');
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }
    const mappings = await ProjectService.find({ project_id: id })
      .populate({ path: 'service_id', select: 'name description' })
      .sort({ created_at: -1 });
    res.json({ success: true, data: { services: mappings } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// POST /admin/projects/:id/services/ensure
export const ensureProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params as any;
    const { service_id } = req.body || {};

    if (!service_id) {
      res.status(400).json({ success: false, message: 'service_id is required' });
      return;
    }

    const project = await Project.findById(id).select('_id');
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }

    // Validate service exists (optional but safer)
    const existsService = await Service.findById(service_id).select('_id');
    if (!existsService) {
      res.status(400).json({ success: false, message: 'Invalid service_id' });
      return;
    }

    let mapping = await ProjectService.findOne({ project_id: id, service_id });
    if (!mapping) {
      mapping = new ProjectService({ project_id: id, service_id });
      await mapping.save();
    }

    const populated = await ProjectService.findById(mapping._id)
      .populate({ path: 'service_id', select: 'name description' });

    res.status(201).json({ success: true, data: { mapping: populated } });
  } catch (error: any) {
    if (error && (error as any).code === 11000) {
      try {
        const { id } = req.params as any;
        const { service_id } = req.body || {};
        const mapping = await ProjectService.findOne({ project_id: id, service_id })
          .populate({ path: 'service_id', select: 'name description' });
        res.status(200).json({ success: true, data: { mapping } });
        return;
      } catch {}
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createUpsell = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { project_service_id, amount, comments } = req.body || {};

    if (!project_service_id || amount == null) {
      res.status(400).json({ success: false, message: 'project_service_id and amount are required' });
      return;
    }

    const mapping = await ProjectService.findById(project_service_id);
    if (!mapping || String((mapping as any).project_id) !== String(id)) {
      res.status(400).json({ success: false, message: 'Invalid project_service_id for this project' });
      return;
    }

    const upsell = new Upsell({ project_id: id, service_id: project_service_id, amount, comments });
    await upsell.save();

    await (ActivityLog as any).createLog(
      req.user?._id,
      id,
      'upsells',
      'create',
      null,
      upsell.toJSON()
    );

    const populated = await Upsell.findById(upsell._id)
      .populate({ path: 'service_id', populate: { path: 'service_id', select: 'name description' } });

    res.status(201).json({ success: true, message: 'Upsell created', data: { upsell: populated } });
  } catch (error: any) {
    if (error && (error as any).code === 11000) {
      res.status(400).json({ success: false, message: 'Upsell for this service already exists for the project' });
      return;
    }
    res.status(400).json({ success: false, message: error.message });
  }
};
