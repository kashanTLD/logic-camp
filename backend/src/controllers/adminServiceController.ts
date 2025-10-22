import { Request, Response } from 'express';
import ProjectService from '../models/ProjectService';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getProjectServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;
    
    const services = await ProjectService.find({ project_id: projectId })
      .sort({ created_at: -1 });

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
    const { project_id, service_name, service_description } = req.body;

    // Check if service already exists for this project
    const existingService = await ProjectService.findOne({ 
      project_id, 
      service_name: { $regex: new RegExp(`^${service_name}$`, 'i') }
    });

    if (existingService) {
      res.status(400).json({ 
        success: false, 
        message: 'Service already exists for this project' 
      });
      return;
    }

    const service = new ProjectService({
      project_id,
      service_name,
      service_description
    });

    await service.save();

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
      message: 'Project service created successfully',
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
