import { Request, Response } from 'express';
import Task from '../models/Task';
import Project from '../models/Project';
import User from '../models/User';
import ActivityLog from '../models/ActivityLog';
import ProjectService from '../models/ProjectService';

interface AuthRequest extends Request {
  user?: any;
}

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;
    
    const search = req.query.search as string;
    const status = req.query.status as string;
    const projectId = req.query.project_id as string;
    const techEmployeeId = req.query.tech_employee_id as string;
    const projectServiceId = req.query.project_service_id as string;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) filter.status = status;
    if (projectId) filter.project_id = projectId;
    if (techEmployeeId) filter.tech_employee_id = techEmployeeId;
    if (projectServiceId) filter.project_service_id = projectServiceId;

    const tasks = await Task.find(filter)
      .populate('project_id', 'name customer_id')
      .populate('tech_employee_id', 'name email role')
      .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } })
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await Task.countDocuments(filter);

    res.json({
      success: true,
      data: {
        tasks,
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

export const getTaskById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project_id')
      .populate('tech_employee_id', 'name email role department')
      .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } });

    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    await (ActivityLog as any).createLog(
      req.user._id,
      task._id,
      'tasks',
      'view'
    );

    res.json({
      success: true,
      data: { task }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      // project_id is intentionally ignored; we derive it from project_service_id
      project_service_id,
      tech_employee_id,
      title,
      description,
      comments,
      est_time,
      status
    } = req.body;

    if (!project_service_id) {
      res.status(400).json({ success: false, message: 'project_service_id is required' });
      return;
    }

    const mapping = await ProjectService.findById(project_service_id);
    if (!mapping) {
      res.status(400).json({ success: false, message: 'Invalid project_service_id' });
      return;
    }

    const task = new Task({
      project_id: (mapping as any).project_id,
      project_service_id,
      tech_employee_id,
      title,
      description,
      comments,
      est_time,
      status
    });

    await task.save();

    await (ActivityLog as any).createLog(
      req.user._id,
      task._id,
      'tasks',
      'create',
      null,
      task.toJSON()
    );

    const populatedTask = await Task.findById(task._id)
      .populate('project_id', 'name')
      .populate('tech_employee_id', 'name email')
      .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: { task: populatedTask }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldTask = await Task.findById(req.params.id);
    if (!oldTask) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    // If project_service_id is being updated, derive and enforce project_id accordingly
    if (req.body && req.body.project_service_id) {
      const mapping = await ProjectService.findById(req.body.project_service_id);
      if (!mapping) {
        res.status(400).json({ success: false, message: 'Invalid project_service_id' });
        return;
      }
      req.body.project_id = (mapping as any).project_id;
    } else if ('project_id' in req.body) {
      // Prevent direct overrides of project_id via API
      delete req.body.project_id;
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('project_id', 'name')
     .populate('tech_employee_id', 'name email')
     .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } });

    await (ActivityLog as any).createLog(
      req.user._id,
      task!._id,
      'tasks',
      'update',
      oldTask.toJSON(),
      task!.toJSON()
    );

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: { task }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    await Task.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      task._id,
      'tasks',
      'delete',
      task.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getTaskStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const stats = await (Task as any).getTaskStats();
    const workload = await (Task as any).getEmployeeWorkload();
    const overdueTasks = await (Task as any).findOverdueTasks();

    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ completed_at: { $exists: true, $ne: null } });
    const inProgressTasks = await Task.countDocuments({ completed_at: null, est_time: { $exists: true } });
    const pendingTasks = await Task.countDocuments({ completed_at: null });

    res.json({
      success: true,
      data: {
        overview: {
          total_tasks: totalTasks,
          completed_tasks: completedTasks,
          in_progress_tasks: inProgressTasks,
          pending_tasks: pendingTasks,
          overdue_tasks: overdueTasks.length,
          completion_rate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
        },
        stats_by_status: stats,
        employee_workload: workload
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const assignTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { tech_employee_id } = req.body;
    
    const employee = await User.findById(tech_employee_id);
    if (!employee || !['tech', 'admin', 'manager'].includes(employee.role)) {
      res.status(400).json({ success: false, message: 'Invalid employee or insufficient permissions' });
      return;
    }

    const oldTask = await Task.findById(req.params.id);
    if (!oldTask) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { tech_employee_id },
      { new: true, runValidators: true }
    ).populate('tech_employee_id', 'name email')
     .populate('project_id', 'name');

    await (ActivityLog as any).createLog(
      req.user._id,
      task!._id,
      'tasks',
      'update',
      { tech_employee_id: oldTask.tech_employee_id },
      { tech_employee_id: tech_employee_id }
    );

    res.json({
      success: true,
      message: 'Task assigned successfully',
      data: { task }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const markTaskCompleted = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    if (task.completed_at) {
      res.status(400).json({ success: false, message: 'Task already completed' });
      return;
    }

    const oldStatus = task.status;
    await (task as any).markCompleted();

    await (ActivityLog as any).createLog(
      req.user._id,
      task._id,
      'tasks',
      'update',
      { status: oldStatus },
      { status: 'completed', completed_at: task.completed_at }
    );

    res.json({
      success: true,
      message: 'Task marked as completed',
      data: { task }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const addTimeEntry = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { hours } = req.body;
    
    if (!hours || hours <= 0) {
      res.status(400).json({ success: false, message: 'Valid hours required' });
      return;
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }

    const oldActTime = task.act_time;
    await (task as any).addTimeEntry(hours);

    await (ActivityLog as any).createLog(
      req.user._id,
      task._id,
      'tasks',
      'update',
      { act_time: oldActTime },
      { act_time: task.act_time }
    );

    res.json({
      success: true,
      message: 'Time entry added successfully',
      data: { task }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getOverdueTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tasks = await (Task as any).findOverdueTasks()
      .populate('project_id', 'name customer_id')
      .populate('tech_employee_id', 'name email')
      .populate({ path: 'project_service_id', populate: { path: 'service_id', select: 'name' } });

    res.json({
      success: true,
      data: { tasks }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
