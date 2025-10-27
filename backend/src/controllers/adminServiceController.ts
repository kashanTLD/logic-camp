import { Request, Response } from 'express';
import ProjectService from '../models/ProjectService';
import ProjectServiceMapping from '../models/ProjectServiceMapping';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getProjectServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;
    
    // Get services for a specific project through junction table
    const mappings = await ProjectServiceMapping.find({ project_id: projectId })
      .populate('service_id')
      .sort({ created_at: -1 });

    const services = mappings.map(mapping => mapping.service_id);

    res.json({
      success: true,
      data: { services }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { service_name, service_description } = req.body;

    // Create or find service in central catalog
    let service = await (ProjectService as any).findByName(service_name);
    
    if (!service) {
      service = new ProjectService({
        service_name,
        service_description
      });
      await service.save();
    }

    await (ActivityLog as any).createLog(
      req.user._id,
      service._id,
      'project_services',
      'create',
      null,
      service.toJSON()
    );

    res.status(201).json({
      success: true,
      message: 'Service created successfully in catalog',
      data: { service }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldService = await ProjectService.findById(req.params.id);
    if (!oldService) {
      res.status(404).json({ success: false, message: 'Project service not found' });
      return;
    }

    const service = await ProjectService.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    await (ActivityLog as any).createLog(
      req.user._id,
      service!._id,
      'project_services',
      'update',
      oldService.toJSON(),
      service!.toJSON()
    );

    res.json({
      success: true,
      message: 'Project service updated successfully',
      data: { service }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const service = await ProjectService.findById(req.params.id);
    if (!service) {
      res.status(404).json({ success: false, message: 'Project service not found' });
      return;
    }

    await ProjectService.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      service._id,
      'project_services',
      'delete',
      service.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Project service deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAllServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Get all active services from the catalog
    const services = await (ProjectService as any).findActive();

    res.json({
      success: true,
      data: services
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getServiceStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Get all active services from the catalog (for backward compatibility)
    const services = await (ProjectService as any).findActive();

    res.json({
      success: true,
      data: services.map((service: any) => ({
        service_name: service.service_name,
        service_description: service.service_description
      }))
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const searchServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name } = req.query;
    
    if (!name) {
      res.status(400).json({ success: false, message: 'Service name is required' });
      return;
    }

    const services = await (ProjectService as any).findByService(name as string);

    res.json({
      success: true,
      data: { services }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
