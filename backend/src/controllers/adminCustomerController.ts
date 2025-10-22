import { Request, Response } from 'express';
import Customer from '../models/Customer';
import Project from '../models/Project';
import Lead from '../models/Lead';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getCustomers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;
    
    const search = req.query.search as string;
    const status = req.query.status as string;
    function escapeRegex(text:string) {
 return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
 }

    const filter: any = {};
    if (search) {
      const cleaned_param = escapeRegex(search)
      filter.$or = [
        { name: { $regex: cleaned_param, $options: 'i' } },
        { company_name: { $regex: cleaned_param, $options: 'i' } },
        { email: { $regex: cleaned_param, $options: 'i' } }
      ];
    }
    if (status) filter.status = status;

    const customers = await Customer.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await Customer.countDocuments(filter);

    res.json({
      success: true,
      data: {
        customers,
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

export const getCustomerById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      res.status(404).json({ success: false, message: 'Customer not found' });
      return;
    }

    const projects = await (Project as any).findByCustomer(customer._id)
      .populate('manager_id', 'name email')
      .populate('support_id', 'name email');

    const leads = await Lead.find({ 
      $or: [
        { email: customer.email },
        { customer_name: customer.name }
      ]
    }).populate('agent_id', 'name email');

    await (ActivityLog as any).createLog(
      req.user._id,
      customer._id,
      'customers',
      'view'
    );

    res.json({
      success: true,
      data: {
        customer,
        projects,
        leads
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, company_name, email, phone_number, status, notes } = req.body;

    if (email) {
      const existingCustomer = await Customer.findOne({ email });
      if (existingCustomer) {
        res.status(400).json({ success: false, message: 'Customer with this email already exists' });
        return;
      }
    }

    const customer = new Customer({
      name,
      company_name,
      email,
      phone_number,
      status,
      notes
    });

    await customer.save();

    await (ActivityLog as any).createLog(
      req.user._id,
      customer._id,
      'customers',
      'create',
      null,
      customer.toJSON()
    );

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: { customer }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldCustomer = await Customer.findById(req.params.id);
    if (!oldCustomer) {
      res.status(404).json({ success: false, message: 'Customer not found' });
      return;
    }

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    await (ActivityLog as any).createLog(
      req.user._id,
      customer!._id,
      'customers',
      'update',
      oldCustomer.toJSON(),
      customer!.toJSON()
    );

    res.json({
      success: true,
      message: 'Customer updated successfully',
      data: { customer }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      res.status(404).json({ success: false, message: 'Customer not found' });
      return;
    }

    // Check if customer has active projects
    const activeProjects = await Project.find({ 
      customer_id: customer._id,
      status: { $in: ['todo', 'in_progress'] }
    });

    if (activeProjects.length > 0) {
      res.status(400).json({ 
        success: false, 
        message: 'Cannot delete customer with active projects' 
      });
      return;
    }

    await Customer.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      customer._id,
      'customers',
      'delete',
      customer.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getCustomerStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const totalCustomers = await Customer.countDocuments();
    const activeCustomers = await Customer.countDocuments({ status: 'active' });
    const potentialCustomers = await Customer.countDocuments({ status: 'potential' });

    const customerProjectStats = await Customer.aggregate([
      {
        $lookup: {
          from: 'projects',
          localField: '_id',
          foreignField: 'customer_id',
          as: 'projects'
        }
      },
      {
        $project: {
          name: 1,
          company_name: 1,
          status: 1,
          project_count: { $size: '$projects' },
          total_value: { $sum: '$projects.total_amount' }
        }
      },
      {
        $group: {
          _id: null,
          avg_projects_per_customer: { $avg: '$project_count' },
          avg_customer_value: { $avg: '$total_value' },
          total_customer_value: { $sum: '$total_value' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        total_customers: totalCustomers,
        active_customers: activeCustomers,
        potential_customers: potentialCustomers,
        inactive_customers: totalCustomers - activeCustomers - potentialCustomers,
        analytics: customerProjectStats[0] || {
          avg_projects_per_customer: 0,
          avg_customer_value: 0,
          total_customer_value: 0
        }
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const searchCustomers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { q } = req.query;
    if (!q) {
      res.status(400).json({ success: false, message: 'Search query is required' });
      return;
    }

    const customers = await (Customer as any).searchCustomers(q as string);

    res.json({
      success: true,
      data: { customers }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
