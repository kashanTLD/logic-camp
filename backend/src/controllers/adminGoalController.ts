import { Request, Response } from 'express';
import Goal from '../models/Goal';
import Task from '../models/Task';
import Project from '../models/Project';
import User from '../models/User';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getGoals = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;
    
    const search = req.query.search as string;
    const status = req.query.status as string;
    const projectId = req.query.project_id as string;
    const supportEmployeeId = req.query.support_employee_id as string;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) filter.status = status;
    if (projectId) filter.project_id = projectId;
    if (supportEmployeeId) filter.support_employee_id = supportEmployeeId;

    const goals = await Goal.find(filter)
      .populate('project_id', 'name customer_id')
      .populate('support_employee_id', 'name email role')
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await Goal.countDocuments(filter);

    res.json({
      success: true,
      data: {
        goals,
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

export const getGoalById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const goal = await Goal.findById(req.params.id)
      .populate('project_id')
      .populate('support_employee_id', 'name email role department')
      .populate('files');

    if (!goal) {
      res.status(404).json({ success: false, message: 'Goal not found' });
      return;
    }

    const tasks = await Task.find({ goal_id: goal._id })
      .populate('tech_employee_id', 'name email role');

    const progress = await (goal as any).getTaskProgress();

    await (ActivityLog as any).createLog(
      req.user._id,
      goal._id,
      'goals',
      'view'
    );

    res.json({
      success: true,
      data: {
        goal,
        tasks,
        progress
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      project_id,
      support_employee_id,
      title,
      description,
      status,
      files
    } = req.body;

    const goal = new Goal({
      project_id,
      support_employee_id,
      title,
      description,
      status,
      files
    });

    await goal.save();

    await (ActivityLog as any).createLog(
      req.user._id,
      goal._id,
      'goals',
      'create',
      null,
      goal.toJSON()
    );

    const populatedGoal = await Goal.findById(goal._id)
      .populate('project_id', 'name')
      .populate('support_employee_id', 'name email');

    res.status(201).json({
      success: true,
      message: 'Goal created successfully',
      data: { goal: populatedGoal }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldGoal = await Goal.findById(req.params.id);
    if (!oldGoal) {
      res.status(404).json({ success: false, message: 'Goal not found' });
      return;
    }

    const goal = await Goal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('project_id', 'name')
     .populate('support_employee_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user._id,
      goal!._id,
      'goals',
      'update',
      oldGoal.toJSON(),
      goal!.toJSON()
    );

    res.json({
      success: true,
      message: 'Goal updated successfully',
      data: { goal }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) {
      res.status(404).json({ success: false, message: 'Goal not found' });
      return;
    }

    // Check if goal has associated tasks
    const tasks = await Task.find({ goal_id: goal._id });
    if (tasks.length > 0) {
      res.status(400).json({ 
        success: false, 
        message: 'Cannot delete goal with associated tasks' 
      });
      return;
    }

    await Goal.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      goal._id,
      'goals',
      'delete',
      goal.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Goal deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getGoalStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const stats = await (Goal as any).getGoalStats();
    
    const totalGoals = await Goal.countDocuments();
    const goalsWithTasks = await Goal.aggregate([
      {
        $lookup: {
          from: 'tasks',
          localField: '_id',
          foreignField: 'goal_id',
          as: 'tasks'
        }
      },
      {
        $match: {
          'tasks.0': { $exists: true }
        }
      },
      {
        $count: 'count'
      }
    ]);

    const supportEmployeeStats = await Goal.aggregate([
      {
        $match: {
          support_employee_id: { $exists: true }
        }
      },
      {
        $group: {
          _id: '$support_employee_id',
          goal_count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'employee'
        }
      },
      {
        $unwind: '$employee'
      },
      {
        $project: {
          employee_name: '$employee.name',
          employee_email: '$employee.email',
          goal_count: 1
        }
      },
      {
        $sort: { goal_count: -1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          total_goals: totalGoals,
          goals_with_tasks: goalsWithTasks[0]?.count || 0,
          goals_without_tasks: totalGoals - (goalsWithTasks[0]?.count || 0)
        },
        detailed_stats: stats,
        support_employee_workload: supportEmployeeStats
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const assignGoalToSupport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { support_employee_id } = req.body;
    
    const employee = await User.findById(support_employee_id);
    if (!employee || !['support', 'admin', 'manager'].includes(employee.role)) {
      res.status(400).json({ success: false, message: 'Invalid employee or insufficient permissions' });
      return;
    }

    const oldGoal = await Goal.findById(req.params.id);
    if (!oldGoal) {
      res.status(404).json({ success: false, message: 'Goal not found' });
      return;
    }

    const goal = await Goal.findByIdAndUpdate(
      req.params.id,
      { support_employee_id },
      { new: true, runValidators: true }
    ).populate('support_employee_id', 'name email')
     .populate('project_id', 'name');

    await (ActivityLog as any).createLog(
      req.user._id,
      goal!._id,
      'goals',
      'update',
      { support_employee_id: oldGoal.support_employee_id },
      { support_employee_id: support_employee_id }
    );

    res.json({
      success: true,
      message: 'Goal assigned successfully',
      data: { goal }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getGoalProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) {
      res.status(404).json({ success: false, message: 'Goal not found' });
      return;
    }

    const progress = await (goal as any).getTaskProgress();
    const tasks = await Task.find({ goal_id: goal._id })
      .populate('tech_employee_id', 'name email')
      .select('title status est_time act_time completed_at');

    res.json({
      success: true,
      data: {
        progress,
        tasks
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
