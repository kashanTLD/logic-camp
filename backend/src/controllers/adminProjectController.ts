import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project';
import Service from '../models/Service';
import ProjectService from '../models/ProjectService';
import Customer from '../models/Customer';
import User from '../models/User';
import Task from '../models/Task';
import ActivityLog from '../models/ActivityLog';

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
    if (priority) filter.priority = status ? { $eq: priority } : priority; // keep simple equality
    if (status) filter.status = { $eq: status };
    if (managerId) try { filter.manager_id = new mongoose.Types.ObjectId(managerId); } catch { filter.manager_id = managerId; }
    if (salesId) try { filter.sales_id = new mongoose.Types.ObjectId(salesId); } catch { filter.sales_id = salesId; }
    if (req.query.customer_id) {
      const cid = req.query.customer_id as string;
      try { filter.customer_id = new mongoose.Types.ObjectId(cid); } catch { filter.customer_id = cid; }
    }

    console.log('GET /admin/projects query', req.query);
    console.log('GET /admin/projects filter', JSON.stringify(filter));

    const projects = await Project.find(filter)
      .populate('customer_id', 'name company_name email')
      .populate('manager_id', 'name email role')
      .populate('support_id', 'name email role')
      .populate('sales_id', 'name email role')
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    // Get services for each project from junction table
    const projectsWithServices = await Promise.all(
      projects.map(async (project) => {
        const mappings = await (ProjectService as any).findByProject(project._id);
        const services = mappings.map((mapping: any) => mapping.service_id.name);
        return {
          ...project.toJSON(),
          services
        };
      })
    );

    const total = await Project.countDocuments(filter);
    console.log('GET /admin/projects result', { count: projects.length, total });

    res.json({
      success: true,
      data: {
        projects: projectsWithServices,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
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

    // Get services from junction table
    const mappings = await (ProjectService as any).findByProject(project._id);
    const services = mappings.map((mapping: any) => mapping.service_id.name);

    const tasks = await Task.find({ project_id: project._id })
      .populate('tech_employee_id', 'name email role');

    const progress = await (project as any).calculateProgress();

    await (ActivityLog as any).createLog(
      req.user._id,
      project._id,
      'projects',
      'view'
    );

    res.json({
      success: true,
      data: {
        project: {
          ...project.toJSON(),
          services
        },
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
      services,
      total_amount,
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
      total_amount,
      sale_price,
      monthly_recurring_amount,
      monthly_recurring_date,
      end_date,
      priority
    });

    // Set status directly on project if provided
    if (status) {
      project.status = status;
    }

    await project.save();

    // Handle services - create new services if they don't exist and map to project
    if (services && Array.isArray(services)) {
      for (const serviceName of services) {
        const trimmedName = serviceName.trim();
        
        // Check if service exists in Service catalog
        let service = await (Service as any).findByName(trimmedName);
        
        // If service doesn't exist, create it in the catalog
        if (!service) {
          service = new Service({
            name: trimmedName,
            description: `${trimmedName} service`, // Default description
            is_active: true
          });
          await service.save();
        }
        
        // Create mapping between project and service
        const mapping = new ProjectService({
          project_id: project._id,
          service_id: service._id
        });
        await mapping.save();
      }
    }

    await (ActivityLog as any).createLog(
      req.user._id,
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

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: { project: populatedProject }
    });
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

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('customer_id', 'name company_name')
     .populate('manager_id', 'name email')
     .populate('support_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user._id,
      project!._id,
      'projects',
      'update',
      oldProject.toJSON(),
      project!.toJSON()
    );

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: { project }
    });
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
      req.user._id,
      project._id,
      'projects',
      'delete',
      project.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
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

    const teamMemberIds = await (project as any).getProjectTeam();
    const teamMembers = await User.find({ 
      _id: { $in: teamMemberIds } 
    }).select('name email role department');

    res.json({
      success: true,
      data: { team_members: teamMembers }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
