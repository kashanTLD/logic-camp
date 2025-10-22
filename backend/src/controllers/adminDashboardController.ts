import { Request, Response } from 'express';
import User from '../models/User';
import Customer from '../models/Customer';
import Lead from '../models/Lead';
import Project from '../models/Project';
import Task from '../models/Task';
import Goal from '../models/Goal';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getDashboardOverview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Get active projects directly
    const activeProjects = await Project.find({ 
      status: { $in: ['planning', 'todo', 'in_progress'] } 
    });

    const [
      totalUsers,
      totalCustomers,
      totalLeads,
      totalProjects,
      totalTasks,
      totalGoals,
      activeUsers,
      activeCustomers,
      newLeads,
      activeProjectCount,
      completedTasks,
      recentActivity
    ] = await Promise.all([
      User.countDocuments(),
      Customer.countDocuments(),
      Lead.countDocuments(),
      Project.countDocuments(),
      Task.countDocuments(),
      Goal.countDocuments(),
      User.countDocuments({ is_active: true }),
      Customer.countDocuments({ status: 'active' }),
      Lead.countDocuments({ status: 'new' }),
      activeProjects.length,
      Task.countDocuments({ completed_at: { $exists: true, $ne: null } }),
      (ActivityLog as any).getRecentActivity(10)
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          users: { total: totalUsers, active: activeUsers },
          customers: { total: totalCustomers, active: activeCustomers },
          leads: { total: totalLeads, new: newLeads },
          projects: { total: totalProjects, active: activeProjectCount },
          tasks: { total: totalTasks, completed: completedTasks },
          goals: { total: totalGoals }
        },
        recent_activity: recentActivity
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getRevenueAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const recurringRevenue = await (Project as any).getRecurringRevenue();
    
    const projectRevenue = await Project.aggregate([
      {
        $group: {
          _id: null,
          total_project_value: { $sum: '$total_amount' },
          total_sale_price: { $sum: '$sale_price' },
          avg_project_value: { $avg: '$total_amount' },
          project_count: { $sum: 1 }
        }
      }
    ]);

    const monthlyRevenue = await Project.aggregate([
      {
        $match: {
          created_at: { $gte: new Date(new Date().getFullYear(), 0, 1) }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$created_at' },
            month: { $month: '$created_at' }
          },
          monthly_revenue: { $sum: '$total_amount' },
          project_count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        recurring_revenue: recurringRevenue[0] || { total_mrr: 0, count: 0 },
        project_revenue: projectRevenue[0] || { 
          total_project_value: 0, 
          total_sale_price: 0, 
          avg_project_value: 0, 
          project_count: 0 
        },
        monthly_trends: monthlyRevenue
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getPerformanceMetrics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taskStats = await (Task as any).getTaskStats();
    const employeeWorkload = await (Task as any).getEmployeeWorkload();
    
    const leadConversion = await Lead.aggregate([
      {
        $group: {
          _id: null,
          total_leads: { $sum: 1 },
          converted_leads: {
            $sum: { $cond: [{ $eq: ['$status', 'converted'] }, 1, 0] }
          },
          qualified_leads: {
            $sum: { $cond: [{ $eq: ['$status', 'qualified'] }, 1, 0] }
          }
        }
      },
      {
        $project: {
          total_leads: 1,
          converted_leads: 1,
          qualified_leads: 1,
          conversion_rate: {
            $multiply: [{ $divide: ['$converted_leads', '$total_leads'] }, 100]
          },
          qualification_rate: {
            $multiply: [{ $divide: ['$qualified_leads', '$total_leads'] }, 100]
          }
        }
      }
    ]);

    const projectCompletion = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        task_performance: taskStats,
        employee_workload: employeeWorkload,
        lead_conversion: leadConversion[0] || {
          total_leads: 0,
          converted_leads: 0,
          qualified_leads: 0,
          conversion_rate: 0,
          qualification_rate: 0
        },
        project_completion: projectCompletion
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getActivityAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const activitySummary = await (ActivityLog as any).getActivitySummary(startDate);
    
    const userActivity = await ActivityLog.aggregate([
      {
        $match: {
          created_at: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$changed_by',
          activity_count: { $sum: 1 },
          actions: { $addToSet: '$action' },
          entities: { $addToSet: '$entity_type' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          user_name: '$user.name',
          user_email: '$user.email',
          user_role: '$user.role',
          activity_count: 1,
          unique_actions: { $size: '$actions' },
          unique_entities: { $size: '$entities' }
        }
      },
      {
        $sort: { activity_count: -1 }
      },
      {
        $limit: 10
      }
    ]);

    res.json({
      success: true,
      data: {
        activity_summary: activitySummary,
        top_active_users: userActivity,
        period_days: days
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getSystemHealth = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const overdueTasks = await (Task as any).findOverdueTasks();
    const overdueProjects = await (Project as any).findOverdueProjects();
    const highPriorityLeads = await (Lead as any).findHighPriorityLeads();
    
    const inactiveUsers = await User.countDocuments({ is_active: false });
    const unassignedTasks = await Task.countDocuments({ tech_employee_id: null });
    const unassignedGoals = await Goal.countDocuments({ support_employee_id: null });

    const recentErrors = await ActivityLog.find({
      created_at: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      action: 'error'
    }).limit(10);

    res.json({
      success: true,
      data: {
        alerts: {
          overdue_tasks: overdueTasks.length,
          overdue_projects: overdueProjects.length,
          high_priority_leads: highPriorityLeads.length,
          inactive_users: inactiveUsers,
          unassigned_tasks: unassignedTasks,
          unassigned_goals: unassignedGoals
        },
        recent_issues: {
          overdue_tasks: overdueTasks.slice(0, 5),
          overdue_projects: overdueProjects.slice(0, 5),
          high_priority_leads: highPriorityLeads.slice(0, 5),
          recent_errors: recentErrors
        }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getTeamPerformance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teamStats = await User.aggregate([
      {
        $match: { is_active: true }
      },
      {
        $lookup: {
          from: 'tasks',
          localField: '_id',
          foreignField: 'tech_employee_id',
          as: 'assigned_tasks'
        }
      },
      {
        $lookup: {
          from: 'goals',
          localField: '_id',
          foreignField: 'support_employee_id',
          as: 'assigned_goals'
        }
      },
      {
        $lookup: {
          from: 'leads',
          localField: '_id',
          foreignField: 'agent_id',
          as: 'assigned_leads'
        }
      },
      {
        $lookup: {
          from: 'projects',
          localField: '_id',
          foreignField: 'manager_id',
          as: 'managed_projects'
        }
      },
      {
        $project: {
          name: 1,
          email: 1,
          role: 1,
          department: 1,
          task_count: { $size: '$assigned_tasks' },
          completed_tasks: {
            $size: {
              $filter: {
                input: '$assigned_tasks',
                cond: { $eq: ['$$this.status', 'completed'] }
              }
            }
          },
          goal_count: { $size: '$assigned_goals' },
          lead_count: { $size: '$assigned_leads' },
          converted_leads: {
            $size: {
              $filter: {
                input: '$assigned_leads',
                cond: { $eq: ['$$this.status', 'converted'] }
              }
            }
          },
          project_count: { $size: '$managed_projects' }
        }
      },
      {
        $project: {
          name: 1,
          email: 1,
          role: 1,
          department: 1,
          task_count: 1,
          completed_tasks: 1,
          task_completion_rate: {
            $cond: [
              { $eq: ['$task_count', 0] },
              0,
              { $multiply: [{ $divide: ['$completed_tasks', '$task_count'] }, 100] }
            ]
          },
          goal_count: 1,
          lead_count: 1,
          converted_leads: 1,
          lead_conversion_rate: {
            $cond: [
              { $eq: ['$lead_count', 0] },
              0,
              { $multiply: [{ $divide: ['$converted_leads', '$lead_count'] }, 100] }
            ]
          },
          project_count: 1
        }
      },
      {
        $sort: { task_completion_rate: -1 }
      }
    ]);

    res.json({
      success: true,
      data: { team_performance: teamStats }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
