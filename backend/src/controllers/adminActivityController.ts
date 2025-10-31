import { Request, Response } from 'express';
import ActivityLog from '../models/ActivityLog';
import User from '../models/User';

interface AuthRequest extends Request {
  user?: any;
}

export const getActivityLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = (page - 1) * limit;
    
    const entityType = req.query.entity_type as string;
    const entityId = req.query.entity_id as string;
    const action = req.query.action as string;
    const userId = req.query.user_id as string;
    const startDate = req.query.start_date as string;
    const endDate = req.query.end_date as string;

    const filter: any = {};
    if (entityType) filter.entity_type = entityType;
    if (entityId) filter.entity_id = entityId;
    if (action) filter.action = action;
    if (userId) filter.changed_by = userId;
    
    if (startDate || endDate) {
      filter.created_at = {};
      if (startDate) filter.created_at.$gte = new Date(startDate);
      if (endDate) filter.created_at.$lte = new Date(endDate);
    }

    const logs = await ActivityLog.find(filter)
      .populate('changed_by', 'name email role')
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await ActivityLog.countDocuments(filter);

    res.json({
      success: true,
      data: {
        logs,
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

export const purgeAllActivityLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await ActivityLog.deleteMany({});
    res.json({
      success: true,
      message: 'All activity logs deleted',
      data: { deleted_count: result.deletedCount }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getActivityLogById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const log = await ActivityLog.findById(req.params.id)
      .populate('changed_by', 'name email role department');

    if (!log) {
      res.status(404).json({ success: false, message: 'Activity log not found' });
      return;
    }

    res.json({
      success: true,
      data: { log }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getEntityActivityLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { entityType, entityId } = req.params;
    
    const logs = await (ActivityLog as any).findByEntity(entityType, entityId);

    res.json({
      success: true,
      data: { logs }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getUserActivityLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const limit = parseInt(req.query.limit as string) || 50;
    
    const logs = await (ActivityLog as any).findByUser(userId, limit);

    res.json({
      success: true,
      data: { logs }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getActivitySummary = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const endDate = req.query.end_date ? new Date(req.query.end_date as string) : new Date();

    const summary = await (ActivityLog as any).getActivitySummary(startDate, endDate);

    res.json({
      success: true,
      data: {
        summary,
        period: { start_date: startDate, end_date: endDate, days }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getUserActivityStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const days = parseInt(req.query.days as string) || 30;
    
    const stats = await (ActivityLog as any).getUserActivityStats(userId, days);

    res.json({
      success: true,
      data: {
        stats,
        period_days: days
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getRecentActivity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    
    const activity = await (ActivityLog as any).getRecentActivity(limit);

    res.json({
      success: true,
      data: { activity }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteActivityLog = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const log = await ActivityLog.findById(req.params.id);
    if (!log) {
      res.status(404).json({ success: false, message: 'Activity log not found' });
      return;
    }

    await ActivityLog.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Activity log deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const bulkDeleteActivityLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { days_older_than } = req.body;
    
    if (!days_older_than || days_older_than < 30) {
      res.status(400).json({ 
        success: false, 
        message: 'Must specify days_older_than (minimum 30 days)' 
      });
      return;
    }

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days_older_than);

    const result = await ActivityLog.deleteMany({
      created_at: { $lt: cutoffDate }
    });

    await (ActivityLog as any).createLog(
      req.user._id,
      'system',
      'activity_logs',
      'delete',
      null,
      { bulk_delete_count: result.deletedCount, cutoff_date: cutoffDate }
    );

    res.json({
      success: true,
      message: `Deleted ${result.deletedCount} activity logs older than ${days_older_than} days`,
      data: { deleted_count: result.deletedCount }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
