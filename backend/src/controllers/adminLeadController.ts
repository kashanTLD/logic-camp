import { Request, Response } from 'express';
import Lead from '../models/Lead';
import Customer from '../models/Customer';
import Project from '../models/Project';
import User from '../models/User';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;
    
    const search = req.query.search as string;
    const status = req.query.status as string;
    const priority = req.query.priority as string;
    const source = req.query.source as string;
    const agentId = req.query.agent_id as string;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { customer_name: { $regex: search, $options: 'i' } },
        { company_name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (source) filter.source = source;
    if (agentId) filter.agent_id = agentId;

    const leads = await Lead.find(filter)
      .populate('agent_id', 'name email role')
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await Lead.countDocuments(filter);

    res.json({
      success: true,
      data: {
        leads,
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

export const getLeadById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('agent_id', 'name email role department');

    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    await (ActivityLog as any).createLog(
      req.user._id,
      lead._id,
      'leads',
      'view'
    );

    res.json({
      success: true,
      data: { lead }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      agent_id,
      customer_name,
      company_name,
      email,
      phone_number,
      status,
      priority,
      source,
      services,
      description,
      schedule
    } = req.body;

    const lead = new Lead({
      agent_id,
      customer_name,
      company_name,
      email,
      phone_number,
      status,
      priority,
      source,
      services,
      description,
      schedule
    });

    await lead.save();

    await (ActivityLog as any).createLog(
      req.user._id,
      lead._id,
      'leads',
      'create',
      null,
      lead.toJSON()
    );

    const populatedLead = await Lead.findById(lead._id)
      .populate('agent_id', 'name email');

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: { lead: populatedLead }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldLead = await Lead.findById(req.params.id);
    if (!oldLead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('agent_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user._id,
      lead!._id,
      'leads',
      'update',
      oldLead.toJSON(),
      lead!.toJSON()
    );

    res.json({
      success: true,
      message: 'Lead updated successfully',
      data: { lead }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    await Lead.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      lead._id,
      'leads',
      'delete',
      lead.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const convertLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    if (lead.status === 'converted') {
      res.status(400).json({ success: false, message: 'Lead already converted' });
      return;
    }

    // Create customer from lead
    const customer = new Customer({
      name: lead.customer_name,
      company_name: lead.company_name,
      email: lead.email,
      phone_number: lead.phone_number,
      status: 'active',
      notes: `Converted from lead: ${lead.description || ''}`
    });

    await customer.save();

    // Update lead status
    await (lead as any).convertToCustomer();

    await (ActivityLog as any).createLog(
      req.user._id,
      lead._id,
      'leads',
      'update',
      { status: 'qualified' },
      { status: 'converted', customer_id: customer._id }
    );

    await (ActivityLog as any).createLog(
      req.user._id,
      customer._id,
      'customers',
      'create',
      null,
      customer.toJSON()
    );

    res.json({
      success: true,
      message: 'Lead converted to customer successfully',
      data: { lead, customer }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getLeadStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'new' });
    const qualifiedLeads = await Lead.countDocuments({ status: 'qualified' });
    const convertedLeads = await Lead.countDocuments({ status: 'converted' });
    const lostLeads = await Lead.countDocuments({ status: 'lost' });

    const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;

    const leadsBySource = await (Lead as any).getLeadsBySource();

    const agentPerformance = await Lead.aggregate([
      {
        $group: {
          _id: '$agent_id',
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
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'agent'
        }
      },
      {
        $unwind: '$agent'
      },
      {
        $project: {
          agent_name: '$agent.name',
          agent_email: '$agent.email',
          total_leads: 1,
          converted_leads: 1,
          qualified_leads: 1,
          conversion_rate: {
            $multiply: [{ $divide: ['$converted_leads', '$total_leads'] }, 100]
          }
        }
      },
      {
        $sort: { conversion_rate: -1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          total_leads: totalLeads,
          new_leads: newLeads,
          qualified_leads: qualifiedLeads,
          converted_leads: convertedLeads,
          lost_leads: lostLeads,
          conversion_rate: Math.round(conversionRate * 100) / 100
        },
        by_source: leadsBySource,
        agent_performance: agentPerformance
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getHighPriorityLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const leads = await (Lead as any).findHighPriorityLeads()
      .populate('agent_id', 'name email');

    res.json({
      success: true,
      data: { leads }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const assignLeadToAgent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { agent_id } = req.body;
    
    const agent = await User.findById(agent_id);
    if (!agent || !['sales', 'admin', 'manager'].includes(agent.role)) {
      res.status(400).json({ success: false, message: 'Invalid agent or insufficient permissions' });
      return;
    }

    const oldLead = await Lead.findById(req.params.id);
    if (!oldLead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { agent_id },
      { new: true, runValidators: true }
    ).populate('agent_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user._id,
      lead!._id,
      'leads',
      'update',
      { agent_id: oldLead.agent_id },
      { agent_id: agent_id }
    );

    res.json({
      success: true,
      message: 'Lead assigned successfully',
      data: { lead }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
